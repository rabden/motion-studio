#!/usr/bin/env python3
# Provenance: adapted from https://github.com/frankxai/awesome-motion-design-agent-skills/blob/6d32d3d/scripts/verify-skill-packages.py
# License: CC0-1.0 Universal (public domain dedication) | Adapted: 2026-12-31 for Motion Studio
# Changes: generalized for all folders in skills/, removed hardcoded repo skill allowlist, added --check-parity flag.
"""Validate every skill folder in Motion Studio's skills/ directory.

Checks:
- Regular SKILL.md file (not symlink) exists in each skill subfolder.
- YAML frontmatter has valid `name` (matches folder name, kebab-case <= 64 chars) and `description` (<= 1024 chars).
- No broken local markdown links inside any .md file within the skill folder.
- No unexpected symlinks inside skill folders.
- Optional `--check-parity` verifies `.claude/skills/` matches `skills/` byte-for-byte.

Usage:
  python3 tools/verify-skills.py [--skills-dir skills] [--check-parity]
"""
from __future__ import annotations

import argparse
import hashlib
import os
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit


IGNORE_NAMES = {".DS_Store", "__pycache__"}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def iter_tree(root: Path) -> dict[str, str]:
    files: dict[str, str] = {}
    for p in sorted(root.rglob("*")):
        if any(part in IGNORE_NAMES for part in p.parts):
            continue
        if p.is_file() and not p.is_symlink():
            files[str(p.relative_to(root))] = sha256_file(p)
    return files


def validate_skill(folder: Path, studio_root: Path) -> list[str]:
    errors: list[str] = []
    entry = folder / "SKILL.md"
    if not entry.is_file() or entry.is_symlink():
        return [f"{folder.name}: missing regular SKILL.md"]

    text = entry.read_text(encoding="utf-8")
    fm = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n", text, re.S)
    if not fm:
        errors.append(f"{folder.name}: missing YAML frontmatter in SKILL.md")
    else:
        raw_fm = fm.group(1)
        fields: dict[str, str] = {}
        cur_key: str | None = None
        for line in raw_fm.splitlines():
            m = re.match(r"^([a-z][a-z0-9_-]*):\s*(.*)$", line)
            if m:
                cur_key = m.group(1)
                fields[cur_key] = m.group(2).strip().strip('"\'')
            elif cur_key and line.startswith((" ", "\t")):
                fields[cur_key] = (fields[cur_key] + " " + line.strip()).strip()
        name = fields.get("name", "")
        desc = fields.get("description", "")
        if name != folder.name or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name) or len(name) > 64:
            errors.append(f"{folder.name}: invalid frontmatter name={name!r} (must match folder name, kebab-case)")
        if not desc or len(desc) > 1024:
            errors.append(f"{folder.name}: missing or oversized frontmatter description ({len(desc)} chars)")

    for item in sorted(folder.rglob("*")):
        if any(part in IGNORE_NAMES for part in item.parts):
            continue
        if item.is_symlink():
            errors.append(f"{folder.name}: symlink not allowed: {item.relative_to(folder)}")
            continue
        if not item.is_file() or item.suffix.lower() != ".md":
            continue
        md_text = item.read_text(encoding="utf-8")
        # Strip fenced code blocks so example markdown syntax doesn't trigger false positives.
        md_clean = re.sub(r"```.*?```", "", md_text, flags=re.S)
        for target in re.findall(r"\[[^\]]*\]\(([^)]+)\)", md_clean):
            target = target.strip()
            if not target or target.startswith("#"):
                continue
            parsed = urlsplit(target)
            if parsed.scheme in {"http", "https", "mailto", "tel", "data", "file"}:
                continue
            rel_path = unquote(parsed.path)
            if not rel_path:
                continue
            resolved = (item.parent / rel_path).resolve()
            # Allow relative links inside the skill folder OR to valid studio files inside studio_root.
            try:
                resolved.relative_to(studio_root.resolve())
            except ValueError:
                errors.append(f"{folder.name}/{item.relative_to(folder)}: link escapes studio root: {target}")
                continue
            if not resolved.exists():
                errors.append(f"{folder.name}/{item.relative_to(folder)}: broken link: {target}")

    return errors


def check_parity(src: Path, dst: Path) -> list[str]:
    if not dst.is_dir():
        return [f"parity: missing mirror directory {dst}"]
    s_map = iter_tree(src)
    d_map = iter_tree(dst)
    errs: list[str] = []
    for k in sorted(set(s_map) - set(d_map)):
        errs.append(f"parity: missing in mirror: {k}")
    for k in sorted(set(d_map) - set(s_map)):
        errs.append(f"parity: extra in mirror: {k}")
    for k in sorted(set(s_map) & set(d_map)):
        if s_map[k] != d_map[k]:
            errs.append(f"parity: content mismatch: {k}")
    return errs


def main() -> int:
    studio_root = Path(__file__).resolve().parent.parent
    ap = argparse.ArgumentParser(description="Validate Motion Studio skill packages.")
    ap.add_argument("--skills-dir", type=Path, default=studio_root / "skills", help="Path to skills/ directory")
    ap.add_argument("--mirror-dir", type=Path, default=studio_root / ".claude" / "skills", help="Mirror directory")
    ap.add_argument("--check-parity", action="store_true", help="Also verify byte-for-byte mirror parity")
    args = ap.parse_args()

    if not args.skills_dir.is_dir():
        print(f"Error: skills dir not found: {args.skills_dir}", file=sys.stderr)
        return 1

    skill_dirs = sorted(p for p in args.skills_dir.iterdir() if p.is_dir() and p.name not in IGNORE_NAMES)
    all_errors: list[str] = []
    for sd in skill_dirs:
        all_errors.extend(validate_skill(sd, studio_root))

    if args.check_parity:
        all_errors.extend(check_parity(args.skills_dir, args.mirror_dir))

    if all_errors:
        print(f"FAIL ({len(all_errors)} issue(s) across {len(skill_dirs)} skills):", file=sys.stderr)
        for err in all_errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    parity_msg = " (mirror parity OK)" if args.check_parity else ""
    print(f"OK: {len(skill_dirs)} skills validated with zero errors{parity_msg}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
