# Frame Determinism Contract (Motion Studio)

Every renderer, library, shader, and helper used in Motion Studio must produce **bit-reproducible frames for any given frame number or timestamp `t`**, regardless of CPU speed, render order, concurrency, or retry.

Non-deterministic frames cause flicker, diverging parallel chunks, drift-then-snap transitions, and broken 24 fps seam reviews.

---

## Core Invariants (All Renderers)

1. **Pure frame function:** Every visual property (position, scale, opacity, text slice, SVG path morph, shader uniform, audio cue) is computed solely from `frame` (integer) and `fps`, or seek time `t = frame / fps`.
2. **Banned wall-clock & random APIs:**
   - No `Math.random()` — use seeded PRNG (`random(seed)` from `@remotion/random` or deterministic hash helper).
   - No `Date.now()`, `new Date()`, or `performance.now()`.
   - No `setTimeout`, `setInterval`, `requestIdleCallback`, or free-running `requestAnimationFrame` loops.
   - No CSS `transition` or CSS `@keyframes` running on wall-clock time unless explicitly paused and seek-scrubbed by virtual clock / WAAPI `.currentTime`.
3. **Preloaded assets & fonts:** All fonts, images, SVGs, and JSON specs finish loading *before* frame 0 is captured. Never load assets mid-render.
4. **Static target geometry:** Never read `getBoundingClientRect()`, `offsetLeft`, or element refs inside a hidden, unmounted, or scaled-down scene (they return `0` or distorted coordinates). Use layout constants, or measure once while visible and adjust for camera scale.
5. **No `will-change` abuse under camera zoom:**
   - Under Remocn slow zooms (`drift`), promote **one** `willChange: "transform"` layer per text block container — never per character/word and never the bordered outer container itself (`libs/remocn/anti-patterns.md`).
   - Under Playwright/CSS 2D camera scaling, put **zero** `will-change` on camera-scaled nodes (causes bitmap blur during macro moves).
6. **Sub-frame continuity:** On every object-to-object seam, verify at 24 fps (`tools/seam-strip.sh`) and confirm matching exit/entry axis and direction (`ledger.json`) with clipped-rise continuity ≤0.5 px.

---

## 1. Remotion (Default Renderer)

- **Canvas:** Author at `1280×720 @ 30 fps`; export 1080p via `--scale=1.5` and 4K via `--scale=3` (or `output: 'perceptual-scale'` where appropriate on Remotion 4.0.553+). Square (1:1) and vertical (9:16) are separate compositions, never crops.
- **Timing & randomness:** Drive animations exclusively from `useCurrentFrame()` and `useVideoConfig()`. Use `random('seed-name')` from `@remotion/random` (never `Math.random()`).
- **DOM measurement inside scaled canvases:** When measuring DOM nodes in Remotion, divide measured sizes by `useCurrentScale()` so preview scaling and `--scale` exports match identically.
- **Audio visualization:** Always pass the **parent** composition `frame` into audio visualization helpers inside `<Sequence>` blocks so bars stay synced to global audio timestamps.
- **Module isolation:** Register compositions with `lazyComponent={() => import('...')}` rather than static imports so a single broken v3 component (e.g., malformed logo SVG path) cannot break the whole bundle.
- **Fonts:** Load once via `@remotion/google-fonts` (`loadFont()`) or local `@remotion/fonts` (preferred offline / behind TLS proxies). Validate with `@remotion/layout-utils` (`validateFontIsLoaded`).
- **WebGL & browser flags:**
  - Always pass `--gl=angle` (required by `@remocn/gsh` WebGL gradient grounds; without it they render black).
  - **Caveat on `--browser-executable`:** Passing a custom full Chrome/Chromium binary can fix proxy CA font-loading failures, **but** Remotion warns it breaks `<HtmlInCanvas>`, `<HtmlInCanvasMotionBlur>`, and `@remotion/effects` pipelines. Prefer local `@remotion/fonts` instead of `--browser-executable` whenever using those features. Never disable TLS checks.
- **Batch stills:** Use `npx remotion render --frames=0,45,90` (or per-beat stills) for Gate 3 verification so stills reflect exact export rendering.

---

## 2. GSAP Seek (Opt-In Only — HTML/Playwright or Custom SVG Morphs)

> GSAP is **never** the default over `remocn` (`system/INTEGRATION_POLICY.md` §1). Use only when a beat needs GSAP-specific plugins (`MorphSVG`, `DrawSVG`, `MotionPath`, `CustomEase`, `SplitText`, `ScrambleText`, `Flip`).

- **Always create paused timelines:** `const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } })` (explicitly set eases per tween as needed).
- **Seek explicitly per frame:** Drive the entire film from `tl.time(t)` or `tl.progress(p, true)` (with `suppressEvents` set intentionally if callbacks mutate DOM, or prefer pure state recomputation with no side-effectful callbacks).
- **Banned GSAP APIs:**
  - `gsap.utils.random(...)` and `gsap.utils.shuffle(...)`
  - `stagger: { from: "random" }` (use deterministic index order or precomputed seeded array)
  - `gsap.ticker` / live playback loops
  - `ScrollTrigger` (irrelevant and non-deterministic in frame renders)
- **SplitText safety:** Call `SplitText` once during setup after `document.fonts.ready`; never re-split inside `seek(t)`.

---

## 3. Lottie / dotLottie

- **Frame-indexed playback only:** Disable autoplay and loop clocks (`autoplay={false}`). Drive the animation solely by calling `goToAndStop(frameNumber, true)` (or setting Remotion `@remotion/lottie` frame binding) from the composition `frame` / seek time `t`.
- **Match frame rates explicitly:** Convert `(t * lottieFps) % totalFrames` (or clamped `[0, totalFrames - 1]`) — never assume the Lottie file matches 30 fps.
- **Self-contained assets:** Inline or serve local JSON/`.lottie` files via `staticFile()` (no runtime CDN fetches).

---

## 4. WebGL / Three.js / Custom Shaders

- **Time uniform = frame time:** Pass `u_time = frame / fps` (never `clock.getElapsedTime()` or `Date.now()`).
- **Freeze `devicePixelRatio` at load:** Capture `DPR` once before rendering begins so window/CDP shifts do not change pixel density mid-export.
- **Virtual clock & hook auditing:** Use `skills/ref-reverse-engineer/scripts/inpage/clock.js` (and `gl-hooks.js` when inspecting reference shaders) to trap accidental timers or unseeded randomness.
- **NaN / black-frame guard:** Shader division by zero or negative `pow()` emits NaN black frames that silently slip past static checks. Scan every rendered output with `tools/qa/spikecheck.py` (or `ffmpeg blackdetect`).
- **Deterministic post-processing:** Use explicit seeded noise functions (e.g., hash-based GLSL grain) keyed on `u_time` / `u_frame`.

---

## 5. HTML + Playwright `seek(t)` Renderer

Use only when a film needs rebuilt interactive product UI that `remocn` cannot express (`system/MOTION_VIDEO_SYSTEM.md` §4).

- **Virtual clock first:** Inject `skills/ref-reverse-engineer/scripts/inpage/clock.js` via `page.addInitScript(...)` **before** page scripts run. It overrides `Math.random`, `Date`, `performance.now`, `setTimeout`/`setInterval`, `rAF`, `requestIdleCallback`, and CSS/WAAPI timelines.
- **Single entry contract:** Expose `window.seek(t)` (async only if awaiting paint/GPU flush, never sleeping on wall clock) and a `window.__READY__` flag resolved after `document.fonts.ready` + image decode.
- **Pure-time math:** Prefer closed-form damped springs (`stepR(tau, {w, z})`), monotone cubic keyframes (Fritsch-Carlson), and `log(z)` camera zooms over stateful frame-accumulation integrators (accumulators drift if you seek out of order or render chunks).
- **Camera-scaled DOM:** Keep **zero `will-change`** on nodes under dynamic CSS `transform: scale(...)`. For crisp text during fast zooms, verify via `tools/qa/uibbox.py` that text bounding boxes never jitter sub-pixel.
- **Chunked & resilient export:** Render in ~4 s chunks (deleting intermediate PNGs after muxing), auto-retry crashed Chromium workers, encode BT.709 cleanly (optional 4-subframe `tmix` motion blur), and exit cleanly with `process.exit(0)`.
- **Seam contract:** Pair every scene hand-off with `ledger.json` (matching exit/entry axis and sign) and check transitions with `tools/seam-strip.sh` and `tools/qa/spikecheck.py`.
