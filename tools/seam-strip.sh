#!/bin/bash
# Usage: bash tools/seam-strip.sh <film.mp4> <start_s> <end_s> [outdir]
# Ring reviews seams at 24 fps. This makes the same view: every frame from start to end at 24 fps,
# 4 columns, 480 px tiles, each stamped with time and global source frame number (auto-detected fps via ffprobe).
# The output name carries the film's file name, so a sheet can never be mistaken for another version.
set -euo pipefail

if [ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ] || [ $# -lt 3 ]; then
  sed -n '2,5p' "$0" | sed 's/^# \{0,1\}//'
  exit $([ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ] && echo 0 || echo 1)
fi

f="$1"; s="$2"; e="$3"; o="${4:-$(dirname "$f")/../reviews/seams}"
if [ ! -f "$f" ]; then
  echo "Error: video not found: $f" >&2
  exit 1
fi

# Validate start/end numerically without shell interpolation into python code
read -r len rows < <(python3 - "$s" "$e" <<'PY'
import math, sys
try:
    s, e = float(sys.argv[1]), float(sys.argv[2])
except ValueError:
    sys.exit("Error: start_s and end_s must be numeric")
if s < 0 or e <= s:
    sys.exit("Error: require 0 <= start_s < end_s")
length = e - s
rows = max(1, math.ceil(length * 24.0 / 4.0))
print(f"{length:.6f} {rows}")
PY
)

# Auto-detect source fps via ffprobe (fallback to 30 if unknown)
src_fps=$(ffprobe -nostdin -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$f" 2>/dev/null | head -n1 || true)
fps_val=$(python3 - "$src_fps" <<'PY'
import sys
raw = sys.argv[1].strip()
try:
    if "/" in raw:
        a, b = raw.split("/", 1)
        v = float(a) / float(b)
    else:
        v = float(raw)
    print(f"{v:.4f}" if v > 0 else "30")
except Exception:
    print("30")
PY
)

mkdir -p "$o"
b=$(basename "$f" .mp4)
out="$o/${b}__${s}-${e}s_24fps.jpg"
ffmpeg -nostdin -v error -ss "$s" -t "$len" -i "$f" \
  -vf "fps=24,scale=480:-2,drawtext=text='%{eif\:t+${s}\:d}.%{eif\:mod((t+${s})*1000\,1000)\:d\:3}s  f%{eif\:(t+${s})*${fps_val}\:d}':x=6:y=6:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x${rows}" \
  -frames:v 1 -q:v 3 -y "$out"
echo "$out"
