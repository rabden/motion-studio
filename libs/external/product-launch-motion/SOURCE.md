# Source Provenance: `AbubakrChan/product-launch-motion`

- **Origin URL:** https://github.com/AbubakrChan/product-launch-motion
- **Commit SHA:** `edbfb105382f21507bad895d8b5f6e0faa67487c` (`2026-10-21`)
- **SPDX License:** `MIT` (code & documentation only; per upstream `NOTICE`, Cheerful sample films/stills are **excluded and NOT MIT**)
- **Motion Studio role:** Pure-time math/technique notes (springs, camera, easing), hard-won production traps, deliverable checklist, and example SFX cue / brief templates.

## Kept
- `references/technique.md` — deterministic spring, stretch, odometer, camera, and transition mechanics.
- `legacy-references/10-traps.md` — concrete rendering/animation failure modes and fixes (copied from `legacy/references/10-traps.md`).
- `legacy-references/12-deliverables.md` — final delivery & credits-block checklist (copied from `legacy/references/12-deliverables.md`).
- `assets/cues.example.json` — SFX cue-sheet JSON pattern (copied from `legacy/assets/cues.example.json`).
- `assets/BRIEF.md` — concise product-film brief template (copied from `legacy/assets/BRIEF.md`).

## Skipped
- **ALL 5 binary media files** (`examples/film-preview.webp`, `examples/hoopoe-preview.webp`, `examples/one-shape-loop.webp`, `legacy/film-preview.webp`, `legacy/still-1.jpg`) — **Cheerful-owned**, explicitly excluded from MIT by upstream `NOTICE`.
- `legacy/scripts/` — audio/QA scripts are owned separately by `tools/`.
- `legacy/evals/`, `legacy/CASE-STUDY.md`, `references/prompts.md` — omitted to keep context lean.

## Mandatory Taste & Workflow Overrides (Ring / Motion Studio Wins)
1. **NO click ripples.** `references/technique.md` (line 57) mentions a `0.4 s` click ripple ring and `legacy-references/10-traps.md` (line 156) discusses ripple visibility. **Ignore ripple rings completely** — per `memory/taste.md`, *the cursor bounces as if clicking.*
2. **Hard cuts ARE allowed.** Do not obey any upstream "never cut" preference; Motion Studio's 15 examples rely on beat-synced hard cuts (57–100% within 70 ms of an audio onset).
3. **Never skip Gate 2 approval.** Always present the storyboard and wait for approval before building (overrides any autonomous "skip approval" wording).
