# Source Provenance: `Tejashmakwana/motionmaxxing`

- **Origin URL:** https://github.com/Tejashmakwana/motionmaxxing
- **Commit SHA:** `8c8ec0f2a6f6c9a0da15cd24f7b1298ab298368c` (`2026-10-06`)
- **SPDX License:** `Apache-2.0` (verified via repo `LICENSE` and `NOTICE` covering original work)
- **Motion Studio role:** Precedent rule database (`moments.jsonl`), anti-slop craft references, calibration strips, measured ease curves (`motion.js`), and realistic iOS frame markup (`native-ui/`).

## Kept
- `library/moments.jsonl` — 716 rule-only precedent rows (`156` designer rules + `53` HF moments + `507` film rows). Schema preserved verbatim for `tools/ref/precedent.py`. Zero third-party copy, frames, or brand names.
- `references/*.md` (14 files, 468 KB) — `brand`, `close`, `director`, `idea`, `judgment`, `layout`, `motion`, `slop`, `sound-sync`, `tools`, `transitions`, `type`, `ui-demo`, `world`.
- `studies/judgment-studies-1.jpg`, `studies/judgment-studies-2.jpg`, `studies/PROVENANCE.md` — original Apache-2.0 calibration strips of invented brands (default vs. decision pairs).
- `runtime/motion.js` — 12 measured ease curves and seek-safe motion API reference (read curves; do **not** require GSAP in Remotion films).
- `runtime/native-ui/` (`native-ui.css`, `native-ui.js`) — clean iOS phone/notification builders (verified zero external URLs, images, or brand assets).
- `NOTE.md` (copied from `docs/hero/NOTE.md`) — example honesty-contract delivery note.

## Skipped
- `runtime/vendor/gsap.min.js` — **GreenSock Standard "No Charge" License (NOT open-source)**.
- `docs/media/*` (~20 MB) — showcase GIFs/MP4s/posters depicting third-party trademarks (**Cluely**, **Spotify**, **Wispr Flow**).
- `runtime/hero3d/vendor/` — vendored `three.js r186` / `opentype.js` (install via npm in film projects if needed instead of vendoring 3+ MB).
- `runtime/fonts/` — Inter OFL (already available via Google Fonts / `@remotion/fonts`).
- `scripts/` — curated scripts are owned separately by `tools/`.

## Taste & Rule Precedence Notes
- Motion Studio's `memory/taste.md`, `examples/`, and `system/MOTION_VIDEO_SYSTEM.md` **always win**.
- `motionmaxxing`'s `Never ship #7` cautions against giant cropped words, colour-flood wipes, circle wipes, and dot-becomes-logo *as unmotivated defaults* — consult `references/judgment.md` §8 ("When the slop thing is right") when matching any of our 15 examples.
- `close.md` end-card ceiling (0.6–1.4 s) aligns closely with Ring's clean centered closer rule (wordmark + one line, no CLI/footer/icon).
