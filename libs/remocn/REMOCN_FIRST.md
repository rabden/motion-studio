# remocn first (v3, 2026-11-08)

Ring's rule: **build new motion videos from remocn components, shaders, transitions and docs examples wherever they fit.** Build a custom component only when nothing fits, and list it under "Build new" in the storyboard.

remocn is a **parts library**, the examples are the **law**. Every beat still comes from `system/SCENE_GRAMMAR.md` and names the example moment it borrows from. You pick the remocn piece *after* you pick the scene type, never the other way round. A film made of 15 random remocn components in a row is a showreel, not a film.

## What v3 is
- **825 components** (v2 had about 240). Sections and counts: Typography 256, Numbers 124, Product Scenes 66, Transitions 59, Shaders 59, Logo Stings 45, Ui 42, Ui Blocks 33, Captions 31, Motion Graphics 21, Social 18, Graphic Looks 13, Effects 11, Media 10, Filters 10, Camera 9, Ai 6, Templates 5, Layout 4, Compositions 3.
- The big new sections are the ones our grammar needed: **Product Scenes** (66 whole product moments: `macro-click`, `prompt-to-app`, `notification-avalanche`, `bento-build`, `pricing-reveal`, `pr-merge` ...), **Numbers** (124 stat and chart scenes: `cut-stat`, `figure-reels`, `growth-line`, `live-ticker` ...), **Media** (`up-close`, `looks-like-this`, `device-morph`, `shards-to-grid`, `screenshot-tour`), **Captions** (31 `caption-*` styles), **Filters** (10 whole-frame looks), many more **Transitions** and **Logo Stings**.
- Live index (re-fetch at the start of every film): `https://remocn.dev/llms-components.txt`. Docs page per component: `https://remocn.dev/docs/<section>/<name>.md`. Frozen copy: `llms-components.snapshot-2026-11-08.txt`.
- Skill: `skills/remocn/SKILL.md` (updated by Ring 2026-11-08) has the section map "Where things live" and a beat-to-section table; `skills/remocn/references/anatomy.md` points beats to sections.

## Start here: `GRAMMAR_TO_REMOCN.md`
For every scene type A1-G1 it lists 4-8 v3 components with section, natural length, vibe and the index's `Use for` line, plus a docs link. Your storyboard row says: scene type -> example moment -> remocn component (or "Build new").

## Procedure (every film)
1. Pick the scene type per beat from `system/SCENE_GRAMMAR.md` (rules 1-12 still apply).
2. Open that type in `GRAMMAR_TO_REMOCN.md`, shortlist 2-3, then fetch each docs `.md` page. Read props **and** the example code; copy the example, change content and timing. Never use a component whose page you did not read.
3. If a type has no good fit there, search the live index by section (`grep -i "<word>" llms-components.txt`). Product Scenes and Numbers are the most likely places.
4. If the rendered atlas exists (`atlas/`, see below), watch the clip before choosing. Names lie; motion does not.
5. Install: `skills/video/scripts/setup.mjs`, then `npx shadcn add @remocn/<name> ...`.

## v3 conventions (new, read before building)
- **Copy and images are props.** Every component ships with demo copy and demo images. Many default image paths (e.g. `/templates/launch-anything/horizon.jpg`) exist only in the remocn repo and 404 in your project: **always pass your own `src` / `images` via `staticFile()`** and your own text. Some pieces hard-code the remocn logo: replace it or don't use that piece for a lockup.
- **`theme`: `"dark" | "light"`** on most components. Use it to change the stage between beats (grammar rule 8).
- **`ground` / `groundParams`** (from `@remocn/gsh`, a WebGL gradient ground) on many Social, Media and Typography pieces. It needs `--gl=angle` at render or it renders black.
- **Transitions** come in two kinds: factories for `TransitionSeries` (presentation + timing) and self-contained scenes that take an `outgoing`/`incoming` pair. Read the page to see which. In our install, 7 transitions (dither-dissolve, light-leak, pixel-sort, push-through, ripple-zoom, whip-pan, zoom-blur) had no component export usable as a scene; use them as presentations or pick a sibling.
- Canvas is still **1280x720, 30 fps**; scale up at render.
- One vibe per film (`tech`, `premium`, `data`, `clean`, `playful`, `social`, `paper`); `paper` only mixes with `paper`.

## Rendering (verified 2026-11-08)
- Always pass `--gl=angle`. If Remotion's own headless shell fails on Google Fonts with `ERR_CERT_AUTHORITY_INVALID` (common behind a proxy), pass `--browser-executable=<full Chrome or Chromium>`, whose trust store has the proxy CA. Never turn off TLS checks.
- **One broken module breaks the whole bundle.** Several v3 components (color-bars, strobe-words, layered-cutout and others sharing the remocn "R" logo path) build a path string that `@remotion/paths` rejects ("Malformed path data: C was expected to have a multiple of 6 numbers"). If one of them is imported normally, every composition in the project fails. Fix: register compositions with `lazyComponent={() => import(...)}` so each module loads only when its composition renders, and don't use the remocn logo path in your own films anyway.
- Smoke-tested and example-grade: `macro-click`, `hook-punch`, `font-cycle`, `achievement-pop`.

## Visual atlas
`atlas/` (when present) holds short half-scale renders of the grammar-mapped components with default props, plus contact sheets per scene type. Use it to see motion before reading docs.

## Where remocn does not reach
Photoreal footage, characters and organic motion need footage or generated video. Bespoke product UI may still need a small new component (list it under "Build new"). The old v2 version of this page is in `old-v2-snapshot/`.
