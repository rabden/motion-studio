#!/bin/bash
# Fetch https://remocn.dev/llms-components.txt to a temp file and diff against the local snapshot
# in libs/remocn/ without overwriting blindly.
#
# Usage:
#   bash tools/refresh-remocn-index.sh          fetch & diff only (safe read-only check)
#   bash tools/refresh-remocn-index.sh --apply  save updated snapshot to libs/remocn/llms-components.txt
#   bash tools/refresh-remocn-index.sh --help   show this help
set -euo pipefail

URL="${REMOCN_INDEX_URL:-https://remocn.dev/llms-components.txt}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LOCAL="$ROOT/libs/remocn/llms-components.txt"
MODE="${1:-diff}"

case "$MODE" in
  -h|--help)
    sed -n '2,8p' "$0" | sed 's/^# \{0,1\}//'
    exit 0
    ;;
  diff|--apply)
    ;;
  *)
    echo "Unknown option: $MODE (use --apply or --help)" >&2
    exit 2
    ;;
esac

if ! command -v curl >/dev/null 2>&1; then
  echo "Error: curl is required." >&2
  exit 1
fi

TMP="$(mktemp -t remocn-index.XXXXXX.txt)"
trap 'rm -f "$TMP"' EXIT

echo "Fetching $URL ..."
curl -fsSL -m 20 "$URL" -o "$TMP"
if [ ! -s "$TMP" ]; then
  echo "Error: fetched empty file from $URL" >&2
  exit 1
fi

lines=$(wc -l < "$TMP" | tr -d ' ')
echo "Fetched $lines lines."

if [ ! -f "$LOCAL" ]; then
  # Fall back to comparing against any existing snapshot file in libs/remocn/
  ALT=$(find "$ROOT/libs/remocn" -maxdepth 1 -name '*component*' -o -name '*index*' | head -n 1 || true)
  if [ -n "$ALT" ]; then
    echo "Local $LOCAL does not exist yet; showing size comparison vs $ALT ($(wc -l < "$ALT" | tr -d ' ') lines)."
  else
    echo "No local snapshot found at $LOCAL."
  fi
  if [ "$MODE" = "--apply" ]; then
    mkdir -p "$(dirname "$LOCAL")"
    cp "$TMP" "$LOCAL"
    echo "Saved snapshot to $LOCAL"
  else
    echo "Run with --apply to write $LOCAL"
  fi
  exit 0
fi

if cmp -s "$LOCAL" "$TMP"; then
  echo "UP TO DATE: $LOCAL matches live $URL."
  exit 0
fi

echo "CHANGES detected between $LOCAL and live $URL:"
diff -u "$LOCAL" "$TMP" | head -n 120 || true
echo "--- (diff capped at 120 lines) ---"

if [ "$MODE" = "--apply" ]; then
  cp "$TMP" "$LOCAL"
  echo "Updated $LOCAL (date: $(date -u +%Y-%m-%d))."
else
  echo "Not overwritten. Run 'bash tools/refresh-remocn-index.sh --apply' to save."
fi
