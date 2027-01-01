# Brief — `<Product Name>` (`<film-slug>`)

> **Gate 0:** Fill with real facts, real screens, real logo, real colors, and real fonts. Never invent claims or fake UI states.

## Core Facts
- **Product:** `<name>`
- **One-line promise:** `<what it does in <= 12 words>`
- **Target viewer:** `<who watches this>`
- **Call to action (final beat):** `<URL / single wordmark line — no CLI, no platform footer>`
- **Verified proof / claims (source-backed only):**
  - `<claim 1 — file/URL source>`
  - `<claim 2 — file/URL source>`

## Format & Delivery
- **Aspect ratios (separate compositions, NEVER crops):** `16:9` (1280×720 authored, `--scale=1.5` → 1080p) / `9:16` / `1:1`
- **Duration:** `<e.g. 30 s @ 30 fps = 900 frames>`
- **Renderer:** `<Remotion + remocn (default) | HTML + Playwright seek(t)>`
- **Audio:** `<with-music + no-music versions; BGM track + license; CC0 SFX from assets/audio/sfx/>`

## Brand Assets (real files only)
- **Logo:** `<path>` (license / source)
- **Palette:** Primary `#______` · Background `#______` · Surface `#______` · Accent `#______` · Text `#______`
- **Fonts:** Display `<name>` (local `.woff2` / Google Font, license) · Body `<name>` · Mono `<name>`
- **Real screens / captures:** `<paths>` (captured via `tools/ref/brand.mjs` or real app)

## Taste & Non-Negotiables (`memory/taste.md`)
- Change focal point and composition every beat.
- Never caption a feature the viewer just watched happen.
- No click ripples — bounce cursor scale on click.
- No tutorial-style demos or settings captions.
- Clean closer: wordmark centered, one line under it. No icon beside name, no CLI/footer.
- Zero quarantined assets (`tools/check-licenses.py` must pass).
