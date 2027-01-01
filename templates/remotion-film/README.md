# Remotion Film Starter (`templates/remotion-film/`)

Copy these starters into `films/<film-slug>/` after Gate 2 approval.

## Rules (from `system/MOTION_VIDEO_SYSTEM.md`)
1. Author at **1280×720, 30 fps** (remocn's native canvas); render 1080p with `--scale=1.5`, 4K with `--scale=3`.
2. Register compositions with **`lazyComponent`** (see `Root.example.tsx`) — prevents a single throwing third-party module from breaking the bundle.
3. Always pass **`--gl=angle`** when rendering (`@remocn/gsh` grounds render black without it).
4. **Check licenses** before rendering final exports: `python3 tools/check-licenses.py films/<slug>/cues.json`. Use CC0 SFX from `assets/audio/sfx/` or procedural SFX from `assets/audio/procedural/generate.mjs`.
5. Track every cut and hand-off vector in `ledger.json` and check every seam at 24 fps with `bash tools/seam-strip.sh out/film-vN.mp4 <start> <end>`.

## Files
- `Root.example.tsx` — `lazyComponent` registration pattern for 16:9, 1:1, and 9:16 compositions.
- `cues.example.json` — single source of truth frame-relative SFX & BGM cue table.
- `ledger.example.json` — exit/entry axis & direction seam contract across cuts.
