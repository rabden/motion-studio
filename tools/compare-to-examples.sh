#!/bin/bash
# Usage: compare-to-examples.sh <your-film.mp4> <outdir> [example-folder ...]
# Makes a 1 fps sheet of your film (same format as examples/*/ov1_*.jpg) and stacks it above the first ov1 sheet
# of each named example folder (default: v09-relay-ai v13-just-text-it), so you judge them on one wall.
set -e
f="$1"; o="$2"; shift 2; mkdir -p "$o"
E="$(cd "$(dirname "$0")/.." && pwd)/examples"
ex=("$@"); [ ${#ex[@]} -eq 0 ] && ex=(v09-relay-ai v13-just-text-it)
ffmpeg -v error -y -i "$f" -vf "fps=1,scale=480:270:force_original_aspect_ratio=decrease,pad=480:270:(ow-iw)/2:(oh-ih)/2,drawtext=text='%{pts\:hms}':x=5:y=5:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x4" -q:v 4 "$o/ours_%02d.jpg"
args=(-i "$o/ours_01.jpg"); n=1
for e in "${ex[@]}"; do args+=(-i "$E/$e/ov1_01.jpg"); n=$((n+1)); done
ffmpeg -v error -y "${args[@]}" -filter_complex "$(for i in $(seq 0 $((n-1))); do printf "[%d]scale=1920:-2,pad=1920:1080:0:0:white[s%d];" $i $i; done)$(for i in $(seq 0 $((n-1))); do printf "[s%d]" $i; done)vstack=inputs=$n" -q:v 4 "$o/compare.jpg"
echo "Top sheet = your film (first 16 s; more in ours_NN.jpg). Below = examples: ${ex[*]}"
echo "Open $o/compare.jpg and run the failure test in SCENE_GRAMMAR.md."
