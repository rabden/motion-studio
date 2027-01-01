# Motion Studio

A portable studio for making product motion videos with any coding agent.

## Use it
1. Clone or unzip anywhere and open the folder in your agent (Claude Code, Codex, Cursor, Gemini CLI, ...).
2. The agent checks the setup itself at the start of each session (`bash tools/doctor.sh`) and asks you before installing anything missing (Node 18+, ffmpeg, Python packages). On Windows, use Git Bash or WSL.
3. Tell the agent: "Make a motion video for <product>" and give it the product's screenshots, logo, colours, fonts and a link or README.

The agent reads `AGENTS.md` (Claude Code reads `CLAUDE.md`, Gemini reads `GEMINI.md`, both point to `AGENTS.md`), follows `system/MOTION_VIDEO_SYSTEM.md`, works in `films/<slug>/`, shows you a storyboard before building, and runs a four-critic review (plus optional builder-blind verification) before showing you the film.

## What's inside
- `system/`: authoritative workflow, scene grammar (`A1`–`G1`), audio rules, `INTEGRATION_POLICY.md`, and `DETERMINISM.md`.
- `examples/`: 15 reference films plus 12 fps contact sheets, overviews, cut times, breakdowns and audio maps that agents can read.
- `skills/`: 10 canonical agent skills (`remocn`, `video`, `studio`, `add`, `changelog`, `remotion-core`, `gsap-seek`, `lottie-motion`, `ref-reverse-engineer`, `hyperframe-html`), mirrored to `.claude/skills/`.
- `libs/`: `remocn/` (v3 policy + 825-component map), `video-shotcraft/` (157 shot recipes, 248 demos, SFX/BGM), and `external/` (curated MIT/Apache-2.0/CC0 references, 716-row precedent DB, `awesome-index.md`).
- `assets/`: license-verified media library with `catalog.json` (272 CC0 SFX, 11 procedural instruments, WebGL2 refraction shader, 5 studio-original bounce-click SVG cursors, quarantine tracking).
- `templates/`: copy-ready starters for Remotion (`remotion-film/`), Playwright HTML (`html-playwright/`), motion curves/springs (`motion-tokens/curves.ts`), and Gate 0–5 docs (`storyboard-and-brief/`).
- `tools/`: setup, sheet/seam generators, mix/cadence analysis, skill sync/validation, license checks, plus `tools/qa/`, `tools/audio/`, and `tools/ref/` (see `tools/README.md`).
- `memory/`: your taste rules and product facts. Agents add to it, so keep it with the folder.
- `ATTRIBUTIONS.md`: master provenance, commit SHA, SPDX license, and quarantine registry.

## Useful commands
```bash
bash tools/doctor.sh                         # Check dependencies, sheets, skill parity & catalog
bash tools/sync-skills.sh                    # Mirror skills/ -> .claude/skills/ (--check to verify)
python3 tools/verify-skills.py --check-parity # Validate SKILL.md frontmatter, links & mirror parity
python3 tools/check-licenses.py              # Audit assets/catalog.json (pass film dir before delivery)
bash tools/refresh-remocn-index.sh           # Diff local remocn snapshot vs live remocn.dev
```

## Notes
- Rendering needs network the first time per film (npm packages, the remocn registry, Google Fonts — or load local fonts via `@remotion/fonts`).
- The 15 example films are third-party brand films for taste reference only; don't publish or reuse them.
- Before paid client work, run `python3 tools/check-licenses.py` — 6 audio files in `libs/video-shotcraft/assets/audio/` lack verifiable source URLs and are flagged as quarantined in `assets/catalog.json`.
- Remotion is free for teams of ≤3 people; 4+ requires a company license (see `ATTRIBUTIONS.md`).
