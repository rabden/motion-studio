# Deterministic HTML + Playwright Starter (`templates/html-playwright/`)

Use this alternative renderer **only** when a film needs rebuilt product UI or custom shaders that Remotion + `remocn` cannot express. Same scene grammar, same taste rules, same gates.

## Virtual Clock Injection
Before loading the page in Playwright, inject the deterministic virtual clock from:
```
../../skills/ref-reverse-engineer/scripts/inpage/clock.js
```
It overrides `Math.random`, `performance.now`, `Date`, timers, `requestAnimationFrame`, `requestIdleCallback`, and CSS/WAAPI timelines so every frame depends solely on `window.seek(t)`.

## Critical Render Rules
- **No `will-change: transform`** on camera-scaled containers (`#world`): Chromium caches a low-res layer and blurs upscaled zooms.
- **No click ripples:** animate press bounce via `cursorBounce(t, tClick)` with `transform-origin` on the cursor hotspot (`7.5px 4.5px` for `arrow.svg`).
- **Chunked capture:** for long films, render 960 subframes per chunk, encode each segment, **delete the chunk's PNGs**, then concat with `-c copy` and mux AAC.
- **Crash resilience:** retry failed subframes on a fresh page, relaunch disconnected browsers, and call `process.exit(0)` at script end (`browser.close()` can hang after a crash).
- **Zero drift-then-snap:** never measure `getBoundingClientRect()` from hidden elements; use layout constants or measure once while visible.

## 4-Subframe Motion Blur + BT.709 60 fps Encode
Capture 4 subframes centered on each 60 fps output frame:
```js
const subT = (i) => Math.floor(i / 4) / 60 + ((i % 4) - 1.5) / 240;
```
Then encode with FFmpeg (`yuv420p`, BT.709 TV range, CRF 15):
```bash
ffmpeg -y -framerate 240 -i frames/s%05d.png \
  -vf "tmix=frames=4:weights='1 1 1 1',select='eq(mod(n\,4)\,3)',setpts=N/(60*TB),scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -r 60 -c:v libx264 -preset slow -crf 15 -tune film \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  out/film-v1.mp4
```
*(Source: capture/tmix recipe adapted from `AbubakrChan/product-launch-motion/references/technique.md`, MIT.)*

## Local Preview
Serve the film folder locally and open `index.html?play=1` for manual looping preview (never enabled during headless capture).
