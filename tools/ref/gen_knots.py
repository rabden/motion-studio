#!/usr/bin/env python3
# Provenance: https://github.com/heygen-com/hyperframes-launches/blob/d7ac350/codex-five-hour-limit-replica/tools/gen.py
# SPDX-License-Identifier: Apache-2.0 | Imported: 2026-12-31 into Motion Studio
# Edits: extracted the reusable Douglas-Peucker knot reducer (`dp`, `knots`) as a standalone CLI;
#        removed replica-specific hardcoded tables.json / cal.json / composition HTML generators.
"""Reduce dense per-frame measured motion curves to compact keyframes via Douglas-Peucker.

Usage:
  python3 tools/ref/gen_knots.py <input.json> --cols 1,2 --tols 0.5,0.5 [--out knots.json]

Input JSON format (list of rows):
  [[frame_or_time, val1, val2, ...], ...]
  or dict with a single key `--key rows` pointing to that list.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path


def dp(idx: list[float], vals: list[float], tol: float) -> list[int]:
    """Douglas-Peucker on (idx, vals); returns kept positions into the arrays."""
    if len(idx) <= 2:
        return list(range(len(idx)))
    keep = {0, len(idx) - 1}

    def rec(i0: int, i1: int) -> None:
        if i1 - i0 < 2:
            return
        x0, y0, x1, y1 = idx[i0], vals[i0], idx[i1], vals[i1]
        dx = x1 - x0
        best, bi = -1.0, -1
        for i in range(i0 + 1, i1):
            if dx == 0:
                d = abs(vals[i] - y0)
            else:
                yl = y0 + (y1 - y0) * (idx[i] - x0) / dx
                d = abs(vals[i] - yl)
            if d > best:
                best, bi = d, i
        if best > tol and bi != -1:
            keep.add(bi)
            rec(i0, bi)
            rec(bi, i1)

    rec(0, len(idx) - 1)
    return sorted(keep)


def knots(rows: list[list[float]], cols: list[int], tols: list[float]) -> list[list[float]]:
    """Return [[x, v_c1, v_c2, ...]] at the union of Douglas-Peucker knots across channels."""
    fr = [float(r[0]) for r in rows]
    keep: set[int] = set()
    for c, tol in zip(cols, tols):
        keep |= set(dp(fr, [float(r[c]) for r in rows], tol))
    return [[rows[i][0]] + [rows[i][c] for c in cols] for i in sorted(keep)]


def main() -> int:
    ap = argparse.ArgumentParser(description="Douglas-Peucker knot reducer for measured frame curves.")
    ap.add_argument("input", type=Path, help="Input JSON file containing [[t, v1, v2, ...], ...]")
    ap.add_argument("--key", default=None, help="Optional top-level dict key holding the rows list")
    ap.add_argument("--cols", default="1", help="Comma-separated value column indices (default: 1)")
    ap.add_argument("--tols", default="0.5", help="Comma-separated tolerances per column (or single value)")
    ap.add_argument("--out", type=Path, default=None, help="Output JSON path (default: stdout)")
    args = ap.parse_args()

    data = json.loads(args.input.read_text(encoding="utf-8"))
    rows = data[args.key] if args.key else data
    if not isinstance(rows, list) or not rows:
        print("Error: input must be a non-empty list of numeric rows", file=sys.stderr)
        return 1

    cols = [int(c.strip()) for c in args.cols.split(",") if c.strip()]
    raw_tols = [float(t.strip()) for t in args.tols.split(",") if t.strip()]
    if len(raw_tols) == 1:
        tols = raw_tols * len(cols)
    elif len(raw_tols) == len(cols):
        tols = raw_tols
    else:
        print("Error: --tols count must be 1 or match --cols count", file=sys.stderr)
        return 1

    reduced = knots(rows, cols, tols)
    out_text = json.dumps(
        {"input_rows": len(rows), "kept_knots": len(reduced), "cols": cols, "tols": tols, "knots": reduced},
        indent=2,
    )
    if args.out:
        args.out.write_text(out_text + "\n", encoding="utf-8")
    else:
        print(out_text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
