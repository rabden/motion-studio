# video-shotcraft (installed skill, copied here so every thread can read it)

Status: **available**. It is an organisation skill (`video-shotcraft:video-shotcraft`, Skill tool) and a copy of its reusable parts is in this folder (about 43 MB). Source skill text: `SKILL.md` (written in Chinese; the mode logic and "core principles" are what matter).

What is in it
- `assets/audio/sfx/<category>/*.mp3`: **149 sound effects** in 16 categories: camera, counter, crowd, data, film, fluid, glass, impact, light (sparkle), mech, paper, riser, scifi, text, transition, ui. Free commercial licence (Mixkit-style, see `assets/audio/ATTRIBUTION.md`; some metadata was lost, so re-check licence before paid client work). Audition notes: `assets/audio/AUDITION-2026-07-27.md`.
- `assets/audio/bgm/`: 5 beat-driven tracks: `bgm-tech-house.mp3`, `cat-walk.mp3`, `g-eazy-nba-type.mp3`, `house-vibez.mp3`, `tonight-hiphop.mp3` (hip-hop and house; check licence and fit; tech-house was the template's pick).
- `references/sound-design.md` (SFX vocabulary, mapping events to files, pinning cues to frames, gains), `references/music-beat-sync.md` (BPM grid fit, kick/snare/hihat, beat-based timeline `beatF(n)`), `references/aesthetic-rules.md` (R and S rules), `references/final-review.md` (independent review).
- `references/shots/` (157 shot recipe cards in categories camera, data, effects, interaction, opening, outro, rhythm, transition, typography, ui-entrance) with `demos/` TSX source for each. Per the skill: read the card AND the exact demo TSX before using a shot; the demo holds the tuned parameters.
- `assets/lib/`: PageCam, ClipCard, DigitRoll, FlashCut, Caption, FlatPanel, VerticalTicker, helpers (copy into the project).
- `references/sequences/promo-energy-arc.md`: whole-film skeleton.

Rules to take from it
- Sound vocabulary for product films is whoosh / impact / riser / sparkle / transition. Avoid game-like synth blips; real click or switch foley is fine when the picture shows a click. Audition `ui/` files one by one.
- Pin SFX in one declarative table `{from, src, volume}[]` (global frames), each with a comment naming the picture event; BGM about 0.34 volume with fade in/out; sound is added after the picture is locked.
- With BGM, deliver two renders from one timeline: with BGM, and without (`bgm` prop false, SFX kept).
- Strong-beat music: fit the real BPM and phase first, write the timeline in beats, pin sparse hits to real transients, then check cut error from the rendered audio (3 frames or less). Camera-layer beat slams: 3 per film at most.
- Deterministic: no `Date.now()` or `Math.random()`; seeded random.
- Independent final review by a fresh context against the brief and aesthetic rules.

Interplay with remocn: remocn supplies components, shaders and transitions; video-shotcraft supplies shot recipes (camera grammar), SFX/BGM and review rules. Where a shotcraft card and a remocn component do the same job, **prefer the remocn component** (Ring's rule) and use the card for camera or choreography ideas.
Modes: the skill's own template / free / co-creation question applies only if a thread uses the skill's own pipeline. In this project the pipeline is `MOTION_VIDEO_SYSTEM.md`; do not ask Ring to choose a mode.
Remotion needs: three, @react-three/fiber, @remotion/three for FlatPanel and camera helpers; @remotion/motion-blur for some demos. Remotion licence note stays in the system doc.
