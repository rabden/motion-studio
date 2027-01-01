---
name: ref-reverse-engineer
description: >
  Reverse-engineer a reference motion moment (live website URL, screen recording, MP4/MOV/WebM,
  GIF, Canvas/WebGL/WebGPU/three.js scene) into a falsifiable motion spec (`spec.md` + Gate 1
  `reviews/reference-notes.md`), then verify the rebuild frame-by-frame across up to 5 rounds.
  Adapted from MIT NiazMorshed2007/reanimate and wired to Motion Studio's `tools/ref/`.
---

# Reference Reverse-Engineering (`ref-reverse-engineer`)

Use at **Gate 1** (`system/MOTION_VIDEO_SYSTEM.md` §2) when studying example films, live web references, or user-provided recordings to borrow **timing, easing, choreography, and camera grammar** (never copy, logos, proprietary shaders, or imagery).

> **Licensing & taste rule:** Extract **motion mechanics and measurable curves**, not copyrighted brand copy, logos, SVGs, fonts, or commercial shaders. Every borrowed moment must be logged in `reviews/reference-notes.md` with timestamps, measured vs. estimated numbers, and what you will keep vs. drop.

## 1. Pick Fidelity Level First

| Level | When | Must Match | May Differ |
| --- | --- | --- | --- |
| **motion-faithful** *(default)* | Borrow timing, easing, and seam energy for an original film | Trigger, sequence/order, stagger, step timing (`±80 ms` / `±2–3 f`), easing family, travel ratio & direction | Copy, brand palette, fonts, logos, imagery |
| **pixel-faithful** | Explicitly recreating your own approved UI/component 1:1 | Above + fonts, sizes, colors, spacing, radii, shadows; mean mismatch `≤ 2%` | Only requested edits |
| **mixed** | Borrow one motion mechanic and adapt/add product beats | Cloned mechanic at target fidelity | Additions documented separately |

## 2. Capture & Inspect (By Source Type)

- **Video / MP4 / MOV / GIF (no Bun needed):**
  - Use Motion Studio's Python tools in `tools/ref/` (`burst.py`, `compare.py`, `camtrack.py`, `gradfit.py`, `lightmap.py`, `precedent.py`) plus `bash tools/make-sheets.sh` / `bash tools/seam-strip.sh`.
  - Inspect `ov1_*.jpg` (story), `ov2_*.jpg` (beat timing), and `m12_NNN.jpg` (pose spacing = easing & overshoot).
  - Query the 716-row precedent DB via `python3 tools/ref/precedent.py`.
- **Live website / Canvas / WebGL / WebGPU / three.js:**
  - Inject **`scripts/inpage/clock.js`** ([scripts/inpage/clock.js](scripts/inpage/clock.js)) before page scripts via Playwright `page.addInitScript(...)` for deterministic virtual time (`performance.now`, `Date`, `rAF`, timers, CSS/WAAPI animations) + seeded `Math.random` (`mulberry32`).
  - Inject **`scripts/inpage/gl-hooks.js`** ([scripts/inpage/gl-hooks.js](scripts/inpage/gl-hooks.js)) before page scripts to trace WebGL 1/2, WebGPU, Canvas 2D, and three.js draw calls, shaders, textures, and per-frame animated uniforms (`window.__mcgl.export()`).
  - **Optional upstream Bun helpers:** The upstream `NiazMorshed2007/reanimate` repo ships `capture.ts`, `compare.ts`, `easing.ts`, `frames.ts`, `gl.ts`, and `sheet.ts` which require **Bun** (`bun.sh`) + Playwright + FFmpeg. They are **not** vendored here — install Bun only if you specifically need `gl.ts` or `easing.ts`.
- **Lottie / Rive / prototype export:** Read the JSON/state file directly; do not re-derive exact curves from pixels.

## 3. Write the Spec (`spec.md` + `reviews/reference-notes.md`)

Keep capture artifacts inside `films/<slug>/reviews/ref-<name>/`. For every borrowed beat, record one row with:

- **Target / Source:** video file or URL, time range (`start–end s`), scene type (`A1–G1`).
- **Trigger & Sequence:** what kicks it off, element order, stagger step.
- **Timing & Easing:** start, end, duration (mark **measured** vs. **estimated**), `from → to`, easing family/cubic-bezier, overshoot (`%` or none).
- **Static Dependencies:** z-order, clipping masks, `transform-origin`, font metrics.
- **Keep vs. Drop:** grammar/curve kept; copy/logos/imagery/click-ripples dropped.

Never leave `"?"` in a timing row before building.

## 4. Rebuild & 5-Round Proof Loop

1. Implement the borrowed mechanic in the film's renderer (default Remotion + `remocn`, or HTML+Playwright `seek(t)` via `skills/hyperframe-html`).
2. Capture reference and rebuild with the **exact same** viewport, crop, fps, trigger, and duration.
3. Compare frame-by-frame (using `tools/ref/compare.py`, `tools/seam-strip.sh`, or optional Bun `reanimate` `compare.ts` / `easing.ts`).
4. Read [references/verify.md](references/verify.md) for pass thresholds (`±0.08 s`, easing family, travel within `10%`, mean mismatch `≤ 2%` for pixel-faithful) and the symptom→fix table.
5. Change the **single smallest root cause** each round; re-capture and re-compare. Stop after **5 rounds** — if a row still fails, report the numbers and reason honestly instead of quietly lowering thresholds.

## 5. High-Cost Pitfalls

- **Mismatched viewport or crop:** Fix capture parity before editing animation code.
- **Endpoints only:** Easing lives in the **middle frames** — read 12–24 fps strips, not just frame 0 and final frame.
- **Fallback fonts:** Different font metrics change every pixel; load matching webfonts (or compare timing columns only).
- **Software GL drift / random particles:** Always capture both sides with `scripts/inpage/clock.js` (virtual clock + identical `--seed`).
- **Rebuilding a shader blind:** Check `gl-hooks.js` trace output (draw state, color space, tone mapping) before writing GLSL.

## Bundled Files

- [references/verify.md](references/verify.md) — pass criteria, activity-curve interpretation, failure→fix diagnostic table, round report template.
- [scripts/inpage/clock.js](scripts/inpage/clock.js) — zero-dep pure JS deterministic virtual clock + seeded `mulberry32` `Math.random` override (`258` lines, MIT).
- [scripts/inpage/gl-hooks.js](scripts/inpage/gl-hooks.js) — zero-dep pure JS WebGL 1/2 / WebGPU / Canvas 2D / three.js tracer (`718` lines, MIT).

---

*Provenance: Adapted from MIT-licensed `NiazMorshed2007/reanimate` (`skills/reanimate/SKILL.md`, `references/verify.md`, `scripts/inpage/clock.js`, `scripts/inpage/gl-hooks.js`; commit `3f7a55a2986a84ca2173e86ee9127eefe31d046d`, © 2026 Niaz Morshed). Wired to Motion Studio Gate 1 & `tools/ref/`; Bun `.ts` scripts kept external/optional.*
