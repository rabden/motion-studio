#!/usr/bin/env python3
"""Verify asset license status against Motion Studio's assets/catalog.json.

Supports:
1. Auditing `assets/catalog.json` itself (counts verified vs quarantined/unverified entries).
2. Checking a film folder (`films/<slug>/`): scans `public/` (by md5 hash and filename)
   and any `cues.json` / `assets/sfx/plan.json` references to ensure no quarantined or
   unverified asset slips into a deliverable.

Usage:
  python3 tools/check-licenses.py                      # audit assets/catalog.json
  python3 tools/check-licenses.py films/<slug>         # check a film directory
  python3 tools/check-licenses.py --strict             # exit 1 if catalog has quarantined items
"""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from pathlib import Path

MEDIA_EXTS = {
    ".wav", ".mp3", ".m4a", ".ogg", ".flac", ".aac",
    ".png", ".jpg", ".jpeg", ".webp", ".avif", ".svg",
    ".mp4", ".mov", ".webm", ".mkv",
    ".woff", ".woff2", ".ttf", ".otf",
    ".glb", ".gltf", ".cube", ".3dl",
}

QUARANTINE_STATUSES = {"quarantined", "quarantined_unverified", "unverified", "restricted", "unknown"}


def md5_file(path: Path) -> str:
    h = hashlib.md5()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def flatten_catalog(data: object) -> list[dict]:
    """Accept either list or structured dict catalog formats gracefully."""
    items: list[dict] = []
    if isinstance(data, list):
        for el in data:
            if isinstance(el, dict):
                items.append(el)
    elif isinstance(data, dict):
        for v in data.values():
            if isinstance(v, list):
                items.extend(x for x in v if isinstance(x, dict))
            elif isinstance(v, dict):
                items.extend(flatten_catalog(v))
    return items


def is_quarantined(entry: dict) -> bool:
    status = str(entry.get("status", "")).lower()
    if status in QUARANTINE_STATUSES or "quarantin" in status or "unverif" in status:
        return True
    if entry.get("commercial_safe") is False:
        return True
    return False


def main() -> int:
    studio_root = Path(__file__).resolve().parent.parent
    ap = argparse.ArgumentParser(description="Check asset license verification status.")
    ap.add_argument("target", nargs="?", type=Path, help="Optional film directory (e.g. films/my-film)")
    ap.add_argument("--catalog", type=Path, default=studio_root / "assets" / "catalog.json", help="Path to catalog.json")
    ap.add_argument("--strict", action="store_true", help="Fail if any quarantined items exist in catalog audit")
    args = ap.parse_args()

    if not args.catalog.is_file():
        print(f"Error: catalog not found: {args.catalog}", file=sys.stderr)
        return 1

    raw = json.loads(args.catalog.read_text(encoding="utf-8"))
    entries = flatten_catalog(raw)

    by_md5: dict[str, dict] = {}
    by_name: dict[str, list[dict]] = {}
    verified = 0
    quarantined: list[dict] = []
    for e in entries:
        # Only treat dicts that look like asset records (have path/file/name).
        path_val = e.get("path") or e.get("file") or e.get("name")
        if not path_val:
            continue
        if is_quarantined(e):
            quarantined.append(e)
        elif str(e.get("status", "")).lower() == "verified" or e.get("commercial_safe") is True:
            verified += 1
        md5 = e.get("md5")
        if isinstance(md5, str) and md5:
            by_md5[md5.lower()] = e
        stem = Path(str(path_val)).name.lower()
        by_name.setdefault(stem, []).append(e)

    proc_count = 0
    proc_block = raw.get("procedural_sfx") if isinstance(raw, dict) else None
    if isinstance(proc_block, dict) and proc_block.get("status") == "verified" and proc_block.get("commercial_safe") is True:
        inst = proc_block.get("instruments")
        if isinstance(inst, list):
            proc_count = len(inst)

    if not args.target:
        print(f"Catalog: {args.catalog}")
        print(f"  verified file entries  : {verified}")
        if proc_count:
            print(f"  procedural instruments : {proc_count}")
            print(f"  total verified         : {verified + proc_count}")
        print(f"  quarantined/flagged    : {len(quarantined)}")
        for q in quarantined:
            p = q.get("path") or q.get("file") or q.get("name")
            print(f"    - [FLAGGED] {p} (status={q.get('status')}, commercial_safe={q.get('commercial_safe')})")
        if args.strict and quarantined:
            return 1
        return 0

    film_dir = args.target
    if not film_dir.is_dir():
        print(f"Error: film directory not found: {film_dir}", file=sys.stderr)
        return 1

    violations: list[str] = []
    warnings: list[str] = []

    pub = film_dir / "public"
    if pub.is_dir():
        for f in sorted(pub.rglob("*")):
            if not f.is_file() or f.suffix.lower() not in MEDIA_EXTS:
                continue
            digest = md5_file(f).lower()
            entry = by_md5.get(digest)
            if entry is not None:
                if is_quarantined(entry):
                    violations.append(f"{f}: matches quarantined catalog item {entry.get('path')} (md5={digest})")
                continue
            matches = by_name.get(f.name.lower(), [])
            if any(is_quarantined(m) for m in matches):
                violations.append(f"{f}: filename matches quarantined catalog item (verify source!)")
            elif not matches:
                warnings.append(f"{f}: not found in catalog.json (confirm product-owned or licensed)")

    for cue_rel in ("cues.json", "assets/sfx/plan.json", "public/cues.json"):
        cue_path = film_dir / cue_rel
        if not cue_path.is_file():
            continue
        text = cue_path.read_text(encoding="utf-8")
        for q in quarantined:
            qname = Path(str(q.get("path") or q.get("file") or q.get("name"))).stem
            if qname and qname in text:
                violations.append(f"{cue_path}: references flagged/quarantined asset name '{qname}'")

    print(f"Checked film: {film_dir}")
    print(f"  violations: {len(violations)} | unlisted/warn: {len(warnings)}")
    for v in violations:
        print(f"  [FAIL] {v}", file=sys.stderr)
    for w in warnings[:20]:
        print(f"  [WARN] {w}")
    if len(warnings) > 20:
        print(f"  ... ({len(warnings) - 20} more unlisted files)")
    return 1 if violations else 0


if __name__ == "__main__":
    raise SystemExit(main())
