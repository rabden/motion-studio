# Motion Video System (fixed workflow, v3, 2026-11-08)

Every new motion video starts in a **new session** with its own folder `films/<film-slug>/` and follows this document. If a required file, tool or asset is missing, say what is missing and stop for that item; never invent product screens, props, durations or claims.

All paths are relative to the project root (the folder with `AGENTS.md`). Run shell tools as `bash tools/<script>.sh` and Python tools as `python3 tools/<script>.py` (or inside a venv; avoid `python3 -I` when packages are installed with `--user`, as `-I` hides user site-packages). "Ring" in this file is the project owner: the person you make the film for.

## Source order (when sources disagree, the higher one wins)
1. **The 15 example videos** in `examples/videos/`, digested in `system/SCENE_GRAMMAR.md`, `examples/SCENE_GRAMMAR_BOARD.jpg`, `examples/BREAKDOWNS.md` and the per-video sheets and audio. They define taste, structure, layout, pacing and motion. **The examples are the law.**
2. **remocn** (`skills/remocn`, `skills/video`, `skills/add`, `skills/changelog`, `skills/studio`, live docs at remocn.dev) for components, shaders, transitions and docs examples: build with these first (`libs/remocn/REMOCN_FIRST.md`).
3. **The two research papers** in `research/` for process only: brief, frame-numbered timeline, stills review, scoped edits, review gates.
4. **video-shotcraft** (`libs/video-shotcraft/`) for sound effects, music, beat sync and shot recipes for camera ideas.

An earlier AI-written `MOTION-VIDEO-PLAYBOOK.md` was **retired** and is not included. Its fixed structure (caption column left, app window right, six numbered 4 s features, eyebrow pills, progress bars, 1.5x zoom cap, calm single-glow stage) produced generic, repetitive films that look nothing like the examples. Do not read it, quote it or follow it.

---

## 0. The rules

1. **Borrow from the examples, beat by beat.** Every beat in the storyboard names the example moment it comes from (video, seconds, sheet). No beat without a source.
2. **One focal object at a time, centred or filling the frame.** No fixed split layout: a text column beside a product window may appear once, for 4 s at most.
3. **Change the scene type every beat** (types A1-G1 in `SCENE_GRAMMAR.md`). Never the same type twice in a row; at least 8 types and 3 groups in a 30 s film.
4. **Alternate scale**: a word that fills the frame, then tiny type in empty space, then one card. Size contrast is the rhythm.
5. **The product appears as fragments**: one input, one button, one card, one notification, a macro crop. The whole app window at most twice, large, with the camera moving into it.
6. **The camera goes close**: macro 2-6x into the element that matters, fast pull-back to reveal (v09, v02).
7. **Type is its own scene**, usually 1-6 words, alternating with product scenes instead of sitting beside them.
8. **The stage changes** at least 3 times (white, cream, black, full colour field, shader gradient, photo); one accent colour for content.
9. **Seams connect objects**: the outgoing object launches, becomes or reveals the next one; colour flips and pixel dissolves mark chapters.
10. **A new composition every 1-3 s**; a product action (type, click, result) may run 2-4 s while the camera keeps moving.
11. **Cursor clicks cause the change**: big cursor, eased arc, button press, next scene starts from the click.
12. **Sound is picture-driven**: one SFX per visible event on its frame, music with a drop on the first product moment, cuts on audio onsets.
13. **Real content and real assets only**; calm lockup with one CTA held 3-8 s at the end.
14. **Deterministic frames**: every value is a function of the frame number; no `Math.random()`, no CSS transitions on their own clock.

**Ring's taste (learned on the markview film, each one cost a rebuild):**
15. **Cool and tempting beats UI-exact.** The film does not have to replicate the app; it has to make people want to try it. Build interactive scenes (tables, editors, toggles) as **coded mockups**, never by animating screenshots, so you control every element.
16. **Never caption what the viewer just watched.** If the picture showed the crop, no line says "markview crops too". Replace explainer captions with a visual payoff.
17. **No tutorial scenes**: no guide lines, step chips, "same page, nothing moves" proofs, or slow step-by-step UI. If a beat explains, swap it for an example-style move (the markview Ctrl+E demo became a v15 font swap).
18. **Clicks are a cursor bounce** (press in, spring back). No ripples or rings on click.
19. **Clean close**: wordmark centred, one line under it. No command line, no platform footer, no icon tile beside the name, unless Ring asks.
20. **Scenes that show a setting change have no text**: the product changing is the message (accent scene = zoomed page + accent blobs only).

---

## 1. Read first (every new session, in this order)

| # | File | Read for |
|---|---|---|
| 1 | `system/MOTION_VIDEO_SYSTEM.md` (this file) | The workflow |
| 2 | `system/SCENE_GRAMMAR.md` + `examples/SCENE_GRAMMAR_BOARD.jpg` | The scene types, composition rules, failure test. **Most important file** |
| 3 | `examples/BREAKDOWNS.md` | Every example beat by beat, cross-video patterns, cadence table |
| 4 | Sheets of at least 4 examples (Section 2) | Taste and motion, seen not described |
| 5 | `system/AUDIO.md` + 2-3 example mp3s | Sound |
| 6 | `libs/remocn/REMOCN_FIRST.md` (v3), `libs/remocn/GRAMMAR_TO_REMOCN.md` (scene type -> v3 components), the `atlas/` clips for your shortlist, then `skills/remocn/SKILL.md` (section map), `skills/remocn/references/anatomy.md` | remocn v3: 825 components, conventions, render flags, good vs slop |
| 7 | `skills/video/SKILL.md`, `skills/video/references/storyboard.md` | Order of work, storyboard table |
| 8 | `research/Motion Engineering: Build a Video Studio Around Opus 5.5.md` | Brief template, reference analysis, beats with entry and exit states, review gates |
| 9 | `research/How to Sell Launch Videos With Opus 5.5: The Full Playbook F.md` | Frame-numbered timeline, BRIEF.md, three stills, scoped edits |
| 10 | `libs/video-shotcraft/FOR_THREADS.md` | SFX and music library, beat sync, shot recipes |
| 11 | `skills/add`, `skills/changelog`, `skills/studio` | Only when the job needs them |
| 12 | `system/INTEGRATION_POLICY.md`, `system/DETERMINISM.md` | Only when integrating external code/assets or using GSAP/Lottie/WebGL/HTML seek |
| 13 | `skills/remotion-core`, `skills/gsap-seek`, `skills/lottie-motion`, `skills/ref-reverse-engineer`, `skills/hyperframe-html` | Only when the film needs Remotion API depth, opt-in GSAP/Lottie, reference cloning, or HTML+Playwright rendering |

From the two papers, keep: the model writes a frame function; separate product facts from film choices; reference analysis written down (palette hex, type, composition, pacing, motion, texture, keep / do not copy); each beat has an entry state, exit state and reason; every moment gets a global frame number; three stills before playback; scoped edits (where, what is wrong, what changes, what stays fixed); fix missing info and unreadable text first, then timing, then detail; a fresh session reviews; each format is its own composition; gates instead of free runs.

---

## 2. Study the examples (mandatory, before the storyboard)

Minimum: `v09-relay-ai`, `v13-just-text-it`, `v10-phone-harness`, `v03-holo`, plus the closest match:

| Brief type | Also study |
|---|---|
| Product with UI and cursor | `v02-google-ai-studio`, `v01-okara-ai-cmo`, `v08-raylight` |
| Text-led, story, question hook | `v05-design-to-code`, `v11-elevenlabs-architect` |
| Developer tool, CLI, MCP | `v05-design-to-code`, `v14-context-dev` |
| Data, stats, proof | `v07-humera`, `v14-context-dev` |
| Short sting (5-10 s) | `v15-fontzz` |
| Handmade, expressive | `v12-code-into-feeling` |
| Fast cut, many products | `v06-base44` |
| Sound effects only | `v04-vantae` |

How to read one:
1. `ov1_*.jpg` (1 fps, 16 s per sheet) for the whole story, `ov2_*.jpg` (2 fps, 8 s per sheet) for beat timing.
2. `m12_NNN.jpg` (12 fps, 640 px tiles, exactly 1 s per sheet, NNN = ceil(seconds)) for the 3-5 moments you will borrow. Look at pose spacing: that is the easing and overshoot.
3. `audio/audio-22k-mono.mp3` and `audio/audio-map.png` for the sound.
4. Write `reviews/reference-notes.md`: for each borrowed moment, the video, seconds, scene type, what moves, how long, and what you keep. Label numbers as measured or estimated. Borrow grammar and timing, never copy, logos or imagery.

---

## 3. Generation steps (gated)

Project folder per film:
```
films/<film-slug>/
  BRIEF.md            goal, product facts, assets, delivery, timeline in global frames
  reviews/            reference-notes.md, grammar-check.md, contact sheets, defect notes
  storyboard.md       table (format below)
  cues.json           SFX table exported from the timeline
  public/             approved logo, real screens, fonts, audio
  src/videos/<slug>/  the composition (Remotion)
  out/                renders, posters
```

**Gate 0. Brief.** Product, the one thing the viewer must remember, audience, length, formats, real logo, real screens, brand colours and fonts, music. Infer from the repo or site first, ask Ring once for the rest. Verify every feature and claim against the product's docs. A missing real screen is a blocker.
- *Optional helpers:* capture brand board, palette, fonts and screens with `node tools/ref/brand.mjs` and official SVG marks with `node tools/ref/fetch_logo.mjs`; starter docs live in `templates/storyboard-and-brief/`.

**Gate 1. Examples.** Section 2, `reviews/reference-notes.md`.
- *Optional helpers:* for analysing new reference clips or live pages use `skills/ref-reverse-engineer/`, `python3 tools/ref/burst.py`, and query rule-only precedents with `python3 tools/ref/precedent.py`.

**Gate 2. Storyboard.** Use the `skills/video` storyboard table **with these extra columns**: `Scene type` (A1-G1), `Borrowed from` (video, seconds, sheet), `Focal object, size, position`, `Stage`, `Seam in / out`. Then write `reviews/grammar-check.md` and confirm:
- no two neighbouring beats share a scene type;
- 8+ scene types and 3+ groups in 30 s (scale down for shorter films: 4+ types for 10 s);
- 3+ stage changes; scale alternates;
- no caption column beside a product window for more than 4 s in total;
- the app window appears whole at most twice;
- at least 2 object-to-object seams;
- every beat names a remocn v3 component picked from `libs/remocn/GRAMMAR_TO_REMOCN.md` for its scene type (docs page and example read, atlas clip watched if present) or sits under "Build new" with the reason;
- no remocn piece is used twice in a film unless it is the signature move, and every piece gets your own copy, images (`staticFile`) and brand colours, never its demo content or the remocn logo.
- *Optional helpers:* track matching exit/entry axes in `ledger.json` (`templates/storyboard-and-brief/`); consult `skills/remotion-core/` for Remotion v4 APIs and `skills/lottie-motion/` for timing/easing tables (rules 1–20 override any external doc).
Show the storyboard to Ring and **wait for a yes**.

**Gate 3. Opening and three stills.** Build the first two beats, render stills at the start, the settle and the hold of each, look at them. Readable at phone size, nothing cropped or overlapping, focal object obvious. Then build the rest.

**Gate 4. Rough cut against the examples.** Every render gets a new version number, and every sheet folder is named after that mp4 and regenerated from it (`reviews/compare-v3/`, `reviews/sheets-v3/`). Never judge a film from a sheet folder made from an older render (on markview, `sheets_v2/` held v1 frames and a failure test passed on the wrong film). Render, then `bash tools/compare-to-examples.sh out/rough.mp4 reviews/compare <two example folders>` and look at `compare.jpg`. Run the **failure test** in `SCENE_GRAMMAR.md`. Also `bash tools/make-sheets.sh` on your film and check the 12 fps sheets around every seam. Optional: `python3 tools/cadence.py` (product films in the library score 84-100%).
- **24 fps seam check (Ring reviews this way).** For every hand-off where an object flies to, morphs into or is replaced by another, and for every cut, run `bash tools/seam-strip.sh out/film-vN.mp4 <start> <end>` over that second and look at every frame. Fail on any drift-then-snap, a jump of the cursor or the flying object between two frames, a first frame after a cut that is still empty or still shows the old subject, or anything overlapping.
- **Geometry bugs that broke markview, check for them in code:** (a) never read a target position (`getBoundingClientRect`, `offsetLeft`, a ref's measure) from an element inside a hidden scene: it returns 0 and the flight drifts, then snaps. Use layout constants, or measure once while the target is laid out and visible. (b) When a line, row or block is inserted, everything below it must move by its height; render the frame after each insert and check that no box overlaps another.
- *Optional automated QA:* `python3 tools/qa/spikecheck.py` (1-frame pops / black frames / A-V mismatch), `python3 tools/qa/uibbox.py` (UI text jitter), and `node tools/qa/lint-slop.mjs` (deck/chrome/HUD anti-slop checks).

**Gate 5. Critique panel and repair (always, before Ring sees the film; no permission needed, this file asks for it).** On the first full render, run four critics in parallel (subagents, if your agent has them), otherwise do four separate passes yourself, one lens at a time, writing each file before starting the next; each critic gets one lens and only rendered frames, the brief, the storyboard and example sheets:
1. **Craft and composition**: focal point, scale, stage, "does it belong next to the examples?";
2. **Story and copy**: does a viewer learn what the product is for; does every mock match the product's real behaviour (read the code); any caption that repeats the picture;
3. **Transitions at 24 fps**: every seam with `tools/seam-strip.sh`, ranked;
4. **Pacing and music**: beat sheet, `tools/check-mix.py`, payoff frames held long enough (no key frame under 0.5 s), one continuous 5-6 s product passage.
5. **Verification (optional 5th pass after rebuild)**: builder-blind check of prior defects as `FIXED` / `PARTLY` / `STILL PRESENT` plus regression hunt (`templates/storyboard-and-brief/critique-verification.md`).
Each writes `reviews/critique-<lens>.md` with timestamped, ranked changes. Merge them into one beat sheet, rebuild, then show Ring. On markview this panel turned "much better" v2 into v3 in one pass; skipping it in v1 cost a full rebuild.
- *Optional helpers:* `skills/lottie-motion/references/troubleshooting.md` (motion smell → fix lookup) and `python3 tools/qa/blind_review.py` (blind side-by-side A/B HTML review of vN vs vN+1).

**Gate 6. Sound, formats, export.**
- SFX from `libs/video-shotcraft/assets/audio/sfx/<category>/`, music from `libs/video-shotcraft/assets/audio/bgm/` or another licensed source. Read `libs/video-shotcraft/references/sound-design.md` and `music-beat-sync.md`.
- Pick music with a build, a drop and an ending (examples: 118-138 BPM); fit BPM and phase with `tools/analyse-audio.py`; put the drop on the first product moment (v09 drops at 4.3 s on the first prompt); cuts on onsets (examples: 57-100% within 70 ms).
- One SFX per visual event at its frame, in one `{from, src, volume}` table with a comment per event; music about 0.34 with fades; render a with-music and a no-music version.
- Master about -14 LUFS, true peak -1.5 dBTP; check on a phone speaker.
- Run `python3 tools/check-mix.py out/film-vN.mp4` **on the final mp4**, not the wav: AAC encoding raises peaks (markview v5 measured -1.5 dBTP on the mix and -0.8 in the mp4). It also gives the real beat phase (set the beat-grid offset from it, never by hand: markview v2 was 80 ms late), the loudness range (under 4 LU means the music has no shape; add a stop, a break and a re-entry on the big moment) and how many cuts land on onsets.
- *Optional mastering & license checks:* `tools/audio/` (`backtime-music.py`, `solve-sfx-gains.py`, `verify-cue.sh`, `master.sh`), `python3 tools/check-licenses.py` against `assets/catalog.json` (blocks quarantined/unverified audio before paid delivery), and `skills/remotion-core/references/caption-delivery-check.md` when shipping captions.
- 9:16 and 1:1 are separate compositions from the same story, never crops.
- `ffprobe` the export, final 2 fps contact sheet, file around 30 MB or less.

**Gate 7. Hand-off.** Final mp4s, poster, compare sheet, source, assets list, cues, open issues.

---

## 4. Renderer

- **Default: Remotion + remocn.** Author at 1280x720, 30 fps (remocn's canvas); render 1080p with `--scale=1.5`, 4K with `--scale=3`. Square or vertical as their own compositions. Setup: `skills/video/scripts/setup.mjs`, then `skills/studio/scripts/studio.mjs init` (ask before touching an existing project).
- **Render flags:** always `--gl=angle` (`@remocn/gsh` grounds render black without it). If Remotion's bundled headless shell fails to load Google Fonts (certificate errors, usually behind a proxy), pass `--browser-executable=<full Chrome or Chromium>`; never turn off TLS checks. **Caveat:** `--browser-executable` breaks `<HtmlInCanvas>`, `<HtmlInCanvasMotionBlur>`, and `@remotion/effects` pipelines — prefer local `@remotion/fonts` instead when using those features (see `system/DETERMINISM.md`).
- **Register compositions with `lazyComponent`** (`() => import('...')`), not static imports: some v3 modules throw at load (malformed remocn-logo path) and a static import of one breaks every composition in the bundle. Details in `libs/remocn/REMOCN_FIRST.md`.
- **Alternative: an HTML page driven by `seek(t)` and rendered frame by frame with Playwright + ffmpeg**, only when the film needs rebuilt product UI that remocn cannot express. Same rules, same gates. It is not a reason to drop the scene grammar. See `skills/hyperframe-html/SKILL.md`, `templates/html-playwright/`, and `system/DETERMINISM.md`.
- State the choice in `BRIEF.md`; one renderer per film.

---

## 5. Quality checks (before saying done)

Grammar (the main test)
- [ ] Failure test in `SCENE_GRAMMAR.md` passed on the compare sheet.
- [ ] Every beat traced to an example moment; reference notes written.
- [ ] One focal object per moment; scale alternates; stage changes 3+ times; no fixed split layout.
- [ ] Product shown as fragments, macro and pull-back used, cursor clicks cause changes.

Content
- [ ] Hook in the first second; one story, not a feature list; real, verified copy and data; no lorem.
- [ ] Copy short (1-6 words per type scene), sentence case, readable on mute and at phone size.
- [ ] Ends on a calm lockup with one true line and a real CTA, held 3-8 s.

Look
- [ ] One accent colour; remocn shaders for moving backdrops; no glow halos behind headings, no large neon washes, no ALL-CAPS blocks, no spinning logo (remocn anatomy §3).
- [ ] Nothing clipped, overlapping or off the safe area (check 4-6 frames at full size).

Motion
- [ ] New composition every 1-3 s; eased motion; springs on small pops only; seams connect objects.
- [ ] remocn used wherever it fits; each component's docs page and example read; custom pieces listed under "Build new".

Sound
- [ ] SFX on events, music drop on the first product moment, cuts on onsets, master -14 LUFS / -1.5 dBTP, with-music and no-music renders.

Technical
- [ ] Deterministic; fonts loaded before render; `tsc --noEmit` clean and composition listed (Remotion) or no page errors (HTML).
- [ ] `ffprobe` size, fps and duration correct; final contact sheet reviewed; independent review done.

---

## 6. Session rules
- One film per session and per `films/<slug>/` folder. First reply: which examples you studied and which moments you will borrow.
- Keep decisions in files. Save lasting facts to `memory/`: Ring's taste feedback to `memory/taste.md`, product facts and brand tokens to `memory/products/<product>.md`. Read both before every film.
- Ask Ring only for missing assets, goal-changing choices, and storyboard approval.
- Corrections are frame-numbered scoped edits; always say global or scene-local frame.
- When Ring sends notes in a row, edit the source only and re-render when Ring says "do it" / "build it". After each note, check the fixed seconds with `tools/seam-strip.sh` from a quick render of just that range and attach that strip.
- When Ring rejects a scene, replace it with a different idea from the examples or a remocn piece, not a polished version of the same idea.
- Licensing: Remotion is free up to 3 people (company licence for 4+, combined headcount on shared client jobs). Music and SFX must be licensed; re-check the shotcraft library's licence before paid work.

## 7. Known limits
1. Audio analysis is automatic (BPM may be half or double time); example mp3s are 22 kHz mono, for study only.
2. The shotcraft copy in `libs/` is from 2026-11-04 and the remocn copy from 2026-11-08 (v3); the live skill and remocn.dev are authoritative.
3. Breakdown timings are visual estimates (plus or minus 0.5 s; v13's later beats run about 2 s later than written). The board index has checked timestamps.
4. The examples are third-party brand films used for taste only.
