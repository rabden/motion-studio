#!/bin/bash
# Motion Studio setup check.
#   bash tools/doctor.sh            check and list what is missing, with the exact install commands
#   bash tools/doctor.sh --install  install what is missing (agents: ONLY after the user said yes)
#   bash tools/doctor.sh --quiet    only print missing items / warnings
# Exit code 0 = ready (core deps satisfied), 1 = something required is missing.
cd "$(dirname "$0")/.." || exit 1
MODE="${1:-check}"
miss=(); cmds=()
ok(){ [ "$MODE" = "--quiet" ] || echo "  ok       $1"; }
warn(){ echo "  warn     $1"; }
need(){ miss+=("$1"); [ -n "$2" ] && cmds+=("$2"); }

# package manager for this machine
OS="$(uname -s 2>/dev/null)"; PM=""
case "$OS" in
  Darwin) command -v brew >/dev/null && PM=brew ;;
  Linux) for p in apt-get dnf pacman zypper; do command -v "$p" >/dev/null && PM=$p && break; done ;;
  MINGW*|MSYS*|CYGWIN*) command -v winget >/dev/null && PM=winget ;;
esac
SUDO=""; [ "$(id -u 2>/dev/null)" != "0" ] && command -v sudo >/dev/null && SUDO="sudo "
pkg(){ # $1 = brew, $2 = apt, $3 = dnf, $4 = pacman, $5 = zypper, $6 = winget id
  case "$PM" in
    brew) echo "brew install $1";; apt-get) echo "${SUDO}apt-get install -y $2";; dnf) echo "${SUDO}dnf install -y $3";;
    pacman) echo "${SUDO}pacman -S --noconfirm $4";; zypper) echo "${SUDO}zypper install -y $5";; winget) echo "winget install -e --id $6";;
    *) echo "";; esac; }

[ "$OS" = "Darwin" ] && [ -z "$PM" ] && need "Homebrew (needed to install the rest on macOS)" '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"'

# 1. Node.js 18+
if command -v node >/dev/null && [ "$(node -v | sed 's/v//;s/\..*//')" -ge 18 ]; then
  ok "node $(node -v)"
else
  need "Node.js 18 or newer (Remotion and remocn)" "$(pkg node nodejs nodejs nodejs nodejs20 OpenJS.NodeJS.LTS)"
  [ "$PM" = "apt-get" ] && cmds+=("# if apt's node is older than 18: curl -fsSL https://deb.nodesource.com/setup_22.x | ${SUDO}bash - && ${SUDO}apt-get install -y nodejs")
fi

# 2. ffmpeg / ffprobe + libfreetype / drawtext filter
if command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null; then
  ok "ffmpeg + ffprobe"
  if ffmpeg -hide_banner -filters 2>/dev/null | grep -qw drawtext; then
    ok "ffmpeg drawtext (libfreetype)"
  else
    warn "ffmpeg lacks drawtext/libfreetype filter (contact sheet timestamps will fail; rebuild/install full ffmpeg)"
  fi
else
  need "ffmpeg + ffprobe (sheets, audio, export)" "$(pkg ffmpeg ffmpeg ffmpeg ffmpeg ffmpeg Gyan.FFmpeg)"
fi

# 3. Python 3.9+ and core audio packages (intentionally WITHOUT -I so --user site-packages are visible!)
PY=$(command -v python3 || command -v python)
U="--user "; [ -n "$PY" ] && $PY -c 'import sys; sys.exit(sys.prefix == sys.base_prefix)' 2>/dev/null && U=""   # inside a venv: no --user
if [ -n "$PY" ] && $PY -c 'import sys; sys.exit(sys.version_info < (3,9))' 2>/dev/null; then
  ok "python ($($PY --version 2>&1))"
  if $PY -c "import numpy, librosa, soundfile" 2>/dev/null; then
    ok "numpy, librosa, soundfile"
  else
    need "Python packages numpy, librosa, soundfile (audio tools)" "$PY -m pip install ${U}-r tools/requirements.txt || $PY -m pip install ${U}--break-system-packages -r tools/requirements.txt"
  fi
  # Optional Python packages (non-blocking warnings)
  opt_missing=()
  for m in scipy matplotlib PIL cv2; do
    $PY -c "import $m" 2>/dev/null || opt_missing+=("$m")
  done
  if [ ${#opt_missing[@]} -eq 0 ]; then
    ok "optional Python libs (scipy, matplotlib, PIL, cv2)"
  else
    warn "optional Python libs missing: ${opt_missing[*]} (needed for tools/ref/ CV & audio-map plots)"
    cmds+=("$PY -m pip install ${U}--break-system-packages -r tools/requirements-optional.txt || $PY -m pip install ${U}-r tools/requirements-optional.txt")
  fi
else
  need "Python 3.9+ (audio tools)" "$(pkg python python3-pip python3-pip python-pip python3-pip Python.Python.3.12)"
  cmds+=("python3 -m pip install --user -r tools/requirements.txt")
fi

# 4. Optional runtimes: Playwright/Chromium, Bun, git, jq
command -v git >/dev/null && ok "git" || warn "git not found"
command -v jq >/dev/null && ok "jq" || warn "jq not found (helpful for catalog/JSON inspection)"
if command -v bun >/dev/null; then
  ok "bun ($(bun --version 2>/dev/null))"
else
  warn "bun not found (optional; needed only for full skills/ref-reverse-engineer/reanimate .ts scripts)"
fi
if [ -n "$PY" ] && $PY -c "import playwright" 2>/dev/null; then
  ok "playwright (python)"
elif command -v node >/dev/null && node -e "try{require.resolve('playwright');process.exit(0)}catch{process.exit(1)}" 2>/dev/null; then
  ok "playwright (node)"
else
  warn "playwright not found (optional; needed for HTML+Playwright capture & brand.mjs/lint-slop.mjs)"
fi
CHROME=$(command -v chromium || command -v chromium-browser || command -v google-chrome || true)
if [ -n "$CHROME" ] || [ -d "$HOME/.cache/ms-playwright" ]; then
  ok "chromium/chrome (${CHROME:-playwright cache})"
else
  warn "chromium/chrome not detected (optional; Remotion downloads its own browser on first render)"
fi

# 5. Examples & contact sheets
n=$(ls examples/videos/*.mp4 2>/dev/null | wc -l | tr -d ' ')
[ "$n" -eq 15 ] && ok "15 example videos" || need "example videos (found $n of 15 in examples/videos/). Re-download the studio zip; they cannot be fetched"
if [ -f examples/v09-relay-ai/m12_001.jpg ]; then ok "example sheets"
else need "example contact sheets" 'for f in examples/videos/*.mp4; do bash tools/make-sheets.sh "$f" "examples/$(basename "$f" .mp4)"; done'; fi

# 6. Studio parity & license catalog
if [ -x tools/sync-skills.sh ] || [ -f tools/sync-skills.sh ]; then
  if bash tools/sync-skills.sh --check >/dev/null 2>&1; then
    ok "skills/ == .claude/skills/ parity"
  else
    warn "skills/ and .claude/skills/ differ (run: bash tools/sync-skills.sh)"
  fi
fi
if [ -f assets/catalog.json ]; then
  ok "assets/catalog.json present"
else
  warn "assets/catalog.json missing (license inventory not found)"
fi

# 7. Network reachability (optional at doctor time, needed when building a film)
if command -v curl >/dev/null; then
  for u in https://registry.npmjs.org https://remocn.dev/llms-components.txt https://fonts.googleapis.com; do
    curl -s -o /dev/null -m 6 -I "$u" && ok "reach $u" || warn "cannot reach $u (needed when building a film)"
  done
fi

if [ ${#miss[@]} -eq 0 ]; then echo "READY: Motion Studio has everything it needs."; exit 0; fi

echo "MISSING:"; for m in "${miss[@]}"; do echo "  - $m"; done
echo "INSTALL COMMANDS (the agent must ask the user before running these):"
for c in "${cmds[@]}"; do [ -n "$c" ] && echo "  $c"; done
[ -z "$PM" ] && [ "$OS" != "Darwin" ] && echo "  (no known package manager found: install the items above by hand)"

if [ "$MODE" = "--install" ]; then
  echo "Installing..."
  for c in "${cmds[@]}"; do case "$c" in ""|\#*) continue;; esac; echo "+ $c"; bash -c "$c" || echo "  failed: $c"; done
  echo "Re-checking:"; exec bash tools/doctor.sh
fi
exit 1
