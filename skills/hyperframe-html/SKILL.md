---
name: hyperframe-html
description: >
  Alternative deterministic HTML + Playwright `window.seek(t)` + FFmpeg renderer workflow for
  Motion Studio (used ONLY when rebuilt product UI cannot be expressed cleanly in Remotion +
  remocn). Synthesizes virtual-clock injection, closed-form spring math, log-zoom camera,
  carry-aware odometers, vector seam ledgers, chunked BT.709 rendering, and seek-safety traps.
---

# Deterministic HTML + Playwright Renderer (`hyperframe-html`)

Use **only** when a film needs complex rebuilt product UI that `remocn` / Remotion cannot express cleanly (`system/MOTION_VIDEO_SYSTEM.md` §4). State this renderer choice in `BRIEF.md`; **one renderer per film.** All 15-example rules, `SCENE_GRAMMAR.md`, Gates 0–7, and Ring's taste rules apply identically.

> **Explicit Motion Studio overrides (never drop these!):**
> - **NO click ripples or rings** (`memory/taste.md` & Rule #18). Cursor clicks are **press-in + spring bounce back** only (`1 - 0.16 * exp(-((t - tc) / 0.045)^2)`).
> - **Preserve Gate 2 storyboard approval.** Never skip waiting for a yes before building.
> - **Cuts are allowed and encouraged.** Ignore upstream *"never cut"* dogma — the 15 example films define pacing & grammar.

## 1. Pure-Time Architecture

Every frame is a pure function `window.seek(t)` (where `t` is seconds):

- **Layer stack:** `#bg` (stage color/shader) → `#thr` (optional canvas trail) → `#world` (camera-transformed scene) → `#hud` (screen-space cursor, wordmark lockup).
- **Camera transform (log-zoom on springs!):**
  ```css
  #world { transform: translate(960px, 540px) scale(z) translate(-cx, -cy); }
  ```
  Always animate **`Math.log(z)`** on springs, then take `z = Math.exp(logZ)` — linear zoom in `z` feels uneven during `2–6x` macro dives.
- **Zero `will-change` on camera-scaled nodes:** Putting `will-change: transform` on `#world` or macro-zoomed cards forces Chromium to rasterize once at 1× and produces blurry zoomed text.
- **Virtual clock & seeded PRNG:** Before any page script runs, inject `skills/ref-reverse-engineer/scripts/inpage/clock.js` via Playwright `page.addInitScript(...)` so `Math.random` (seeded `mulberry32`), `performance.now`, `Date`, `rAF`, timers, and CSS/WAAPI animations obey one deterministic clock.
- **Optional GSAP seek:** If using GSAP (`MorphSVG`, `DrawSVG`, `MotionPath`, `SplitText`, `CustomEase`), follow `skills/gsap-seek/SKILL.md` (`paused: true`, seek only via `tl.time(t, true)` / `tl.progress(p, true)`).

## 2. Closed-Form Pure-Time Math (Zero State Accumulation)

```js
// Closed-form damped step response: 0 -> 1 for any tau >= 0 (no frame-step drift!)
function stepR(tau, { w, z }) {
  if (tau <= 0) return 0;
  if (z >= 1) {
    const x = w * tau;
    return 1 - Math.exp(-x) * (1 + x);
  }
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * tau) * (Math.cos(wd * tau) + (z * w / wd) * Math.sin(wd * tau));
}

// Multi-event Track: sum of one spring per target change (order-independent seeking!)
class Track {
  constructor(v0) { this.v0 = v0; this.cur = v0; this.ev = []; }
  to(t, v, sp) { if (v !== this.cur) { this.ev.push([t, v - this.cur, sp]); this.cur = v; } return this; }
  at(t) { let v = this.v0; for (const [ti, d, sp] of this.ev) v += d * stepR(t - ti, sp); return v; }
}
```

- **Damping guides:** `0.72–0.9` for tiny pop overshoot; `1.0` for camera & text. To arrive at time `T`, trigger target change `~0.3 s` early (tune by `w`).
- **Edge-split stretch** (toggles, sliding tab indicators): put leading edge on a stiff spring (`w: 34`) and trailing edge on a soft spring (`w: 19`), `width = R - L`.
- **Content swap with blur (`vis`):**
  ```js
  function vis(t, tin, tout, dOut = 0.12) {
    const e = stepR(t - tin, { w: 26, z: 1 });
    const x = tout == null ? 0 : Math.min(1, Math.max(0, (t - tout) / dOut));
    const xo = x * x;
    return { o: e * (1 - xo), b: (1 - e) * 10 + xo * 10, dy: (1 - e) * 16 - xo * 10, e };
  }
  ```
- **Cursor (no ripple!):** Lean `clamp(-vx * 0.0045, ±14°)`; bounce press `1 - 0.16 * Math.exp(-((t - tc) / 0.045) ** 2)`. Pure-time trail samples cursor at `t - k * 0.009` (`k <= 22`).
- **Carry-aware odometer:** Slot strips `0–9,0` clipped vertically only (`clip-path: inset(0 -80px)`). Digit place `p`:
  `floor(v / 10^p) % 10 + max(0, (v % 10^p) - (10^p - 1))`
  so higher digits only roll while the lower digit carries. Ease `v` with `easeOutQuart` onto the exact target integer.

## 3. Multi-Scene Seek-Safety & Vector Seam Ledger (`ledger.json`)

Lessons from production multi-scene HTML films:

- **Master timeline owns ONLY seams.** Keep each scene self-contained; pre-create all DOM nodes up front (never spawn tweens or mutate DOM inside seek callbacks).
- **Root-resolution fallback:** When inlining sub-compositions, `document.currentScript.closest('#root')` can return `null` if the runtime clones `<script>` outside the root div — always use:
  ```js
  const R = (document.currentScript && document.currentScript.closest('#op-root'))
            || document.querySelector('#op-root');
  ```
- **Seamless surface cuts (no background flash!):** Never opacity-crossfade two opaque dark/light cards over a contrasting stage (the stage bleeds through at 50%). Fade outgoing **content** to bare surface → hard cut (`opacity 1/0 → 0/1`) → morph/reveal incoming content on the identical surface.
- **Persistent chat/feed continuity:** Anchor prior settled rows from a shared bottom-anchored container; translate the stack up by `newRow.offsetHeight + gap` so scene `N` end frame matches scene `N+1` start frame within `≤ 0.5 px`.
- **Measure live target once (if text wraps):** Temporarily fill final wrapped prompt text to read the live send-key rect once at setup, or use fixed layout constants.
- **Vector Seam Ledger (`ledger.json`):** Maintain one row per cut confirming exit and entry agree on `axis` (`x`/`y`/`z`) and `dir` (`-1` left/up/shrink, `+1` right/down/expand):
  ```json
  {
    "fps": 30,
    "seams": [
      {
        "id": "card -> counter",
        "cut": 3.76667,
        "technique": "velocity-matched cut, upward",
        "exit": { "selector": "#c-card", "axis": "y", "dir": -1 },
        "entry": { "selector": "#d-stage", "axis": "y", "dir": -1 }
      }
    ]
  }
  ```
  Verify every cut at 24 fps with `bash tools/seam-strip.sh`.

## 4. Playwright + FFmpeg BT.709 Render Pipeline (With Motion Blur)

For crisp 60 fps output with **4-subframe shutter motion blur** (`360°` shutter centered on each frame):
- Subframe timestamp: `subT(i) = Math.floor(i / 4) / 60 + ((i % 4) - 1.5) / 240` (for 30 fps films, swap `60→30`, `240→120`).
- FFmpeg encode & BT.709 color tagging:
  ```bash
  ffmpeg -y -framerate 240 -i s%05d.png \
    -vf "tmix=frames=4:weights='1 1 1 1',select='eq(mod(n\,4)\,3)',setpts=N/(60*TB),scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
    -r 60 -c:v libx264 -preset slow -crf 15 -tune film \
    -color_primaries bt709 -color_trc bt709 -colorspace bt709 seg.mp4
  ```
- **Chunked & crash-resilient rendering:**
  - Render in ~4 s chunks (e.g., 960 subframes at 60 fps × 4), encode segment, delete raw PNGs, then concat with `-c copy` and mux audio.
  - Retry failed subframes on a fresh page; relaunch browser on disconnect; restart if page `READY` times out.
  - End render script with **`process.exit(0)`** (`browser.close()` can hang after headless crashes).
- **Audio single source of truth:** Export `cues.json` directly from the same timeline constants used by `seek(t)`, then mix/verify via `tools/audio/` + `tools/check-mix.py`.

## 5. Post-Render Verification

- Scan for 1-frame spikes, black frames, and chunk seams: `python3 tools/qa/spikecheck.py out/film.mp4`.
- Confirm UI text never jitters across frames: `python3 tools/qa/uibbox.py`.
- Check every seam at 24 fps: `bash tools/seam-strip.sh out/film.mp4 <start> <end>`.
- Starter files live in `templates/html-playwright/`.

---

*Provenance: Synthesized from MIT `AbubakrChan/product-launch-motion` (`references/technique.md`, `legacy/references/10-traps.md`; commit `edbfb105382f21507bad895d8b5f6e0faa67487c`), Apache-2.0 `heygen-com/hyperframes-launches` (`cloud-render-launch/HANDOFF.md`, `heygen-apple-motion/01-ui-sting/ledger.json`; commit `d7ac35069d74a3a437780579b3b7fe2f3eeace5f`), and MIT `NiazMorshed2007/reanimate` (`scripts/inpage/clock.js`; commit `3f7a55a2986a84ca2173e86ee9127eefe31d046d`). Enforces Motion Studio taste overrides (zero click ripples, Gate 2 approval, cuts allowed).*
