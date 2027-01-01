#!/bin/bash
# Sync Motion Studio's canonical skills/ directory to .claude/skills/.
# Usage:
#   bash tools/sync-skills.sh          copy skills/ -> .claude/skills/ (clean mirror, preserves dir structure)
#   bash tools/sync-skills.sh --check  verify parity only; exits non-zero on any drift
#   bash tools/sync-skills.sh --help   show this help
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/skills"
DST="$ROOT/.claude/skills"
MODE="${1:-sync}"

case "$MODE" in
  -h|--help)
    sed -n '2,6p' "$0" | sed 's/^# \{0,1\}//'
    exit 0
    ;;
  --check|sync)
    ;;
  *)
    echo "Unknown option: $MODE (use --check or --help)" >&2
    exit 2
    ;;
esac

if [ ! -d "$SRC" ]; then
  echo "Error: canonical skills directory missing: $SRC" >&2
  exit 1
fi

if [ "$MODE" = "--check" ]; then
  if [ ! -d "$DST" ]; then
    echo "DRIFT: missing mirror directory $DST (run: bash tools/sync-skills.sh)" >&2
    exit 1
  fi
  if diff -rq --exclude='.DS_Store' --exclude='__pycache__' "$SRC" "$DST" >/dev/null 2>&1; then
    echo "OK: skills/ and .claude/skills/ are in sync."
    exit 0
  else
    echo "DRIFT detected between skills/ and .claude/skills/:" >&2
    diff -rq --exclude='.DS_Store' --exclude='__pycache__' "$SRC" "$DST" >&2 || true
    echo "Run: bash tools/sync-skills.sh" >&2
    exit 1
  fi
fi

mkdir -p "$DST"
if command -v rsync >/dev/null 2>&1; then
  rsync -a --delete --exclude='.DS_Store' --exclude='__pycache__' "$SRC/" "$DST/"
else
  # Pure POSIX fallback: replace mirror contents atomically
  TMP="$(mktemp -d "${DST}.tmp.XXXXXX")"
  trap 'rm -rf "$TMP"' EXIT
  cp -a "$SRC/." "$TMP/"
  find "$TMP" \( -name '.DS_Store' -o -name '__pycache__' \) -exec rm -rf {} + 2>/dev/null || true
  rm -rf "$DST"
  mv "$TMP" "$DST"
  trap - EXIT
fi

echo "Synced skills/ -> .claude/skills/ ($(find "$SRC" -mindepth 1 -maxdepth 1 -type d | wc -l | tr -d ' ') skills)."
