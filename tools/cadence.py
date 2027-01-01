#!/usr/bin/env python3
"""Measure share of seconds with visible motion change (target >= 85% for product films).

Usage:
  python3 tools/cadence.py <film.mp4> [--threshold 1.0] [--json]

Auto-detects source fps and aspect ratio via ffprobe so 16:9, 9:16, and 1:1 clips
are scored accurately without distortion. Guards clips shorter than 1 second.
"""
from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys

import numpy as np


def probe_video(path: str) -> tuple[int, int, float]:
    out = subprocess.run(
        [
            "ffprobe",
            "-nostdin",
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=width,height,r_frame_rate",
            "-of",
            "json",
            path,
        ],
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    s = json.loads(out)["streams"][0]
    w, h = int(s["width"]), int(s["height"])
    rate = s.get("r_frame_rate", "30/1")
    if "/" in rate:
        num, den = rate.split("/", 1)
        fps = float(num) / float(den) if float(den) else 30.0
    else:
        fps = float(rate)
    return w, h, fps if fps > 0 else 30.0


def main() -> int:
    ap = argparse.ArgumentParser(description="Report share of seconds with visible motion change.")
    ap.add_argument("video", help="Path to video file")
    ap.add_argument("--threshold", type=float, default=1.0, help="Mean abs pixel diff threshold (default: 1.0)")
    ap.add_argument("--long-edge", type=int, default=160, help="Scaled analysis long edge px (default: 160)")
    ap.add_argument("--json", action="store_true", help="Print JSON output")
    args = ap.parse_args()

    if not os.path.isfile(args.video):
        print(f"Error: file not found: {args.video}", file=sys.stderr)
        return 1

    src_w, src_h, fps = probe_video(args.video)
    if src_w >= src_h:
        w = args.long_edge
        h = max(2, int(round(args.long_edge * src_h / src_w / 2)) * 2)
    else:
        h = args.long_edge
        w = max(2, int(round(args.long_edge * src_w / src_h / 2)) * 2)

    fps_int = max(1, int(round(fps)))
    proc = subprocess.run(
        [
            "ffmpeg",
            "-nostdin",
            "-v",
            "error",
            "-i",
            args.video,
            "-vf",
            f"fps={fps_int},scale={w}:{h},format=gray",
            "-f",
            "rawvideo",
            "-",
        ],
        capture_output=True,
        check=True,
    )
    frame_size = w * h
    n_frames = len(proc.stdout) // frame_size
    if n_frames < 2:
        print("Clip too short (<2 frames) to measure cadence.", file=sys.stderr)
        return 1

    f = np.frombuffer(proc.stdout[: n_frames * frame_size], np.uint8).reshape(n_frames, h, w).astype(float)
    d = np.abs(np.diff(f, axis=0)).mean((1, 2))
    n_secs = len(d) // fps_int

    if n_secs == 0:
        peak = float(d.max())
        res = {
            "fps": fps_int,
            "scale": f"{w}x{h}",
            "duration_s": round(len(d) / fps_int, 2),
            "active_secs": 1 if peak > args.threshold else 0,
            "total_secs": 0,
            "pct": 100 if peak > args.threshold else 0,
            "peak_diff": round(peak, 3),
            "dead_seconds": [] if peak > args.threshold else [0],
            "note": "clip shorter than 1 second",
        }
        print(json.dumps(res) if args.json else f"clip <1s (peak diff={peak:.2f}, threshold={args.threshold})")
        return 0

    per = [float(d[i * fps_int : (i + 1) * fps_int].max()) for i in range(n_secs)]
    active = sum(p > args.threshold for p in per)
    dead = [i for i, p in enumerate(per) if p <= args.threshold]
    pct = round(100.0 * active / n_secs)

    if args.json:
        print(
            json.dumps(
                {
                    "fps": fps_int,
                    "scale": f"{w}x{h}",
                    "active_secs": active,
                    "total_secs": n_secs,
                    "pct": pct,
                    "dead_seconds": dead,
                }
            )
        )
    else:
        print(f"secs with change>{args.threshold}: {active}/{n_secs} ({pct}%)  [{src_w}x{src_h}@{fps_int}fps -> {w}x{h}]")
        print(f"dead seconds: {dead}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
