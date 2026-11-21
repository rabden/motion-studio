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
   - Then the reading list in section 1 of the system doc.
2. Create `films/<film-slug>/` and work only inside it. Never edit `system/`, `examples/`, `libs/` or `skills/` unless the user asks you to improve the system itself.
3. Gate 0 (brief) needs the product's real facts, screens, logo, colours and fonts. Ask the user for what you cannot find in files they give you. Never invent screens or claims.
4. Show the storyboard (Gate 2) and wait for a yes before building.

## Setup details
`tools/doctor.sh` checks Node 18+, ffmpeg/ffprobe, Python 3.9+ with numpy, librosa and soundfile, the example videos and sheets, and network access to npm, remocn and Google Fonts. It picks install commands for brew (macOS), apt/dnf/pacman/zypper (Linux) or winget (Windows, run from Git Bash). Each film is its own Remotion project; `skills/video/scripts/setup.mjs` sets one up, and Remotion downloads its own headless browser on first render.

## Map of this folder
| Path | What |
|---|---|
| `system/` | The workflow (`MOTION_VIDEO_SYSTEM.md`), scene grammar, audio rules |
| `examples/videos/` | The 15 example films (`v01`..`v15`) |
| `examples/vNN-*/` | The same films as images an agent can read: 12 fps sheets (`m12_NNN.jpg`, 1 s each), 2 fps and 1 fps overviews, cut times, audio preview and audio map |
| `examples/BREAKDOWNS.md` | Every example beat by beat, cross-video patterns |
| `libs/remocn/` | remocn v3 policy (`REMOCN_FIRST.md`), scene type -> component map (`GRAMMAR_TO_REMOCN.md`), index snapshot, craft notes |
| `libs/video-shotcraft/` | 149 sound effects, 5 music beds, shot recipe cards (`FOR_THREADS.md` first) |
| `skills/` | The remocn agent skills: `remocn`, `video`, `studio`, `add`, `changelog` (also mirrored in `.claude/skills/` for Claude Code) |
| `research/` | Two process papers (brief, timeline, review gates). Process only; the examples win on taste |
| `tools/` | `make-sheets.sh`, `compare-to-examples.sh`, `seam-strip.sh`, `check-mix.py`, `cadence.py`, `analyse-audio.py`, `doctor.sh` |
| `memory/` | Lasting facts: owner taste, product facts. Add to it when you learn something the next session would have to ask again |
| `films/` | One folder per film you make |

## Agents that cannot see images
The system depends on looking at contact sheets. If your agent cannot read images, say so to the user before starting: the result will be much weaker.

## Subagents
Gate 5 asks for four critics. Run them as parallel subagents if your agent has them; otherwise do four separate passes yourself.
