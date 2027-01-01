# Source Provenance: `heygen-com/hyperframes-launches`

- **Origin URL:** https://github.com/heygen-com/hyperframes-launches
- **Commit SHA:** `d7ac35069d74a3a437780579b3b7fe2f3eeace5f` (`2026-09-26`; last push `2026-10-04`)
- **SPDX License:** `Apache-2.0` (**original composition source code, configuration, and documentation ONLY**). Per upstream `NOTICE`, bundled media, brand assets, fonts, logos, audio, video, screenshots, and third-party software are explicitly **NOT** Apache-2.0.
- **Motion Studio role:** Multi-scene seek-safety notes, vector seam ledger schema, and distilled timing/slot recipes from the 4 Apple-motion templates.

## Kept
- `recipes/HANDOFF-seek-notes.md` — copied from `cloud-render-launch/HANDOFF.md` (seek-safe root resolution fallback, master-timeline owns seams only, bottom-anchored chat continuity ≤0.5 px, permission-prompt choreography).
- `recipes/ledger-example.json` — copied from `heygen-apple-motion/01-ui-sting/ledger.json` (clean JSON vector seam contract: `exit`/`entry` `axis` + `dir`).
- `recipes/apple-motion-timing-recipes.md` — original concise distillation of `heygen-apple-motion/01..04` timing, ease-family, and slot structures.

## Cross-Referenced (Not Duplicated Here)
- `liquid-brand-refraction/js/liquid-refraction.js` (Apache-2.0 pure WebGL2 GLSL shader) is placed in `assets/shaders/liquid-refraction.js` by the assets builder to avoid duplication.

## Skipped (Hard License / LFS Exclusion)
- **ALL binary media, audio (`104 mp3`, `4 wav`, `1 m4a`), video (`103 mp4`, `2 webm`), images (`161 png`, `24 jpg`, `1 gif`, `1 webp`), brand SVGs (`59 svg`), GLB models (`iphone.glb`, `heygen-prism.glb`), dotLottie files (`3`), and Git LFS stubs (`576/581` binaries were unsmudged LFS pointers).**
- **ALL fonts (`168 woff2`, `5 ttf`, `2 otf`)** — contains commercial/proprietary fonts (`ABCSolarDisplay`, `TTNormsPro`, `GalaxieCopernicus`, `refsans-medium`).
- **ALL vendored `gsap.min.js`** (3 copies — GreenSock Standard License).
- `vfx-heygen-combined/scripts/capture-heygen-mobile.ts` (broken external path) and `website-to-hyperframes/audio/vo/regenerate-vo.sh` (HeyGen API locked).

## Taste & Rule Precedence Notes
- Ignore any `"Made with HyperFrames"` badges or footer text from the source templates (use Ring's clean centered closer from `memory/taste.md`).
- Replace any click ripple effects with cursor bounce.
- For Motion Studio's Remotion builds, translate `ledger.json` seam checks to `tools/seam-strip.sh` 24 fps reviews.
