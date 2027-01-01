# Studio Shaders (`assets/shaders/`)

Verified, license-clean WebGL / GLSL shader modules for payoff scenes and hero transitions.

| File | Source | License | Purpose |
| --- | --- | --- | --- |
| `liquid-refraction.js` | [`heygen-com/hyperframes-launches`](https://github.com/heygen-com/hyperframes-launches) (`liquid-brand-refraction/js/liquid-refraction.js`, commit `d7ac35069d74a3a437780579b3b7fe2f3eeace5f`) | Apache-2.0 | Pure WebGL2 (`#version 300 es`) dual-texture liquid refraction switch shader (no media/fonts/logos copied). |

## Determinism rules
- Always supply `preserveDrawingBuffer: true` when capturing headless frames.
- Drive shader time/progress strictly from `frame / fps` (or `window.seek(t)`), **never** `performance.now()` or `requestAnimationFrame` deltas.
- Run a black-frame / NaN scan after rendering WebGL scenes (`tools/qa/spikecheck.py`).
- Check zero non-OSS media or commercial fonts are imported into shader scenes.
