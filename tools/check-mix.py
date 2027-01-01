#!/usr/bin/env python3
"""Check mix loudness, dynamic range, circular beat phase, and cut-to-onset alignment.

Usage:
  python3 tools/check-mix.py <mix.wav|film.mp4> [cuts.txt]

Note: run with `python3` (NOT `python3 -I`, which hides --user pip installs).
"""
from __future__ import annotations

import argparse
import json
import math
import os
import re
import subprocess
import sys
import tempfile

import librosa
import numpy as np

VIDEO_EXTS = {".mp4", ".mov", ".mkv", ".webm", ".m4v", ".avi"}


def parse_summary_float(stderr: str, key: str) -> float | None:
    """Safely extract a numeric value from ffmpeg ebur128's final Summary: block."""
    idx = stderr.rfind("Summary:")
    if idx == -1:
        return None
    block = stderr[idx:]
    m = re.search(rf"\b{re.escape(key)}:\s+(-?[\d.]+)", block)
    if not m:
        return None
    try:
        return float(m.group(1))
    except ValueError:
        return None


def circular_median_phase(beats: np.ndarray, period: float) -> float | None:
    """Circular median of beat phases modulo period in [0, period).

    Avoids the wrap-around bug where linear median of values near 0 and `period`
    lands near `period / 2`.
    """
    if len(beats) == 0 or period <= 0:
        return None
    angles = (2.0 * math.pi * np.mod(beats, period)) / period
    # Choose the sample angle minimizing total circular distance (exact circular median).
    best_idx = 0
    best_dist = float("inf")
    for i, a in enumerate(angles):
        diff = np.abs(np.angle(np.exp(1j * (angles - a))))
        dist = float(np.sum(diff))
        if dist < best_dist:
            best_dist = dist
            best_idx = i
    return float((angles[best_idx] % (2.0 * math.pi)) * period / (2.0 * math.pi))


def dedupe_cuts(cuts: list[float], min_gap: float = 0.3) -> list[float]:
    """Sort and collapse burst duplicate cut timestamps within min_gap seconds."""
    ordered = sorted(cuts)
    out: list[float] = []
    for c in ordered:
        if not out or (c - out[-1]) > min_gap:
            out.append(c)
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Check audio mix loudness, shape, beat phase, and cut sync.")
    ap.add_argument("media", help="Path to mix WAV/MP3 or rendered video")
    ap.add_argument("cuts", nargs="?", help="Optional cuts.txt file (seconds, whitespace separated)")
    args = ap.parse_args()

    p = args.media
    if not os.path.isfile(p):
        print(f"File not found: {p}", file=sys.stderr)
        return 1

    with tempfile.TemporaryDirectory(prefix="ms-check-mix-") as tmpdir:
        tmp = os.path.join(tmpdir, "a.wav")
        subprocess.run(
            ["ffmpeg", "-nostdin", "-v", "error", "-i", p, "-vn", "-ac", "1", "-ar", "22050", "-y", tmp],
            check=True,
        )
        y, sr = librosa.load(tmp, sr=22050, mono=True)

    tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units="time")
    onset_env = librosa.onset.onset_strength(y=y, sr=sr)
    onsets = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, units="time", backtrack=False)
    tempo = float(np.atleast_1d(tempo)[0])
    period = (60.0 / tempo) if tempo > 0 else 0.0
    phase = circular_median_phase(np.asarray(beats, dtype=float), period)

    ebur = subprocess.run(
        ["ffmpeg", "-nostdin", "-i", p, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=False,
    ).stderr

    out: dict = {
        "bpm": round(tempo, 1) if tempo > 0 else None,
        "beat_period_s": round(period, 4) if period > 0 else None,
        "beat_phase_offset_s": round(phase, 3) if phase is not None else None,
        "first_beats_s": [round(float(b), 3) for b in beats[:8]],
        "LUFS": parse_summary_float(ebur, "I"),
        "LRA": parse_summary_float(ebur, "LRA"),
        "truepeak_dBTP": parse_summary_float(ebur, "Peak"),
    }

    warn: list[str] = []
    if out["LUFS"] is not None and abs(out["LUFS"] + 14.0) > 1.0:
        warn.append("LUFS off -14 target")
    if out["truepeak_dBTP"] is not None and out["truepeak_dBTP"] > -1.0:
        warn.append("true peak above -1 dBTP")
    if out["LRA"] is not None and out["LRA"] < 4.0:
        warn.append("LRA < 4 LU: music has no shape (no break/drop). Add a stop, a break and a re-entry.")

    cuts: list[float] | None = None
    ext = os.path.splitext(p)[1].lower()
    if args.cuts:
        with open(args.cuts, encoding="utf-8") as fh:
            cuts = dedupe_cuts([float(x) for x in fh.read().split()])
    elif ext in VIDEO_EXTS:
        s = subprocess.run(
            ["ffmpeg", "-nostdin", "-i", p, "-vf", "select='gt(scene,0.3)',showinfo", "-an", "-f", "null", "-"],
            capture_output=True,
            text=True,
            check=False,
        ).stderr
        cuts = dedupe_cuts([float(x) for x in re.findall(r"pts_time:([\d.]+)", s)])

    if cuts:
        if len(onsets) == 0:
            warn.append("no audio onsets detected; cannot score cut alignment")
            out["cuts_n"] = len(cuts)
            out["cuts_within_70ms_pct"] = 0
            out["worst_cuts"] = []
        else:
            dists = [min(abs(c - float(o)) for o in onsets) for c in cuts]
            out["cuts_n"] = len(cuts)
            out["cuts_within_70ms_pct"] = round(100.0 * sum(x <= 0.07 for x in dists) / len(dists))
            out["worst_cuts"] = sorted(
                [(round(c, 2), round(x * 1000.0)) for c, x in zip(cuts, dists)],
                key=lambda t: -t[1],
            )[:6]
            if out["cuts_within_70ms_pct"] < 57:
                warn.append("fewer than 57% of cuts on an onset (examples: 57-100%)")

    out["warnings"] = warn
    print(json.dumps(out, indent=1))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
