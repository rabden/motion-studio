# Motion Studio: instructions for any coding agent

This folder is a self-contained studio for making product motion videos (launch films, feature promos, stings) in the style of 15 hand-picked example films. It works with any agent that can read files and run shell commands (Claude Code, Codex, Cursor, Gemini CLI, Aider, ...).

## At the start of every session (before anything else)
1. Run `bash tools/doctor.sh`. (Claude Code runs it for you through the SessionStart hook in `.claude/settings.json`; its output is already in your context, so don't run it twice.)
2. If it prints `READY`, say nothing about setup and carry on.
3. If it prints `MISSING`, tell the user in a few lines what is missing, why it is needed, and the exact install commands it printed. **Ask before installing anything.** Only after the user says yes, run `bash tools/doctor.sh --install` (it installs, then re-checks). If a command needs a password (sudo) or fails, show the user the command to run themselves.
4. If something cannot be installed (example videos missing, no package manager), say what to do and continue with what works; don't start a film without Node and ffmpeg.
5. A `warn ... cannot reach` line means no network to npm, remocn or Google Fonts; tell the user, because building a film needs them.

## When the user asks for a motion video
1. Read, in this order, before writing anything:
   - `system/MOTION_VIDEO_SYSTEM.md`: the workflow, rules and gates. **Follow it exactly.**
   - `system/SCENE_GRAMMAR.md` and look at `examples/SCENE_GRAMMAR_BOARD.jpg`: the scene types every beat must come from.
   - `memory/taste.md`: the owner's taste rules. `memory/products/` if the product has been filmed before.
   - Then the reading list in section 1 of the system doc (conditional items only when needed).
2. Create `films/<film-slug>/` and work only inside it. Never edit `system/`, `examples/`, `libs/`, `skills/`, `assets/`, or `templates/` unless the user asks you to improve the system itself.
3. Gate 0 (brief) needs the product's real facts, screens, logo, colours and fonts. Ask the user for what you cannot find in files they give you. Never invent screens or claims.
4. Show the storyboard (Gate 2) and wait for a yes before building.
5. Before paid/commercial delivery, verify assets with `python3 tools/check-licenses.py` (never ship quarantined audio from `assets/catalog.json`).

## Task → Skill routing (load only what the film needs)
`skills/` is the single source of truth (mirrored to `.claude/skills/` via `bash tools/sync-skills.sh`). Load skills on demand:

| Task | Skill |
|---|---|
| Complete video built with remocn (default) | `skills/video/`, `skills/remocn/` |
| Single remocn component | `skills/add/`, `skills/remocn/` |
| Git release / changelog video | `skills/changelog/`, `skills/remocn/` |
| Open/tune/export in Remocn Studio | `skills/studio/` |
| Deep Remotion v4 APIs, effects, fonts, motion blur, caption checks | `skills/remotion-core/` |
| Easing/timing tables, motion smells (Gate 5) | `skills/lottie-motion/` |
| Reference video / live-site reverse-engineering (Gate 1) | `skills/ref-reverse-engineer/` |
| Alternative HTML + Playwright `seek(t)` renderer | `skills/hyperframe-html/` |
| Opt-in GSAP deterministic seek / SVG morphs (never overrides remocn-first) | `skills/gsap-seek/` |

## Gate → Tool quick commands
| Gate | Command(s) |
|---|---|
| Setup / parity | `bash tools/doctor.sh` · `bash tools/sync-skills.sh --check` · `python3 tools/verify-skills.py --check-parity` |
| Gate 0 (brand & logo) | `node tools/ref/brand.mjs <url>` · `node tools/ref/fetch_logo.mjs` |
| Gate 1 (references) | `python3 tools/ref/precedent.py query --beat hook` · `python3 tools/ref/burst.py` · `python3 tools/ref/compare.py` |
| Gate 2 (storyboard) | Copy from `templates/storyboard-and-brief/` (`BRIEF.md`, `storyboard.md`, `grammar-check.md`, `ledger.json`) |
| Gate 4 (rough cut & seams) | `bash tools/compare-to-examples.sh` · `bash tools/seam-strip.sh` · `python3 tools/qa/spikecheck.py` · `node tools/qa/lint-slop.mjs` |
| Gate 5 (critics) | Templates in `templates/storyboard-and-brief/critique-*.md` · `python3 tools/qa/blind_review.py` |
| Gate 6 (audio & licenses) | `python3 tools/analyse-audio.py` · `python3 tools/check-mix.py` · `tools/audio/*` · `python3 tools/check-licenses.py films/<slug>` |

## Setup details
`tools/doctor.sh` checks Node 18+, ffmpeg/ffprobe (+ `drawtext`/`libfreetype`), Python 3.9+ with numpy, librosa and soundfile (plus optional scipy/matplotlib/pillow/cv2/bun/playwright), example videos and sheets, `assets/catalog.json`, `.claude/skills/` parity, and network access to npm, remocn and Google Fonts. It picks install commands for brew (macOS), apt/dnf/pacman/zypper (Linux) or winget (Windows, run from Git Bash). Each film is its own Remotion project; `skills/video/scripts/setup.mjs` sets one up, and Remotion downloads its own headless browser on first render.

## Map of this folder
| Path | What |
|---|---|
| `system/` | Authoritative workflow (`MOTION_VIDEO_SYSTEM.md`), scene grammar (`SCENE_GRAMMAR.md`), `AUDIO.md`, `INTEGRATION_POLICY.md`, `DETERMINISM.md` |
| `examples/` | 15 reference films (`examples/videos/`), 12 fps sheets (`vNN-*/m12_NNN.jpg`), overviews, cut times, audio maps, `BREAKDOWNS.md` |
| `skills/` | 10 canonical agent skills (mirrored to `.claude/skills/` by `tools/sync-skills.sh`) |
| `libs/remocn/` | remocn v3 policy (`REMOCN_FIRST.md`), scene type → component map (`GRAMMAR_TO_REMOCN.md`), snapshot, craft notes |
| `libs/video-shotcraft/` | 157 shot recipe cards, 248 demos, 149 SFX, 5 BGM (`FOR_THREADS.md` first; 6 unverified audio files flagged in `assets/catalog.json`) |
| `libs/external/` | Curated MIT/Apache-2.0/CC0 refs (each with `SOURCE.md`), 716-row precedent DB (`motionmaxxing/library/moments.jsonl`), `awesome-index.md` |
| `assets/` | Studio license-verified media library: `catalog.json` (437 verified / 6 quarantined), 272 CC0 SFX (`audio/sfx/`), procedural SFX (`audio/procedural/`), WebGL2 shader (`shaders/`), 5 SVG cursors (`cursors-icons/`) |
| `templates/` | Copy-ready starter rigs: `remotion-film/`, `html-playwright/`, `motion-tokens/curves.ts`, `storyboard-and-brief/` |
| `tools/` | Core scripts (`doctor.sh`, `sync-skills.sh`, `verify-skills.py`, `check-licenses.py`, `make-sheets.sh`, `compare-to-examples.sh`, `seam-strip.sh`, `analyse-audio.py`, `check-mix.py`, `cadence.py`, `refresh-remocn-index.sh`) + `tools/qa/`, `tools/audio/`, `tools/ref/` (`tools/README.md`) |
| `research/` | Two process papers (brief, timeline, review gates). Process only; the examples win on taste |
| `memory/` | Lasting facts: owner taste (`taste.md`), product facts (`products/`) |
| `ATTRIBUTIONS.md` | Master provenance, commit SHA, SPDX license, and quarantine registry for all external sources |
| `films/` | One folder per film you make (build/render outputs gitignored) |

## Agents that cannot see images
The system depends on looking at contact sheets. If your agent cannot read images, say so to the user before starting: the result will be much weaker.

## Subagents
Gate 5 asks for four critics (plus an optional 5th builder-blind Verification pass after rebuild). Run them as parallel subagents if your agent has them; otherwise do separate passes yourself.
