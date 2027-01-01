# Motion Studio `tools/` Index

All CLI scripts are self-contained, provenance-tagged, and tested for syntax validity.
Run Python scripts with `python3` (not `python3 -I`, which hides `--user` pip installs).

> **Note:** Check environment readiness anytime with `bash tools/doctor.sh`.

---

## Core Studio Tools (`tools/`)

| Script | License | Deps | Purpose & Example |
|---|---|---|---|
| `doctor.sh` | Studio | bash | Checks Node 18+, ffmpeg/ffprobe + `drawtext`/`libfreetype`, Python audio libs, optional CV/Playwright/Bun, 15 examples, `.claude/skills/` parity, `assets/catalog.json`, network. `bash tools/doctor.sh` |
| `sync-skills.sh` | Studio | bash (`rsync` opt.) | Mirrors canonical `skills/` → `.claude/skills/`. `bash tools/sync-skills.sh [--check]` |
| `verify-skills.py` | CC0-1.0 (adapted) | Python stdlib | Validates `SKILL.md` YAML frontmatter, broken relative links, symlinks, and optional mirror parity. `python3 tools/verify-skills.py --check-parity` |
| `refresh-remocn-index.sh` | Studio | bash, curl | Fetches live `remocn.dev/llms-components.txt` to temp and diffs against local snapshot (`--apply` to update). |
| `check-licenses.py` | Studio | Python stdlib | Audits `assets/catalog.json` or blocks quarantined/unverified assets in `films/<slug>/`. `python3 tools/check-licenses.py films/<slug>` |
| `make-sheets.sh` | Studio | bash, ffmpeg | Generates `m12_NNN.jpg` (12 fps, 1 s/sheet), `ov2_NNN.jpg`, `ov1_NN.jpg`, and deduped `hard-cuts.txt`. `bash tools/make-sheets.sh film.mp4 out/` |
| `compare-to-examples.sh` | Studio | bash, ffmpeg | Aspect-safe 1 fps wall comparison above `examples/*/ov1_01.jpg`. `bash tools/compare-to-examples.sh film.mp4 out/ [v09-relay-ai ...]` |
| `seam-strip.sh` | Studio | bash, ffprobe, ffmpeg | 24 fps frame strip for seam review (auto-detects source fps). `bash tools/seam-strip.sh film.mp4 3.2 4.0` |
| `analyse-audio.py` | Studio | numpy, librosa, soundfile, ffmpeg | Loudness (`LUFS`, `LRA`, `truepeak` floats), beat-grid fit, onsets, energy profile, cut sync. `python3 tools/analyse-audio.py --out audio.json film.mp4` |
| `check-mix.py` | Studio | numpy, librosa, soundfile, ffmpeg | Mix check with exact **circular median** beat phase, cut dedupe, zero-onset guard, warnings. `python3 tools/check-mix.py film.mp4 [cuts.txt]` |
| `cadence.py` | Studio | numpy, ffprobe, ffmpeg | Share of seconds with visible motion change (auto-detects fps & aspect, guards `<1s` clips). `python3 tools/cadence.py film.mp4 [--json]` |

---

## Visual & Craft QA (`tools/qa/`)

| Script | Source / License | Deps | Purpose & Example |
|---|---|---|---|
| `spikecheck.py` | `launch-video-clone` (MIT) | ffmpeg, numpy | Exit 1 on 1-frame pops, black frames, or A/V duration mismatch. `python3 tools/qa/spikecheck.py film.mp4 --cuts 120,431` |
| `uibbox.py` | `launch-video-clone` (MIT) | numpy, pillow | Proves coded UI overlays don't jump/jitter frame-to-frame (RGBA PNG dir). `python3 tools/qa/uibbox.py frames/ --max 4` |
| `framediff.py` | `launch-video-clone` (MIT) | ffmpeg, numpy | Per-frame visual diff & motion energy ratio between ref and render. `python3 tools/qa/framediff.py ref.mp4 out.mp4` |
| `alive.py` | `launch-video-clone` (MIT) | ffmpeg, numpy, pillow, cv2 | Finds/measures parts of a still plate that move on their own (`map`/`stat`). `python3 tools/qa/alive.py stat ref.mp4 0 60 100,100,300,200` |
| `inkspan.py` | `launch-video-clone` (MIT) | numpy, pillow | Measures exact text/ink bounding ratios between ref and render frames. `python3 tools/qa/inkspan.py ref.png out.png title:100,100,900,300` |
| `lint-slop.mjs` | `motionmaxxing` (Apache-2.0) | Node, Chrome (`../ref/_cdp.mjs`) | Automated Gate G5 DOM anti-slop linter (chrome, deck layout, progress bars, vibe-coded cards). `node tools/qa/lint-slop.mjs index.html` |
| `blind_review.py` | `motionmaxxing` (Apache-2.0) | Python stdlib, ffmpeg | Builds self-contained side-by-side blind A/B HTML review with obfuscated key. `python3 tools/qa/blind_review.py --help` |
| `look.py` | `motionmaxxing` (Apache-2.0) | Python, Playwright, PIL/numpy | Automated visual capture & inspection helper. `python3 tools/qa/look.py --help` |
| `easing_check.py` | `frankxai/awesome-motion-design-agent-skills` (CC0-1.0) | ffprobe, ffmpeg, pillow | Verifies rendered distance marker pixels match expected easing curve (easing-study harness). `python3 tools/qa/easing_check.py film.mp4` |

---

## Audio Mastering & Sync (`tools/audio/`)

| Script | Source / License | Deps | Purpose & Example |
|---|---|---|---|
| `backtime-music.py` | `motion-video-kit` (MIT) | ffmpeg, numpy, scipy | Back-times a continuous music track so its ending lands on the end card (≤1.7% varispeed). |
| `sfx-candidates.py` | `motion-video-kit` (MIT) | ffmpeg, numpy | Screens candidate SFX clips for rumble, hiss, duration, and peak level. |
| `solve-sfx-gains.py` | `motion-video-kit` (MIT) | numpy, scipy | Solves per-event dB lifts while capping harsh `2–8 kHz` peaks. |
| `soften-sfx.sh` | `motion-video-kit` (MIT) | bash, ffmpeg | Low-pass / softens harsh transients on SFX assets. |
| `offline-mix.py` | `motion-video-kit` (MIT) | ffmpeg, numpy, scipy | Mixes silent render + music + per-event SFX levelled in each effect's own band with 150 ms body RMS report. |
| `level-sfx.mjs` | `product-launch-motion` (MIT) | Node, ffmpeg | Fixes quiet-source SFX (`-38 dB` buried in bed) before mixing. |
| `verify-cue.sh` | `product-launch-motion` (MIT) | bash, ffmpeg | Proves a specific SFX cue is actually audible in the delivered MP4 (100 ms envelope). `bash tools/audio/verify-cue.sh out.mp4 4.2 0.6` |
| `master.sh` | `product-launch-motion` (MIT) | bash, ffmpeg | Two-pass `loudnorm` + true-peak `alimiter` + verification encode. `bash tools/audio/master.sh raw.mp4 final.mp4 -14` |
| `word-timings.mjs` | `product-launch-motion` (MIT) | Node | Turns word-level transcript JSON into cue tables. |
| `placemix.py` | `launch-video-clone` (MIT) | ffmpeg | Frame-indexed `EVENTS.json` → hang-proof exact-`-t` WAV mix + loudnorm mux. `python3 tools/audio/placemix.py events.json --frames 900 --fps 30 --out final.mp4` |
| `beatcheck.py` | `launch-video-clone` (MIT) | Whisper (mlx/openai) | Verifies spoken words land within `±tol` frames of picture beats on the final mix. |

---

## Reference Reverse-Engineering & Brand Intake (`tools/ref/`)

| Script | Source / License | Deps | Purpose & Example |
|---|---|---|---|
| `_cdp.mjs` | `motionmaxxing` (Apache-2.0) | Node, Chrome | Shared zero-dep Chrome DevTools Protocol helper used by `brand.mjs`, `fetch_logo.mjs`, and `../qa/lint-slop.mjs`. |
| `precedent.py` | `motionmaxxing` (Apache-2.0) | Python stdlib | Queries the 716-row precedent DB (defaults to `libs/external/motionmaxxing/library/moments.jsonl`). `python3 tools/ref/precedent.py query --beat hook` |
| `brand.mjs` | `motionmaxxing` (Apache-2.0) | Node, Chrome | Captures website palette, fonts, logos, screenshots, and `board.png` for Gate 0. `node tools/ref/brand.mjs https://example.com brand/` |
| `fetch_logo.mjs` | `motionmaxxing` (Apache-2.0) | Node | Fetches official brand SVGs (SVGL / Simple Icons / brand site). `node tools/ref/fetch_logo.mjs --help` |
| `burst.py` | `launch-video-clone` (MIT) | ffmpeg, numpy, pillow | Decodes every frame of a reference video → contact sheets, shots, motion events, easing hints, palette, beats, `ANALYSIS.md`. |
| `compare.py` | `launch-video-clone` (MIT) | ffmpeg, numpy, pillow | Grades render vs reference after `burst.py` → `pairs_NN.png`, `energy.png`, `COMPARE.md`. |
| `camtrack.py` | `launch-video-clone` (MIT) | opencv-python, numpy | Continuous chained ECC affine camera tracker (`s, tx, ty` per frame). |
| `gradfit.py` | `launch-video-clone` (MIT) | opencv-python, numpy | Fits soft blurred/aurora gradient backgrounds as K Gaussian RBFs. |
| `lightmap.py` | `launch-video-clone` (MIT) | opencv-python, numpy | Splits a lit plate's light pattern (dapples/shadows) from its texture for relighting shaders. |
| `log_lut.py` | `launch-video-clone` (MIT) | numpy | Generates Apple Log → filmic Rec.709 `.cube` LUT for matching live footage and coded scenes. |
| `paper_cutout.py` | `launch-video-clone` (MIT) | opencv-python, numpy, pillow | Turns a photo + subject mask into a realistic rough-cut paper cutout RGBA PNG. |
| `round_mb.sh` | `launch-video-clone` (MIT, bash port) | bash, ffmpeg, HyperFrames | Renders N-subframe 360° shutter motion blur (`tmix`), then runs `burst.py` + `compare.py`. |
| `gen_knots.py` | `hyperframes-launches` (Apache-2.0, extracted) | Python stdlib | Douglas-Peucker knot reducer for measured frame curves. `python3 tools/ref/gen_knots.py curve.json --cols 1,2 --tols 0.5,0.5` |

---

## Optional Dependencies
- Core audio scripts: `numpy`, `librosa`, `soundfile` (`pip install -r tools/requirements.txt`).
- Optional CV/plotting: `scipy`, `matplotlib`, `pillow`, `opencv-python`.
- Optional browser/DOM tools: Google Chrome / Chromium (for `_cdp.mjs` scripts), `playwright` (for `look.py` and HTML capture), `bun` (for `skills/ref-reverse-engineer` `.ts` helpers).
- Optional speech check: `mlx-whisper` or `openai-whisper` (for `tools/audio/beatcheck.py`).
