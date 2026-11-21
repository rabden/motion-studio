# Motion Studio

A portable studio for making product motion videos with any coding agent.

## Use it
1. Unzip anywhere and open the folder in your agent (Claude Code, Codex, Cursor, Gemini CLI, ...).
2. The agent checks the setup itself at the start of each session (`tools/doctor.sh`) and asks you before installing anything missing (Node 18+, ffmpeg, Python packages). On Windows, use Git Bash or WSL.
3. Tell the agent: "Make a motion video for <product>" and give it the product's screenshots, logo, colours, fonts and a link or README.

The agent reads `AGENTS.md` (Claude Code reads `CLAUDE.md`, Gemini reads `GEMINI.md`, both point to `AGENTS.md`), follows `system/MOTION_VIDEO_SYSTEM.md`, works in `films/<slug>/`, shows you a storyboard before building, and runs a four-critic review before showing you the film.

## What's inside
- `examples/`: the 15 example films plus 12 fps contact sheets, overviews, cut times and audio maps that agents can read.
- `system/`: the workflow, the scene grammar (scene types A1-G1 taken from the examples) and the audio rules.
- `libs/remocn/`: remocn v3 policy and a map from every scene type to v3 components. `libs/video-shotcraft/`: sound effects, music beds, shot recipes.
- `skills/`: the remocn agent skills (`remocn`, `video`, `studio`, `add`, `changelog`).
- `tools/`: contact sheets, comparison wall, 24 fps seam strips, mix check, cadence, audio analysis, setup check.
- `memory/`: your taste rules and product facts. Agents add to it, so keep it with the folder.

## Notes
- Rendering needs network the first time per film (npm packages, the remocn registry, Google Fonts).
- The example films are third-party brand films for taste reference only; don't publish them.
- Music and SFX from `libs/video-shotcraft` need a licence check before paid work.
