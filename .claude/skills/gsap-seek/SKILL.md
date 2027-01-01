---
name: gsap-seek
description: >
  Opt-in deterministic GSAP reference strictly for Motion Studio's HTML + Playwright `seek(t)`
  fallback renderer or custom SVG morph/draw math (`MorphSVG`, `DrawSVG`, `MotionPath`,
  `CustomEase`, `SplitText`, `Flip`). Never overrides `remocn-first` in default Remotion films.
---

# GSAP Deterministic Seeking (Opt-In Only)

> **Scope rule:** Default Motion Studio films use **Remotion + `remocn`**. Load this skill **only** when building with the alternative **HTML + Playwright `seek(t)` renderer** (`system/MOTION_VIDEO_SYSTEM.md` §4) or porting SVG morph/path math. Never replace `remocn` components or Remotion's `useCurrentFrame()` + `interpolate()` with live GSAP tickers.

## 1. Licensing (Post-Webflow Acquisition)

- `greensock/gsap-skills` is **MIT**.
- All GSAP plugins — including formerly paid Club GSAP plugins (**`SplitText`**, **`MorphSVGPlugin`**, **`DrawSVGPlugin`**, **`MotionPathPlugin`**, **`CustomEase`**, **`ScrambleTextPlugin`**, **`InertiaPlugin`**, **`Flip`**) — are **100% free including commercial use** from the public `gsap` npm package (`npm install gsap`). No `.npmrc` auth token or private registry is needed.

## 2. Hard Determinism Contract (Never Break)

In frame-by-frame rendering (`window.seek(t)`), **wall-clock playback causes non-repeatable frames**:

1. **Always create paused timelines:**
   ```js
   const tl = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: "power2.out" } });
   ```
2. **Seek exclusively by explicit time/progress with `suppressEvents = true` when scrubbing:**
   ```js
   window.seek = (tSec) => {
     tl.time(tSec, true); // or tl.progress(tSec / DURATION, true)
   };
   ```
   Call `tl.time(0, false)` once only if pre-initializing state before frame 0, then seek deterministically on every frame.
3. **Register plugins once at module top-level** via `gsap.registerPlugin(...)` before building timelines.
4. **Never rely on hidden-DOM layout reads:** `Flip.getState()`, `offsetLeft`, and `getBoundingClientRect()` return `0` or wrong coordinates on `display: none` scenes. Measure once while laid out & visible, or use fixed layout constants.
5. **Stacked `from()` / `fromTo()` rule:** When multiple `from()`/`fromTo()` tweens target the same property of the same element, set **`immediateRender: false`** on later tweens so backward/random seeking never leaves the wrong initial state baked in.
6. **Avoid `onUpdate` mutations that spawn tweens or mutate DOM structure.** Pre-create all DOM nodes; slice `textContent` purely as a function of tween progress if animating text.

### Strictly Banned in Motion Studio Films
- ❌ `gsap.utils.random(...)` and `"random(...)"` string vars (uses `Math.random()`) — use seeded PRNG (`mulberry32` via `skills/ref-reverse-engineer/scripts/inpage/clock.js` or `@remotion/random`).
- ❌ `gsap.utils.shuffle(...)` and `stagger: { from: "random" }` (non-deterministic).
- ❌ Live clock playback (`tl.play()`, `gsap.delayedCall()`, `gsap.ticker.add(...)`, `delay`-chained standalone tweens).
- ❌ `ScrollTrigger`, `ScrollSmoother`, `Observer`, `Draggable`, and `GSDevTools` (not for fixed-frame MP4 renders).
- ❌ `will-change` on camera-scaled parent containers (triggers raster blur during macro zooms).
- ❌ Mixing GSAP's ticker with Remotion's `useCurrentFrame()`.

## 3. Timeline Sequencing & Position Parameter

Prefer one master paused timeline (or seam-only master timeline driving paused child timelines) over loose delays:

```js
const master = gsap.timeline({ paused: true });
const sceneA = gsap.timeline({ defaults: { ease: "power3.out" } });

sceneA.addLabel("enter", 0)
  .to(".hero", { y: 0, autoAlpha: 1, duration: 0.45 }, "enter")
  .to(".accent", { scaleX: 1, duration: 0.3 }, "<0.12")     // 0.12s after prev start
  .to(".sub", { y: 0, autoAlpha: 1, duration: 0.35 }, "-=0.15"); // overlap prev end

master.add(sceneA, 0);
```

- Position shortcuts: `1` (absolute seconds), `"+=0.5"` (after end), `"-=0.2"` (before end), `"label"`, `"label+=0.3"`, `"<"` (same start as previous), `"<0.2"` (0.2 s after previous start).
- **Prefer transform aliases** (`x`, `y`, `xPercent`, `yPercent`, `scale`, `scaleX`, `scaleY`, `rotation`, `rotationX`, `rotationY`, `skewX`, `skewY`) over `top`/`left`/`width`/`height` or raw `transform` strings.
- Use **`autoAlpha`** instead of `opacity` when elements must become `visibility: hidden` at `0`.
- Use **`svgOrigin`** (global SVG space) OR `transformOrigin` — **never both** on the same SVG element.
- Directional rotation suffixes: `"-170_short"`, `"+=90_cw"`, `"-=90_ccw"`.

## 4. High-Value Free Plugins for Product Films

| Plugin | Import | Best Motion Studio Use | Key Options / Gotchas |
| --- | --- | --- | --- |
| **MorphSVG** (v3.14+) | `gsap/MorphSVGPlugin` | Icon-to-icon & logo morph seams | `type: "rotational"` avoids kinks; `shapeIndex: "log"` once to pick clean mapping (array for multi-segment, negative reverses); `smooth: "auto"`; `curveMode: true`; `precompile: "log"` to skip startup cost; `MorphSVGPlugin.convertToPath("circle,rect,ellipse,line")`; optional `render(rawPath, target)` + `updateTarget: false` for Canvas drawing. |
| **DrawSVG** | `gsap/DrawSVGPlugin` | Signature strokes, checkmarks, underlines, connector lines | Visible segment syntax `"start end"` (`"0% 0%"` → `"0% 100%"`, or `"20% 80%"`). Element **must** have visible `stroke` and `stroke-width`. |
| **MotionPath** | `gsap/MotionPathPlugin` | Cursor arcs, gliding cards, badge flights | `{ path: "#curve", align: "#curve", alignOrigin: [0.5, 0.5], autoRotate: true, curviness: 1 }`. |
| **CustomEase** | `gsap/CustomEase` | Matching measured curves from example films | `CustomEase.create("sig", ".16,1,.3,1")` (cubic-bezier) or full normalized SVG path `"M0,0 C... 1,1"`. |
| **SplitText** (v3.13+) | `gsap/SplitText` | Masked word/line kinetic waterfalls | `type: "lines"` / `"words"` / `"chars"`, **`mask: "lines"`** (`overflow: clip` wrappers!), `autoSplit: true` + `onSplit(self)` returning the tween so font load re-splits stay synced; wait for `document.fonts.ready` first. Does not support SVG `<text>`. |
| **ScrambleText** | `gsap/ScrambleTextPlugin` | Brief code/CLI glyph decodes | **Caution:** verify determinism with seeded clock (`clock.js`); never leave running past the hold. `{ text, chars: "01", revealDelay }`. |
| **Flip** | `gsap/Flip` | Layout reorder / expand-collapse inside one scene | Capture `Flip.getState(".item")` while visible at scene build (never hidden!); avoid mutating DOM inside seek callbacks. |

## 5. Pure Deterministic Utilities (`gsap.utils`)

Safe helpers (all support curried function form by omitting the final value argument):
- **Ranges & lerping:** `clamp(min, max, v)`, `mapRange(inMin, inMax, outMin, outMax, v)`, `normalize(min, max, v)`, `interpolate(start, end, p)` (supports numbers, **colors**, and matching-key **objects**!), `snap(stepOrArray, v)`.
- **Distribution & wrapping:** `distribute({ base, amount | each, from: "start" | "center" | "edges" | "end", grid, axis, ease })` (**do NOT pass `from: "random"`**), `wrap(min, max, v)`, `wrapYoyo(min, max, v)`.
- **Units, colors & piping:** `getUnit(v)`, `unitize(v, unit)`, `splitColor(color, returnHSL?)`, `pipe(f1, f2, f3)`, `selector(scope)`, `toArray(val, scope)`.

## 6. Performance Notes (Headless Capture)

- Animate compositor properties (`x`, `y`, `scale`, `rotation`, `opacity`) instead of layout props (`width`, `height`, `top`, `left`).
- Batch DOM reads before writes.
- Use `stagger` instead of dozens of manual-delay tweens.
- Never put `will-change: transform` on a camera-scaled wrapper node during headless macro zoom renders (rasterizes at 1× and blurs).

---

*Provenance: Adapted from MIT-licensed `greensock/gsap-skills` (`skills/gsap-core`, `gsap-timeline`, `gsap-plugins`, `gsap-utils`, `gsap-performance`; commit `aed9cfd3277740755f6bfc1155c7aa645403b760`, © 2026 GreenSock). Stripped default-library promotion, `ScrollTrigger`, framework lifecycle skills, and non-deterministic `random()`/`shuffle()` patterns; added Motion Studio deterministic `seek(t)` contract.*
