#!/bin/bash
# Usage: bash seam-strip.sh <film.mp4> <start_s> <end_s> [outdir]
# Ring reviews seams at 24 fps. This makes the same view: every frame from start to end at 24 fps,
# 4 columns, 480 px tiles, each stamped with time and global frame number (30 fps source frame).
# The output name carries the film's file name, so a sheet can never be mistaken for another version.
set -e
f="$1"; s="$2"; e="$3"; o="${4:-$(dirname "$f")/../reviews/seams}"; mkdir -p "$o"
b=$(basename "$f" .mp4); len=$(python3 -c "print($e-$s)")
n=$(python3 -c "import math;print(math.ceil(($e-$s)*24/4))")
ffmpeg -nostdin -v error -ss "$s" -t "$len" -i "$f" -vf "fps=24,scale=480:-2,drawtext=text='%{eif\:t+$s\:d}.%{eif\:mod((t+$s)*1000\,1000)\:d\:3}s  f%{eif\:(t+$s)*30\:d}':x=6:y=6:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x$n" -frames:v 1 -q:v 3 -y "$o/${b}__${s}-${e}s_24fps.jpg"
echo "$o/${b}__${s}-${e}s_24fps.jpg"
