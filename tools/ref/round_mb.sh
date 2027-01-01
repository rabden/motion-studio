#!/bin/bash
# Provenance: https://github.com/per-simmons/launch-video-clone/blob/7e97ac6/scripts/round_mb.sh
# SPDX-License-Identifier: MIT | Imported: 2026-12-31 into Motion Studio
# Edits: ported from zsh (${0:A:h}) to portable bash; added arg validation and --help.
#
# Render a project with real 360-degree shutter motion blur by capturing at fps*subframes
# and averaging each N subframes with ffmpeg tmix, then run burst.py + compare.py.
#
# Usage: bash tools/ref/round_mb.sh <project_dir> <render_root> <version_tag> [subframes=8] [fps=30]
set -euo pipefail

if [ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ] || [ $# -lt 3 ]; then
  sed -n '5,9p' "$0" | sed 's/^# \{0,1\}//'
  exit $([ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ] && echo 0 || echo 1)
fi

P="$1"; R="$2"; V="$3"; N="${4:-8}"; FPS="${5:-30}"
S="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$R"

if [ ! -d "$P/hf" ]; then
  echo "Error: expected HyperFrames project folder at $P/hf" >&2
  exit 1
fi

read -r HI SHIFT < <(python3 - "$FPS" "$N" <<'PY'
import sys
fps = int(sys.argv[1]); n = int(sys.argv[2])
if fps <= 0 or n <= 0:
    sys.exit("Error: fps and subframes must be positive integers")
hi = fps * n
print(hi, (n - 1) / 2.0 / hi)
PY
)

echo "window.MB_SHIFT = ${SHIFT};" > "$P/hf/mb.js"
( cd "$P/hf" && npx hyperframes render --strict --quality draft --fps "$HI" --output "$R/$V-raw.mp4" 2>&1 | grep -E "rendered in|rror" || true )
ffmpeg -nostdin -v error -y -i "$R/$V-raw.mp4" \
  -vf "tmix=frames=${N},select='not(mod(n+1\,${N}))',setpts=N/(${FPS}*TB)" \
  -r "$FPS" -c:v libx264 -crf 16 -pix_fmt yuv420p -an "$R/$V-v.mp4"

if [ -f "$P/reference/ref.mp4" ]; then
  ffmpeg -nostdin -v error -y -i "$R/$V-v.mp4" -i "$P/reference/ref.mp4" -map 0:v -map '1:a?' -c copy -shortest "$R/$V.mp4"
  rm -f "$R/$V-raw.mp4" "$R/$V-v.mp4"
else
  mv "$R/$V-v.mp4" "$R/$V.mp4"
  rm -f "$R/$V-raw.mp4"
fi
echo "window.MB_SHIFT = 0;" > "$P/hf/mb.js"

if [ -d "$P/reference/analysis" ]; then
  python3 "$S/burst.py" "$R/$V.mp4" "$R/$V-analysis" >/dev/null 2>&1
  python3 "$S/compare.py" "$P/reference/analysis" "$R/$V-analysis" "$R/$V-compare" 2>&1 | grep -v Warning | tail -6 || true
  grep -A7 "Worst seconds" "$R/$V-compare/COMPARE.md" | tail -6 || true
  echo "$V  $(grep -E 'matched|correlation|Mean visual|Total motion' "$R/$V-compare/COMPARE.md" | tr '\n' ' ')" >> "$P/LOG-numbers.txt"
else
  echo "Rendered $R/$V.mp4 (skipped compare.py: no $P/reference/analysis found)."
fi
