# Attributions & License Registry

Master provenance ledger for all external repositories, agent skills, tools, templates, shaders, and media integrated into Motion Studio. Governed by [`system/INTEGRATION_POLICY.md`](system/INTEGRATION_POLICY.md).

> **Before paid or commercial delivery:** run `python3 tools/check-licenses.py` against [`assets/catalog.json`](assets/catalog.json) to confirm zero quarantined/unverified assets are referenced.
> **Remotion License:** Remotion core and `remotion-dev/skills` are free for individuals, non-profits, evaluation, and teams of **≤3 people**. Organizations of **4+ people** (including combined headcount on shared client jobs) require a [Remotion Company License](https://www.remotion.dev/license).

---

## Core Bundled Studio Libraries

| Resource | Source / Snapshot | SPDX / License | Local Paths | Commercial-Safe | Notes |
|---|---|---|---|---|---|
| **remocn** (v3) | `https://remocn.dev` snapshot `2026-11-08` (825 components) | Upstream registry / live docs authoritative | `libs/remocn/`, `skills/{remocn,video,studio,add,changelog}/` | Check component deps | Default parts library (`REMOCN_FIRST.md`). Re-check live index via `bash tools/refresh-remocn-index.sh`. |
| **video-shotcraft** | Copy from `2026-11-04` | `Apache-2.0` (`libs/video-shotcraft/LICENSE`) | `libs/video-shotcraft/` (`157` shot cards, `248` demos, `149` SFX, `5` BGM) | **Partial** (`148` verified / **`6` quarantined**) | Audio URLs tracked in `libs/video-shotcraft/assets/audio/ATTRIBUTION.md`. **6 quarantined / unverified files** (`bgm-tech-house.mp3`, `sparkle.mp3`, `riser-cine.mp3`, `keyboard.mp3`, `whoosh-big.mp3`, `pop.mp3`) are flagged `commercial_safe: false` in `assets/catalog.json`. Shot cards note 48 entries were re-implemented from scratch for study (`references/shots/ATTRIBUTION.md`). |
| **15 Example Reference Films** | Internal taste study pack (`v01`–`v15`) | Third-party brand films — **study only** | `examples/` | **No** (never publish/reuse) | Taste, timing, and scene-grammar reference only (`system/SCENE_GRAMMAR.md`). |

---

## Integrated External Repositories (Wave 2 — `2026-12-31`)

| Repo | Commit SHA | License | Local Destinations | Commercial-Safe | Skipped / Overrides |
|---|---|---|---|---|---|
| [`Tejashmakwana/motionmaxxing`](https://github.com/Tejashmakwana/motionmaxxing) | `8c8ec0f2a6f6c9a0da15cd24f7b1298ab298368c` | `Apache-2.0` | `libs/external/motionmaxxing/` (`moments.jsonl` 716 rows, refs, `judgment-studies-{1,2}.jpg`, `motion.js`, `native-ui/`, `NOTE.md`), `tools/qa/{lint-slop.mjs,blind_review.py,look.py}`, `tools/ref/{_cdp.mjs,precedent.py,brand.mjs,fetch_logo.mjs}` | **Yes** | Skipped vendored `runtime/vendor/gsap.min.js` (GreenSock Standard License) and `docs/media/*` (third-party trademarks). |
| [`echris6/motion-video-kit`](https://github.com/echris6/motion-video-kit) | `e4b1c0004080fe6a0deb883631bad5eba1e5f339` | `MIT` (© 2026 echris6) | `libs/external/motion-video-kit/`, `tools/audio/{backtime-music.py,sfx-candidates.py,solve-sfx-gains.py,soften-sfx.sh,offline-mix.py}` | **Yes** | Pure MIT, zero bundled media. |
| [`per-simmons/launch-video-clone`](https://github.com/per-simmons/launch-video-clone) | `7e97ac6488eb61ca4d25affe7fc1da7cfb80b376` | `MIT` (© 2026 Pat Simmons) | `libs/external/launch-video-clone/`, `tools/qa/{spikecheck,uibbox,framediff,alive,inkspan}.py`, `tools/audio/{placemix,beatcheck}.py`, `tools/ref/{burst,compare,camtrack,gradfit,lightmap,log_lut,paper_cutout}.py`, `tools/ref/round_mb.sh` (bash port) | **Yes** | Skipped `liquid-glass-ui.md` and pinned `hyperframes@0.8.77` mandate. |
| [`AbubakrChan/product-launch-motion`](https://github.com/AbubakrChan/product-launch-motion) | `edbfb105382f21507bad895d8b5f6e0faa67487c` | `MIT` code/docs only (© 2026 Abubakr Chan) | `libs/external/product-launch-motion/`, `tools/audio/{level-sfx.mjs,verify-cue.sh,master.sh,word-timings.mjs}`, `templates/motion-tokens/curves.ts` (spring/odometer math), `skills/hyperframe-html/` | **Yes** (code/docs) | **Skipped all 5 media files** (Cheerful-owned, NOT MIT). Overrode click ripples, "never cut", and "skip approval". |
| [`heygen-com/hyperframes-launches`](https://github.com/heygen-com/hyperframes-launches) | `d7ac35069d74a3a437780579b3b7fe2f3eeace5f` | `Apache-2.0` source/docs only | `libs/external/hyperframes-launches/`, `tools/ref/gen_knots.py` (standalone DP knot reducer), `assets/shaders/liquid-refraction.js`, `skills/hyperframe-html/` | **Yes** (source/docs) | **Skipped all bundled media, fonts, logos, GLB, GSAP, and Git LFS stubs** (excluded by upstream `NOTICE`). |
| [`frankxai/awesome-motion-design-agent-skills`](https://github.com/frankxai/awesome-motion-design-agent-skills) | `6d32d3d3daff502debd74b9cf71b4643e7335bfe` | `CC0-1.0` | `libs/external/frankxai-motion/`, `tools/verify-skills.py` (adapted), `tools/qa/easing_check.py`, `skills/remotion-core/references/caption-delivery-check.md` | **Yes** | Skipped `assets/readme/hero.webp` (all rights reserved); stripped hardcoded brand enum in `media-job.schema.json`. |
| [`zhuyansen/awesome-claude-video-skills`](https://github.com/zhuyansen/awesome-claude-video-skills) | `324df07211507e9965212a6b2bb3ad79573df6d1` | `CC0-1.0` (list/metadata) | `libs/external/awesome-index.md` (distilled with `frankxai`) | **Yes** | Curated index & empirical stats only — no external repos auto-installed. |
| [`remotion-dev/skills`](https://github.com/remotion-dev/skills) | `82b4a2d87e24bab5384976b91a8aa2ed3da4162a` | **Remotion License** (NOT MIT) | `skills/remotion-core/` (**original studio summary**) | **≤3 people** (4+ needs Company License) | **Zero verbatim files copied**; informed original distillation of Remotion v4.0.553 APIs and caveats. |
| [`greensock/gsap-skills`](https://github.com/greensock/gsap-skills) | `aed9cfd3277740755f6bfc1155c7aa645403b760` | `MIT` (© 2026 GreenSock) | `skills/gsap-seek/` (opt-in deterministic seek reference) | **Yes** | Scoped opt-in only (never overrides `remocn-first`); stripped default self-promo; banned `random`/`shuffle`/ticker/`ScrollTrigger`. |
| [`LottieFiles/motion-design-skill`](https://github.com/LottieFiles/motion-design-skill) | `d77a9fc8cb371cab1ba5420df5bfd232cd14c9bb` | `MIT` (© 2025 LottieFiles) | `skills/lottie-motion/`, `templates/motion-tokens/curves.ts` (easing tables) | **Yes** | Overrode click ripples (Ring rule #18), 1/3 screen cap, mandatory ambient layer, `"random"` stagger, and Creator MCP upsell. |
| [`NiazMorshed2007/reanimate`](https://github.com/NiazMorshed2007/reanimate) | `3f7a55a2986a84ca2173e86ee9127eefe31d046d` | `MIT` (© 2026 Niaz Morshed) | `skills/ref-reverse-engineer/` (incl. `scripts/inpage/clock.js`, `gl-hooks.js`), `skills/hyperframe-html/` | **Yes** | **Skipped 37 MB of third-party site assets** (`site/public/`, `.github/assets/`). |
| [`soundza/soundkit`](https://github.com/soundza/soundkit) | `c9ec55f61fcbc784f1f0d1390c7a6f79b0e68cd4` | `CC0-1.0` audio / `MIT` code | `assets/audio/sfx/` (**272 verified SFX**, 7.2 MB across 11 categories, 0 dupes vs `video-shotcraft`) | **Yes** | External music beds were not downloaded. |
| [`MakersMCP/easysfxkit`](https://github.com/MakersMCP/easysfxkit) | `01dc31fd2811d50605ee86006cf13567fb5b5482` | `MIT` | `assets/audio/procedural/` (**11 procedural instruments**, 6 files) | **Yes** | Deterministic procedural audio generator. |

---

## Studio-Original Assets

| Path | License | Contents |
|---|---|---|
| `assets/cursors-icons/` | `MIT` / `CC0-1.0` (studio original) | 5 crisp SVG cursors (`arrow.svg`, `pointer.svg`, `hand.svg`, `text.svg`, `crosshair.svg`) built for Ring's bounce-click rule (zero ripple rings). |
| `templates/storyboard-and-brief/`, `templates/remotion-film/`, `templates/html-playwright/` | Studio original | Ready-to-copy starter briefs, grammar storyboards, `ledger.json`, Gate 5 critic templates (incl. Verification critic), and deterministic renderer harnesses. |
| `system/INTEGRATION_POLICY.md`, `system/DETERMINISM.md` | Studio original | Authoritative integration governance and cross-renderer frame determinism contract. |
| `assets/catalog.json` | Studio manifest | Machine-readable license & MD5 ledger: **437 verified entries**, **6 quarantined entries** (checked by `tools/check-licenses.py`). |

---

## Pre-Install Security & Updates

- Scan any newly considered third-party `SKILL.md` repository with [`NVIDIA/SkillSpector`](https://github.com/NVIDIA/SkillSpector) (`Apache-2.0`) before integrating.
- Pin imported skill checksums following `libs/external/frankxai-motion/skills-lock.example.json`.
- Always mirror `skills/` → `.claude/skills/` via `bash tools/sync-skills.sh` and validate with `python3 tools/verify-skills.py --check-parity`.
