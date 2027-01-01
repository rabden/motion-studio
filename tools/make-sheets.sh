#!/bin/bash
# Usage: make-sheets.sh <video.mp4> <outdir>
# m12_NNN.jpg : 12 fps, 3x4 tiles of 640 px = EXACTLY 1 second per sheet (NNN = second NNN-1 .. NNN).
#               Stamp "hh:mm:ss.mmm.F" (F = frame 0-11 in that second).
# ov2_NNN.jpg : 2 fps, 4x4 tiles of 480 px = 8 s per sheet.
# ov1_NN.jpg  : 1 fps, 4x4 tiles of 480 px = 16 s per sheet.
# hard-cuts.txt : burst-deduped (>0.3s apart) scene-change timestamps in seconds.
# Closer look at any window: bash tools/seam-strip.sh <video.mp4> START END
set -euo pipefail

if [ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ] || [ $# -lt 2 ]; then
  sed -n '2,7p' "$0" | sed 's/^# \{0,1\}//'
  exit $([ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ] && echo 0 || echo 1)
fi

f="$1"
o="$2"
if [ ! -f "$f" ]; then
  echo "Error: video not found: $f" >&2
  exit 1
fi
mkdir -p "$o"

ffmpeg -nostdin -v error -y -i "$f" -vf "fps=12,scale=640:-2,drawtext=text='%{pts\:hms}.%{eif\:mod(n\,12)\:d}':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=3x4" -q:v 4 "$o/m12_%03d.jpg"
ffmpeg -nostdin -v error -y -i "$f" -vf "fps=2,scale=480:-2,drawtext=text='%{pts\:hms}':x=5:y=5:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x4" -q:v 4 "$o/ov2_%03d.jpg"
ffmpeg -nostdin -v error -y -i "$f" -vf "fps=1,scale=480:-2,drawtext=text='%{pts\:hms}':x=5:y=5:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x4" -q:v 4 "$o/ov1_%02d.jpg"

# Extract scene cuts and drop burst duplicates (< 0.3s apart)
ffmpeg -nostdin -v info -i "$f" -vf "select='gt(scene,0.3)',showinfo" -an -f null - 2>&1 \
  | grep -oE 'pts_time:[0-9.]+' \
  | cut -d: -f2 \
  | awk 'NR==1 || ($1 - prev) > 0.3 { printf "%s ", $1; prev = $1 }' \
  > "$o/hard-cuts.txt"
echo "" >> "$o/hard-cuts.txt"
echo "Wrote contact sheets and hard-cuts.txt to $o"
