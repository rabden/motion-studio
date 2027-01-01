# Source Provenance: `frankxai/awesome-motion-design-agent-skills`

- **Origin URL:** https://github.com/frankxai/awesome-motion-design-agent-skills
- **Commit SHA:** `6d32d3d3daff502debd74b9cf71b4643e7335bfe` (`2026-12-30`)
- **SPDX License:** `CC0-1.0` (public domain dedication; exception upstream: `assets/readme/hero.webp` is all rights reserved and **skipped**).
- **Motion Studio role:** Deterministic cross-engine easing verification harness (`easing-study`), brand-agnostic media-job JSON schema, UI motion pattern registry, legal/security operational checklist, and hash-pinned `skills-lock` pattern.

## Kept
- `examples/easing-study/` (lightweight code/data only): `study.js`, `render.py`, `check_film.py`, `check.py`, `index.html`, `evidence.json`, `README.md`. Verifies identical frame-indexed easing curves across Remotion & HyperFrames (`max_error_px <= 3`, SSIM ~0.99).
- `schemas/media-job.schema.json` — Draft 2020-12 JSON schema with **hardcoded brand enum (`frankx`/`arcanea`/`starlight`) stripped** and replaced by a generic product-slug pattern.
- `patterns/motion-pattern-registry.json` — structured machine-readable motion pattern registry schema.
- `playbooks/legal-security-notes.md` — concise library licensing and MCP threat checklist (copied from `legal/legal-security-notes.md`).
- `skills-lock.example.json` — SHA-256 hash-pinning lockfile pattern (copied from `skills-lock.json`).

## Skipped
- `assets/readme/hero.webp` — **All rights reserved** (© Frank Riemer, NOT CC0).
- `examples/easing-study/remotion-landscape.mp4` (568 KB) and `preview.webp` (24 KB) — preview binaries excluded to stay lean.
- `README.md` (704 KB, severe UTF-8/CP437 mojibake) and FrankX brand-specific strategy/estate docs.
- `skills/remotion-video-agent/references/caption-delivery-check.md` — adapted directly into `skills/remotion-core/references/`.
- `mcp/` server skeleton and `evals/` — omitted to keep `libs/external/` lean.

## Taste & Rule Precedence Notes
- Treat `motion-pattern-registry.json` and `media-job.schema.json` as structural references only; Motion Studio's `memory/taste.md`, `examples/`, and `system/INTEGRATION_POLICY.md` govern decisions.
