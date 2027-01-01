#!/usr/bin/env python3
"""Analyse loudness, BPM, beat-grid fit, onsets, energy profile, and cut alignment.

Usage:
  python3 tools/analyse-audio.py [--out audio.json] [--cuts-dir out] [video.mp4 ...]

Defaults to analysing every examples/videos/*.mp4 and writing audio.json in CWD.
Note: run with `python3` (NOT `python3 -I`, which hides --user pip installs).
"""
from __future__ import annotations

import argparse
import glob
import json
import os
import re
import subprocess
import sys
import tempfile
import warnings

import librosa
import numpy as np

warnings.filterwarnings("ignore")

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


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


def analyse_file(path: str, tmpdir: str, cuts_dir: str) -> dict:
    stem = os.path.splitext(os.path.basename(path))[0]
    rec: dict = {"id": stem, "file": os.path.basename(path)}

    probe = subprocess.run(
        [
            "ffprobe",
            "-nostdin",
            "-v",
            "error",
            "-select_streams",
            "a",
            "-show_entries",
            "stream=codec_name",
            "-of",
            "csv=p=0",
            path,
        ],
        capture_output=True,
        text=True,
    )
    if probe.returncode != 0:
        rec["error"] = probe.stderr.strip() or f"ffprobe exit {probe.returncode}"
        rec["audio"] = False
        return rec
    if not probe.stdout.strip():
        rec["audio"] = False
        return rec

    wav = os.path.join(tmpdir, f"{stem}.wav")
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", "22050", wav],
        check=True,
    )
    ebur = subprocess.run(
        ["ffmpeg", "-nostdin", "-nostats", "-i", path, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
        check=False,
    ).stderr

    rec.update(
        audio=True,
        LUFS=parse_summary_float(ebur, "I"),
        LRA=parse_summary_float(ebur, "LRA"),
        truepeak=parse_summary_float(ebur, "Peak"),
    )

    y, sr = librosa.load(wav, sr=22050, mono=True)
    dur = len(y) / sr if sr else 0.0
    if dur <= 0:
        rec["warning"] = "empty audio stream"
        return rec

    tempo, bt = librosa.beat.beat_track(y=y, sr=sr, tightness=400, units="time")
    tempo = float(np.atleast_1d(tempo)[0])
    if len(bt) > 4:
        k = np.arange(len(bt))
        p = np.polyfit(k, bt, 1)
        if p[0] > 0:
            res = np.abs(bt - np.polyval(p, k))
            rec["bpm_fit"] = round(60.0 / float(p[0]), 1)
            rec["beat_phase_s"] = round(float(p[1]), 3)
            rec["fit_resid_ms"] = round(float(np.median(res) * 1000.0), 1)
    rec["bpm_librosa"] = round(tempo, 1)

    on = librosa.onset.onset_detect(y=y, sr=sr, units="time", backtrack=False)
    rec["onsets_per_s"] = round(len(on) / dur, 2)

    hop = int(2 * sr)
    rms = [
        20.0 * np.log10(np.sqrt(np.mean(y[i : i + hop] ** 2)) + 1e-9)
        for i in range(0, max(1, len(y) - hop // 2), hop)
    ]
    rec["rms_db_per_2s"] = [round(float(x)) for x in rms]
    rec["centroid_hz"] = round(float(np.mean(librosa.feature.spectral_centroid(y=y, sr=sr))))
    rec["silent_frac"] = round(float(np.mean(np.abs(y) < 0.003)), 2)

    cuts_path = os.path.join(cuts_dir, stem, "cuts.txt")
    if os.path.isfile(cuts_path):
        raw_tokens = open(cuts_path, encoding="utf-8").read().split()
        cuts = sorted(float(tok) for tok in raw_tokens)
        c2 = [c for i, c in enumerate(cuts) if i == 0 or c - cuts[i - 1] > 0.3]
        if c2 and len(on):
            near = [float(np.min(np.abs(on - c))) for c in c2]
            rec["cuts_n"] = len(c2)
            rec["cuts_within_70ms_of_onset_pct"] = round(100.0 * float(np.mean([x <= 0.07 for x in near])))
    return rec


def main() -> int:
    ap = argparse.ArgumentParser(description="Analyse audio loudness, beat grid, energy, and cut sync.")
    ap.add_argument("files", nargs="*", help="Audio/video files (default: examples/videos/*.mp4)")
    ap.add_argument("--out", default="audio.json", help="Output JSON path (default: audio.json)")
    ap.add_argument("--cuts-dir", default="out", help="Directory containing <stem>/cuts.txt (default: out)")
    args = ap.parse_args()

    files = args.files or sorted(glob.glob(os.path.join(ROOT, "examples", "videos", "*.mp4")))
    if not files:
        print("No input files found.", file=sys.stderr)
        return 1

    out: list[dict] = []
    with tempfile.TemporaryDirectory(prefix="ms-analyse-audio-") as tmpdir:
        for f in files:
            if not os.path.isfile(f):
                print(f"File not found: {f}", file=sys.stderr)
                return 1
            rec = analyse_file(f, tmpdir, args.cuts_dir)
            out.append(rec)
            print(json.dumps({k: v for k, v in rec.items() if k != "rms_db_per_2s"}))

    out_dir = os.path.dirname(os.path.abspath(args.out))
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as fh:
        json.dump(out, fh, indent=1)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
