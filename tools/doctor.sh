#!/bin/bash
# Motion Studio setup check.
#   bash tools/doctor.sh            check and list what is missing, with the exact install commands
#   bash tools/doctor.sh --install  install what is missing (agents: ONLY after the user said yes)
# Exit code 0 = ready, 1 = something missing.
cd "$(dirname "$0")/.." || exit 1
MODE="${1:-check}"
miss=(); cmds=()
ok(){ [ "$MODE" = "--quiet" ] || echo "  ok       $1"; }
need(){ miss+=("$1"); [ -n "$2" ] && cmds+=("$2"); }

# package manager for this machine
OS="$(uname -s 2>/dev/null)"; PM=""
case "$OS" in
  Darwin) command -v brew >/dev/null && PM=brew ;;
  Linux) for p in apt-get dnf pacman zypper; do command -v $p >/dev/null && PM=$p && break; done ;;
  MINGW*|MSYS*|CYGWIN*) command -v winget >/dev/null && PM=winget ;;
esac
SUDO=""; [ "$(id -u 2>/dev/null)" != "0" ] && command -v sudo >/dev/null && SUDO="sudo "
pkg(){ # $1 = brew, $2 = apt, $3 = dnf, $4 = pacman, $5 = zypper, $6 = winget id
  case "$PM" in
    brew) echo "brew install $1";; apt-get) echo "${SUDO}apt-get install -y $2";; dnf) echo "${SUDO}dnf install -y $3";;
    pacman) echo "${SUDO}pacman -S --noconfirm $4";; zypper) echo "${SUDO}zypper install -y $5";; winget) echo "winget install -e --id $6";;
    *) echo "";; esac; }

[ "$OS" = "Darwin" ] && [ -z "$PM" ] && need "Homebrew (needed to install the rest on macOS)" '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"'

if command -v node >/dev/null && [ "$(node -v | sed 's/v//;s/\..*//')" -ge 18 ]; then ok "node $(node -v)"
else need "Node.js 18 or newer (Remotion and remocn)" "$(pkg node nodejs nodejs nodejs nodejs20 OpenJS.NodeJS.LTS)"
     [ "$PM" = "apt-get" ] && cmds+=("# if apt's node is older than 18: curl -fsSL https://deb.nodesource.com/setup_22.x | ${SUDO}bash - && ${SUDO}apt-get install -y nodejs"); fi
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null && ok "ffmpeg + ffprobe" || need "ffmpeg (sheets, audio, export)" "$(pkg ffmpeg ffmpeg ffmpeg ffmpeg ffmpeg Gyan.FFmpeg)"
PY=$(command -v python3 || command -v python)
U="--user "; [ -n "$PY" ] && $PY -c 'import sys; sys.exit(sys.prefix == sys.base_prefix)' 2>/dev/null && U=""   # inside a venv: no --user
if [ -n "$PY" ] && $PY -c 'import sys; sys.exit(sys.version_info < (3,9))' 2>/dev/null; then ok "python ($($PY --version 2>&1))"
  if $PY -c "import numpy, librosa, soundfile" 2>/dev/null; then ok "numpy, librosa, soundfile"
  else need "Python packages numpy, librosa, soundfile (audio tools)" "$PY -m pip install $U-r tools/requirements.txt || $PY -m pip install $U--break-system-packages -r tools/requirements.txt"; fi
else need "Python 3.9+ (audio tools)" "$(pkg python python3-pip python3-pip python-pip python3-pip Python.Python.3.12)"
     cmds+=("python3 -m pip install --user -r tools/requirements.txt"); fi

n=$(ls examples/videos/*.mp4 2>/dev/null | wc -l | tr -d ' ')
[ "$n" -eq 15 ] && ok "15 example videos" || need "example videos (found $n of 15 in examples/videos/). Re-download the studio zip; they cannot be fetched"
if [ -f examples/v09-relay-ai/m12_001.jpg ]; then ok "example sheets"
else need "example contact sheets" 'for f in examples/videos/*.mp4; do bash tools/make-sheets.sh "$f" "examples/$(basename "$f" .mp4)"; done'; fi

# optional: network for npm, the remocn registry and Google Fonts (needed when a film is built)
if command -v curl >/dev/null; then
  for u in https://registry.npmjs.org https://remocn.dev/llms-components.txt https://fonts.googleapis.com; do
    curl -s -o /dev/null -m 6 -I "$u" && ok "reach $u" || echo "  warn     cannot reach $u (needed when building a film)"; done; fi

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
