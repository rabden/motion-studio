---
name: remotion-core
description: >
  Concise Motion Studio engineering reference for Remotion v4.0.553 APIs, effects, motion blur,
  text/DOM measurement, local font loading, audio analysis, batch rendering, and caption sidecar
  checks. Use alongside `remocn` for how Remotion itself works; never overrides `memory/taste.md`,
  the 15 example films, `system/MOTION_VIDEO_SYSTEM.md`, or `remocn-first`.
---

# Remotion Core Engineering (v4.0.553)

Original studio distillation of current Remotion APIs and gotchas (written from scratch — no verbatim copying from `remotion-dev/skills`). Source precedence stays: **examples & `memory/taste.md` → `system/MOTION_VIDEO_SYSTEM.md` → `remocn` → this skill**.

## 1. Frame-Deterministic Markup Rules

- Keep `useCurrentFrame()` in the **smallest leaf component** that actually animates (prevents full-scene re-renders per frame).
- Read `const { fps } = useVideoConfig()` for all seconds-to-frames expressions (`from`, `trimBefore`, `durationInFrames`) instead of hardcoding `30`.
- Drive every visual value from `useCurrentFrame()` + `interpolate()` / `spring()`. **Never** use CSS `transition`, CSS `@keyframes`, Tailwind animation classes, `setInterval`, `setTimeout`, or `Math.random()`.
- For deterministic randomness, use `random(seed)` from `@remotion/random` (never unseeded PRNG).
- Prefer individual CSS transform shorthands (`scale`, `translate`, `rotate`) and inline `interpolate()` calls when Remotion Studio keyframe editing matters; use `transform` strings only for `skew()`, `perspective()`, or order-sensitive multi-transform chains.
- Load media via `@remotion/media` (`<Video>`, `<Audio>`) and `<CanvasImage>` / `<AnimatedImage>` for images/GIFs/APNG/WebP/AVIF. Place files in `public/` and reference them with `staticFile()`.

## 2. Timing, Scale & Artistic Stepping

- **Perceptual scale:** Pass `output: 'perceptual-scale'` to `interpolate()` on `scale` animations so growth feels visually even across large zoom ranges (`2–6x` macro dives).
- **Smooth non-bouncy spring:** `easing: Easing.spring({ damping: 200 })` works directly inside `interpolate()` with clamped extrapolation.
- **Multi-segment keyframes:** Pass an array of `n - 1` easings for `n` keyframe stops.
- **Posterization:** Pass `posterize: 3` (or similar step integer) to `interpolate()` for intentional stop-motion / stepped frame cadences (e.g., matching `paper` vibe pieces).

## 3. Motion Blur & Transitions (`@remotion/transitions`, `@remotion/motion-blur`)

- **Transition motion blur (preferred for speed):** `<TransitionSeries.Transition>` accepts `motionBlur={{ shutterAngle: 180, samples: 16 }}`.
  - `shutterAngle`: `0` (off) to `360` (full frame); `180` = 1/60 s exposure at 30 fps.
  - **Gotcha:** Passing `enterStyle`, `exitStyle`, `innerEnterStyle`, `innerExitStyle`, `outerEnterStyle`, or `outerExitStyle` alongside `motionBlur` throws an error.
  - Do not overlap adjacent entering/exiting transitions on a middle sequence.
- **General content motion blur:** Wrap fast-moving DOM/element content in `<HtmlInCanvasMotionBlur width={width} height={height} samples={8} shutterAngle={180}>` (`samples`: `1–64`). Child `useCurrentFrame()` calls receive fractional sample frames.
- **Cut overlays without timeline shrinkage:** `<TransitionSeries.Overlay durationInFrames={N} offset={0}>` layers an effect (such as `lightLeak()`) across a cut **without** shortening total duration — unlike `.Transition`, which overlaps adjacent sequences (`total = sum(scenes) - sum(transitions)`).
- Always compute `springTiming()` durations via `.getDurationInFrames({ fps })` when summing total composition length.

## 4. Visual Effects & Color Grading (`@remotion/effects`)

- Native WebGL2/WebGPU pixel effects attach to the `effects={[...]}` prop on `<Img>`, `<CanvasImage>`, `<AnimatedImage>`, `<Solid>`, `<HtmlInCanvas>`, `<Video>` (`@remotion/media`), `<Gif>`, `<RemotionRiveCanvas>`, and `@remotion/shapes`.
- Ordinary `<div>`, `<AbsoluteFill>`, and `<Sequence>` nodes do **not** accept `effects` directly — wrap them in `<HtmlInCanvas>` (and set `growBounds` in CSS px to avoid clipping shadows, blurs, or wave displacements!).
- Useful families (import via `@remotion/effects/<slug>`, e.g., `@remotion/effects/blur`, `@remotion/effects/light-leak`; `uvTranslate`/`xyTranslate` live under `@remotion/effects/translate`):
  - **Color & tone:** `colorCorrection()` (single-pass exposure/temperature/tint/shadows/highlights/blacks/whites/contrast/saturation/vibrance), `levels()`, `curves()` (2–32 strictly increasing `[in, out]` pairs), `lut()` (3D `.cube` only, `LUT_3D_SIZE` 2–256, inline `content` string — no strength param, use `disabled: true` to bypass).
  - **Blur & light:** `blur()`, `zoomBlur()`, `linearProgressiveBlur()`, `radialProgressiveBlur()`, `lightLeak({ seed, hueShift, progress })`, `vignette()`, `shine()`.
  - **Textures & transitions:** `noise()`, `paper()`, `halftone()`, `scanlines()`, `dotGrid()`, `pixelDissolve()`, `venetianBlinds()`, `evolve()`.
- **Custom effects:** Use `createEffect()` (`backend: '2d' | 'webgl2' | 'webgpu'`) with `calculateKey`, `setup`, `apply`, `cleanup`, `validateParams`, and an `InteractivitySchema`. Always reset 2D context state (`filter`, `globalAlpha`, transforms) after drawing and preserve alpha.
- **WebGL requirement:** Render with `--gl=angle` (or `Config.setChromiumOpenGlRenderer('angle')`). `cylinder()`, `sphere()`, and `pageTurn()` use WebGPU.

## 5. Text & DOM Measurement (Two Bug Classes!)

1. **Hidden-scene measurement (always returns `0`):** Never call `getBoundingClientRect()` or read `offsetLeft` on an element inside an unmounted/hidden scene. Use layout constants or measure while visible.
2. **Container CSS scale distortion:** Remotion applies a `scale()` transform to the video container during preview. Divide measured dimensions by `useCurrentScale()`:
   ```tsx
   const scale = useCurrentScale();
   const rect = ref.current.getBoundingClientRect();
   const logical = { width: rect.width / scale, height: rect.height / scale };
   ```
- **Text fitting & overflow (`@remotion/layout-utils`):** Wait for fonts to load (`waitUntilDone()`), then call `measureText()`, `fitText({ text, withinWidth, fontFamily, fontWeight })`, or `fillTextBox({ maxBoxWidth, maxLines })`. Pass `validateFontIsLoaded: true` to catch fallback-font bugs early. Use CSS `outline` rather than `border` on measured text boxes so layout matches.

## 6. Fonts (Google & Local Proxy-Safe Loading)

- Use `@remotion/google-fonts/<Family>` when outbound font access works and always await `waitUntilDone()`.
- Behind proxies or restricted environments (or for custom brand webfonts), prefer **local files in `public/`** via `@remotion/fonts` `loadFont({ family, url: staticFile('...woff2'), weight })` rather than disabling TLS or overriding Chromium.
- For prop-supplied font URLs, pair `loadFont()` inside `useEffect()` with `delayRender()` / `continueRender()` / `cancelRender()` from `useDelayRender()`.

## 7. Audio Visualization, Silence Trimming & Captions

- **Visualization (`@remotion/media-utils`):** Load chunks with `useWindowedAudioData()`, then call `visualizeAudio()` (`numberOfSamples` must be power of 2; pass `optimizeFor: 'speed'` when rendering long/heavy scenes) or `visualizeAudioWaveform()` + `createSmoothSvgPath()`.
  - **Parent-`frame` gotcha:** When passing `audioData` into child components inside `<Sequence>` offsets, pass the parent's `frame` prop down instead of calling `useCurrentFrame()` again inside each child — otherwise visualizations jump discontinuously across cuts.
  - Apply dB logarithmic scaling (`20 * Math.log10(value)`) so bass doesn't pin every bar at 100%.
- **Adaptive silence detection (FFmpeg):**
  1. Measure loudness threshold: `ffmpeg -i input.mov -map 0:a -af loudnorm=print_format=json -f null /dev/null` → read `input_thresh`.
  2. Detect silences: `ffmpeg -i input.mov -map 0:a -af "silencedetect=noise=${THRESH}dB:d=0.5" -f null /dev/null`.
  3. Trim via `<Video trimBefore={Math.floor(leadingEnd * fps)} durationInFrames={...} />`.
- **Caption sidecar delivery check:** When shipping `.srt` or `.vtt` sidecars, follow [references/caption-delivery-check.md](references/caption-delivery-check.md) before Gate 7 hand-off.

## 8. Rendering, Browser Caveat & Hand-off

- **Browser executable warning:** Remotion's **bundled headless browser** ships required `<HtmlInCanvas>` / canvas-capture APIs and fixes. **Do NOT pass `--browser-executable`** (or set `browserExecutable`/`chromeMode`) when a composition uses `<HtmlInCanvas>`, `@remotion/effects`, or `<HtmlInCanvasMotionBlur>`. If a proxy breaks Google Fonts TLS certs, bundle the `.woff2` files locally with `@remotion/fonts` instead of swapping browsers.
- **Always pass composition ID** on CLI renders (`npx remotion render <id> out/film.mp4`) so non-interactive runs never stall on a picker. Check IDs with `npx remotion compositions`.
- **Batch stills in one render call:**
  ```bash
  npx remotion render <id> out/frames --frames=0,30,90 --image-format=png
  ```
  Note zero-padding matches the highest frame number (`element-04.png`, `element-30.png`) — list the folder instead of guessing filenames, or pass `--image-sequence-pattern`.
- **Transparent overlays:**
  - ProRes 4444 (editor hand-off): `--image-format=png --pixel-format=yuva444p10le --codec=prores --prores-profile=4444`
  - VP9 WebM (browser): `--image-format=png --pixel-format=yuva420p --codec=vp9`
- **Editable NLE export (optional):** Export OpenTimelineIO (`.otio`) for DaVinci Resolve / Premiere 25.6+ when requested; keep native `<Video>`/`<Audio>`/`<Img>` clips editable and bake unsupported effects/transitions as ProRes 4444 alpha overlays or WAV stems.
- **Test-render telemetry/billing flag:** On licensed setups, add `--is-production=false` for test renders (individuals / orgs ≤ 3 employees use `--license-key=free-license` only if explicitly requested; see license note below).
- **Dynamic metadata:** Use `calculateMetadata` with `abortSignal` for dynamic durations/dimensions/`defaultOutName`/`defaultCodec`.

## 9. Live Remotion Docs Lookup (No Guessing!)

Never guess props or API signatures when online:
1. Search via Remotion's public Algolia index (`applicationId: PLSDUOL1CA`, `indexName: remotion`) via `POST https://plsduol1ca-dsn.algolia.net/1/indexes/*/queries?x-algolia-api-key=3e42dbd4f895fe93ff5cf40d860c4a85&x-algolia-application-id=PLSDUOL1CA`.
2. Take any `https://www.remotion.dev/docs/...` URL, strip query/hash, and **append `.md`** to fetch token-cheap Markdown directly (e.g., `https://www.remotion.dev/docs/effects/color-correction.md`).

## 10. Licensing Note

Remotion and `remotion-dev/skills` use the **Remotion License** (NOT MIT): free for individuals, non-profits, evaluation, and for-profit organizations with **up to 3 employees**; a paid **Company License** is required for 4+ combined headcount on commercial/shared client work. Do not vendor verbatim files from `remotion-dev/skills` into redistributed products.

## See Also (Studio-Root Paths)

- `system/DETERMINISM.md` — unified frame-determinism contract across renderers
- `skills/remocn/SKILL.md` — component selection & v3 catalog (`remocn-first`)
- `skills/lottie-motion/SKILL.md` — easing curves, timing palettes & Gate 5 troubleshooting
- `tools/qa/spikecheck.py` & `tools/seam-strip.sh` — post-render verification
