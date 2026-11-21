#!/bin/bash
# Usage: make-sheets.sh <video.mp4> <outdir>
# m12_NNN.jpg : 12 fps, 3x4 tiles of 640 px = EXACTLY 1 second per sheet (NNN = second NNN-1 .. NNN). Stamp "hh:mm:ss.mmm.F" (F = frame 0-11 in that second).
# ov2_NNN.jpg : 2 fps, 4x4 tiles of 480 px = 8 s per sheet.   ov1_NN.jpg : 1 fps, 4x4 tiles of 480 px = 16 s per sheet.
# Closer look at any window: ffmpeg -ss START -t LEN -i video.mp4 -vf fps=24,scale=960:-2,tile=2x2 out.jpg
set -e
f="$1"; o="$2"; mkdir -p "$o"
ffmpeg -v error -i "$f" -vf "fps=12,scale=640:-2,drawtext=text='%{pts\:hms}.%{eif\:mod(n\,12)\:d}':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=3x4" -q:v 4 "$o/m12_%03d.jpg"
ffmpeg -v error -i "$f" -vf "fps=2,scale=480:-2,drawtext=text='%{pts\:hms}':x=5:y=5:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x4" -q:v 4 "$o/ov2_%03d.jpg"
ffmpeg -v error -i "$f" -vf "fps=1,scale=480:-2,drawtext=text='%{pts\:hms}':x=5:y=5:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=4x4" -q:v 4 "$o/ov1_%02d.jpg"
ffmpeg -v info -i "$f" -vf "select='gt(scene,0.3)',showinfo" -an -f null - 2>&1 | grep -o 'pts_time:[0-9.]*' | cut -d: -f2 | tr '\n' ' ' > "$o/hard-cuts.txt"
