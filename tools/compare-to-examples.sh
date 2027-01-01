#!/bin/bash
# Usage: compare-to-examples.sh <your-film.mp4> <outdir> [example-folder ...]
# Makes a 1 fps sheet of your film (same format as examples/*/ov1_*.jpg) and stacks it above the first ov1 sheet
# of each named example folder (default: v09-relay-ai v13-just-text-it), so you judge them on one wall.
# Aspect-safe: fits each sheet inside 1920x1080 without overflow (handles 16:9, 9:16, 1:1).
set -euo pipefail

if [ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ] || [ $# -lt 2 ]; then
  sed -n '2,5p' "$0" | sed 's/^# \{0,1\}//'
  exit $([ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ] && echo 0 || echo 1)
fi

f="$1"; o="$2"; shift 2
if [ ! -f "$f" ]; then
  echo "Error: video not found: $f" >&2
  exit 1
fi
mkdir -p "$o"

E="$(cd "$(dirname "$0")/.." && pwd)/examples"
ex=("$@")
[ ${#ex[@]} -eq 0 ] && ex=(v09-relay-ai v13-just-text-it)

ffmpeg -nostdin -v error -y -i "$f" \
  -vf "fps=1,scale=480:270:force_original_aspect_ratio=decrease,pad=480:270:(ow-iw)/2:(oh-ih)/2:color=black,drawtext=text='%{pts\:hms}':x=5:y=5:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x4" \
  -q:v 4 "$o/ours_%02d.jpg"

if [ ! -f "$o/ours_01.jpg" ]; then
  echo "Error: failed to generate $o/ours_01.jpg" >&2
  exit 1
fi

args=(-i "$o/ours_01.jpg")
loaded=("ours")
for e in "${ex[@]}"; do
  sheet="$E/$e/ov1_01.jpg"
  if [ ! -f "$sheet" ]; then
    echo "Error: example sheet not found: $sheet" >&2
    exit 1
  fi
  args+=(-i "$sheet")
  loaded+=("$e")
done

n=${#loaded[@]}
filter=""
for i in $(seq 0 $((n-1))); do
  filter+="[${i}]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:white[s${i}];"
done
for i in $(seq 0 $((n-1))); do
  filter+="[s${i}]"
done
filter+="vstack=inputs=${n}"

ffmpeg -nostdin -v error -y "${args[@]}" -filter_complex "$filter" -q:v 4 "$o/compare.jpg"
echo "Top sheet = your film (first 16 s; more in ours_NN.jpg). Below = examples: ${ex[*]}"
echo "Open $o/compare.jpg and run the failure test in SCENE_GRAMMAR.md."
