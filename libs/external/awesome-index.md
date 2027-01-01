# External Motion & Video Ecosystem Index

Curated follow-up reference compiled from two CC0-1.0 awesome lists audited on `2026-12-31`:
- `frankxai/awesome-motion-design-agent-skills` (`6d32d3d3daff502debd74b9cf71b4643e7335bfe`, 385★, CC0-1.0 — 80 catalog rows / 86 unique GitHub links)
- `zhuyansen/awesome-claude-video-skills` (`324df07211507e9965212a6b2bb3ad79573df6d1`, 4,549★, CC0-1.0 list — **794** unique repos in `data/skills.json`)

> **Before installing ANY external skill repo:** verify SPDX license (`MIT`/`Apache-2.0`/`CC0-1.0`), check security with [`NVIDIA/SkillSpector`](https://github.com/NVIDIA/SkillSpector) (Apache-2.0), pin its SHA-256 hash (`skills-lock` pattern), and never bypass `memory/taste.md` or `examples/`.

---

## Empirical Ecosystem Stats (`zhuyansen/data/skills.json`, 794 repos, `2026-12-30`)
- **Kinds:** `promo` (149), `general` (144), `explainer` (134), `shorts` (117), `editing` (84), `story` (68), `motion` (50), `music` (27), `avatar` (11), `craft` (10).
- **Security grades:** `766 safe`, **`28 caution`**.
- **Licenses:** `MIT` (542), `NOASSERTION` (112), `None` (70), `Apache-2.0` (46), `AGPL-3.0` (17), `GPL-3.0` (3), `MIT-0` (2), `ISC` (1), `CC-BY-4.0` (1).
- **Languages:** Python (300), JS (214), TS (161), HTML (60), Shell (12), Rust (6), Swift (3), GLSL (2), Go (2), C++ (1).
- **Blind E2E Benchmark Insights (`2026-10-11`, 16 skills on same 15s 1080p30 brief, no API keys, Opus 5.5):**
  - Only **9 of 16** produced sound without API keys — making licensed local SFX/BGM & audio-mastering scripts a massive quality differentiator.
  - Fastest passing skill: `vincentsch/explainroo` (2.0 min, 4/4 checks, 5/5 copy, sound, distinct look). Slowest: `heygen-com/hyperframes` (23.5 min, no sound) and `echris6/motion-video-kit` (21.8 min, no sound).
  - **No-skill look trap:** `wshuyi/remotion-video-skill`, `digitalsamba/agent-video-toolkit`, `diffusionstudio/lottie`, `hypit-ai/hypit`, and `charlie947/motion-graphics-skills` fell back to generic deep-teal-waves / centered-white-type on an open brief — proving why Motion Studio anchors every film to `examples/` + `memory/taste.md`.
- **Overlap:** Only **8** repos appear in both awesome lists, making the two catalogs strongly complementary.

---

## Top-15 Verified Follow-Up Repositories (All MIT / Apache-2.0)

| # | Repository | Category | License | Stars / Push / Size | Status / Why Notable |
|---:|---|---|---|---|---|
| 1 | [`soundza/soundkit`](https://github.com/soundza/soundkit) | SFX Assets (CC0) | MIT (code) / CC0 (audio) | 33★ · `2026-11-26` · 13.6 MB | **ADOPTED (check `assets/catalog.json`):** 250 CC0 video/UI SFX expanding `video-shotcraft`'s 149 SFX cleanly. |
| 2 | [`MakersMCP/easysfxkit`](https://github.com/MakersMCP/easysfxkit) | Procedural SFX | MIT | 0★ · `2026-12-31` · 1.0 MB | Code-synthesized UI/click/key/micro SFX placed on exact event timestamps. *(Low stars — audit before adopting.)* |
| 3 | [`MakersMCP/musicfit`](https://github.com/MakersMCP/musicfit) | Audio / Music Sync | MIT | 1★ · `2026-12-31` · 3.6 MB | Cuts/loops a music bed **on its bar lines** to match exact film length. *(Low stars — audit first.)* |
| 4 | [`krisyangdev/motionboard`](https://github.com/krisyangdev/motionboard) | Shot Recipes | MIT | 97★ · `2026-12-31` · 92.1 MB | 100+ launch-film shot recipes in code (listed in **both** awesome lists). Cross-check vs `SCENE_GRAMMAR.md`. |
| 5 | [`gnawbit/tabretake`](https://github.com/gnawbit/tabretake) | Browser Capture | MIT | 195★ · `2026-12-30` · 49.4 MB | Records real web app flows w/ Playwright and replays deterministically after UI changes; exports GIF/9:16. |
| 6 | [`aaitor/skill-video-studio`](https://github.com/aaitor/skill-video-studio) | Capture + Master | MIT | 423★ · `2026-11-27` · 15.6 MB | Compact real-browser-capture → branded composition → local mastering pipeline. |
| 7 | [`vincentsch/explainroo`](https://github.com/vincentsch/explainroo) | Local TTS / Pipeline | MIT | 1,775★ · `2026-11-30` · 10.1 MB | #1 fastest in E2E benchmark (2.0 min, 4/4, sound + distinct look) w/ local Kokoro TTS. |
| 8 | [`nolangz/pixel2motion`](https://github.com/nolangz/pixel2motion) | Logo → SVG Motion | MIT | 2,848★ · `2026-12-24` · 7.7 MB | Turns static raster logos into smooth animated SVG reveals + HTML/GIF/video. |
| 9 | [`XueHua-s/svg2lottie`](https://github.com/XueHua-s/svg2lottie) | SVG → Lottie | MIT | 73★ · `2026-12-28` · 3.0 MB | Rust + WASM compiler turning SVG animations into lightweight Lottie assets w/ `SKILL.md`. |
| 10 | [`JDhruv14/line-art-animation`](https://github.com/JDhruv14/line-art-animation) | Vector / SVG Library | MIT | 1,852★ · `2026-11-28` · 7.3 MB | TypeScript library + skill for animated ink/line-art SVG components. |
| 11 | [`QuantumKuba/liquid-metal-kit`](https://github.com/QuantumKuba/liquid-metal-kit) | Shaders / WebGL2 | Apache-2.0 / MIT | 1★ · `2026-12-29` · 11.4 MB | 27 React WebGL2 liquid-metal components, transitions, and logo shaders. *(Low stars — audit first.)* |
| 12 | [`IskakovDamir/apple-motion`](https://github.com/IskakovDamir/apple-motion) | Kinetic Typography | MIT | 29★ · `2026-09-29` · 19.6 MB | Frame-accurate measured Apple-style kinetic typography recaps in **Remotion**. |
| 13 | [`staryone/motlab`](https://github.com/staryone/motlab) | WebCodecs Renderer | Apache-2.0 | 840★ · `2026-12-31` · 4.9 MB | Headless-Chrome WebCodecs video-as-code renderer + review viewer. |
| 14 | [`edenfunf/reelmimic`](https://github.com/edenfunf/reelmimic) | Reference Cloning | MIT | 2,133★ · `2026-12-30` · 43.9 MB | Reference-video → 2D animation style cloning workflow. |
| 15 | [`iart-ai/motion-skills`](https://github.com/iart-ai/motion-skills) | Modular Skills Pack | MIT | 3,978★ · `2026-12-09` · 10.7 MB | 19 packs / 56 craft skills (kinetic type, charts, transitions); passed E2E w/ sound & distinct look. Scan w/ SkillSpector before cherry-picking. |

*Bonus security gate:* [`NVIDIA/SkillSpector`](https://github.com/NVIDIA/SkillSpector) (Apache-2.0, 28.2k★) — scan third-party skill packs for prompt injection or unsafe tool calls before importing.

---

## DO NOT ADOPT List

### Security-flagged (`caution` in `zhuyansen/data/skills.json` — 28 repos)
- `OpenMontageInc/OpenMontage` (92k★, AGPL-3.0, `caution`)
- `howseen-ai/claude-motion-design` (990★, `caution`)
- `wshuyi/remotion-video-skill` (503★, no license, `caution`, benchmark fell back to generic look, no sound)
- Plus 25 smaller `caution` entries (`soyenriquerocha/video-editor-architect`, `openclips/skills`, `Phantom-Con-Artist/jatraa`, `51bodila/chatgpt-launch-video`, `huaxialucaicaizi/opus5.5-video-skills-`, etc.).

### Copyleft (AGPL-3.0 / GPL-3.0 — 20 repos)
- `0xsline/OpenChatCut`, `pireel/pireel`, `HaD0Yun/CozyClay`, `op7418/guizang-product-video-skill`, `GTKottman/mortiflix-oss`, `geekjourneyx/hyperframes-motion-director` (plus `OpenMontage`).

### Unclear / Non-Permissive Licenses (`NOASSERTION` / `other` / `None` / Source-Available — 182+ repos)
- `lemomo-ai/lemo-opuscar` (34.8k★, `other`, 217 MB), `hypit-ai/hypit` (33.9k★, `NOASSERTION`), `PopostAI/popost` (13.5k★, `NOASSERTION`), `feitangyuan/onetake` (5.5k★, `other`, 223 MB — concepts only), `vibe-motion/skills` (3.2k★, `None`), `voyager-so/vork` (2.9k★, `NOASSERTION`), `JohnHeibel/PDoomVideo` (3.1k★, `None`), `jangtrinh/design-os-svg-animation` (**PolyForm Shield 1.0.0**), `frankxai/assets/readme/hero.webp` (all rights reserved).

### Bloated Repos (>400 MB — do NOT clone into Motion Studio)
- `VideoAEO/awesome-videos-md` (**2.12 GB**), `vawe-hq/vawe` (**1.28 GB**, stale link `Vandit1604/vawe` in `frankxai`), `nexu-io/openmotion` (**1.01 GB**), `0xS4N4TG/kinetograph` (**402 MB**).

### Forks, Name Collisions & Slop Traps
- `binkljinokef/hyperframes` (864★, `NOASSERTION`) — duplicate mirror of `heygen-com/hyperframes` (Apache-2.0).
- Name collisions with existing `video-shotcraft`: `JohnChow90/video-shotcraft`, `syklayou-glitch/video-shotcraft`, `Ding200602/video-shotcraft`.
- Low-bar `"Claude Opus 5.5"` keyword-stuffed spam (189 repos <10★, 6 empty descriptions) and off-brand mass-produced styles (Minecraft/Roblox/LEGO/stickman/faceless slop reels).
