# Audio analysis of the 15 examples

Measured with `tools/analyse-audio.py` (ffmpeg ebur128 + librosa; raw numbers in `examples/audio-analysis.json`). Every example folder has `audio/audio-22k-mono.mp3` (listen to it) and `audio/audio-map.png` (waveform, mel spectrogram, onset strength, red beat grid, cyan hard video cuts, same time axis as the sheets).

| Video | LUFS | LRA | True peak dBTP | BPM fit (grid residual) | Onsets/s | Hard cuts within 70 ms of an onset | Note |
|---|---|---|---|---|---|---|---|
| v01 okara-ai-cmo | -10.8 | 4.3 | 0.8 | 145.2 (31.1 ms) | 5.56 | 100% | |
| v02 google-ai-studio | -14.0 | 4.6 | -3.4 | 129.3 (5.6 ms) | 5.53 | 86% | |
| v03 holo | -14.3 | 5.2 | -0.9 | 172.5 (41.9 ms) | 4.54 | 80% | |
| v04 vantae | -37.3 | 5.2 | -14.8 | 116.8 (13.4 ms) | 2.25 | - | |
| v05 design-to-code | -16.2 | 2.8 | -1.6 | 120.0 (6.2 ms) | 7.39 | 0% | |
| v06 base44 | -15.0 | 3.5 | 0.0 | 137.8 (13.6 ms) | 5.09 | 62% | |
| v07 humera | -19.1 | 1.9 | -3.5 | 119.8 (11.3 ms) | 5.25 | - | |
| v08 raylight | -11.5 | 2.7 | 0.8 | 135.2 (8.5 ms) | 4.65 | 67% | |
| v09 relay-ai | -11.9 | 7.4 | 1.2 | 119.8 (11.4 ms) | 5.08 | 57% | |
| v10 phone-harness | -16.0 | 5.1 | -1.1 | 66.1 (8.2 ms) | 3.88 | - | |
| v11 elevenlabs-architect | -11.8 | 4.1 | -0.0 | 124.0 (40.8 ms) | 4.98 | 86% | |
| v12 code-into-feeling | -10.7 | 5.7 | 0.2 | 106.5 (55.4 ms) | 3.52 | 42% | |
| v13 just-text-it | -19.4 | 18.1 | -2.1 | 118.0 (63.4 ms) | 3.98 | - | |
| v14 context-dev | -16.3 | 2.3 | 0.1 | 94.8 (7.4 ms) | 5.47 | 67% | |
| v15 fontzz | none | - | - | - | - | - | silent film (no audio track) |
## What it says
- **Every film except v15 has sound; music tempo clusters at 118-138 BPM** (v02 129, v05 120, v07 120, v09 120, v11 124, v13 118, v06 138, v08 135). Slower or faster ones: v14 95, v12 107, v01 145, v03 172 (likely double-time of about 86). v10 reads 66 BPM, probably half-time of 132. **Default 120 BPM stays** (clean 2 s bars at 30 fps); 128-135 is fine for energetic films.
- **Loudness is hot and varies**: -10.7 to -19 LUFS integrated (median about -14.3, close to the -14 target), several peaks above 0 dBTP (v01 v08 v09 v12 clipped). Our master target stays **-14 LUFS, -1.5 dBTP**, which is cleaner than most examples.
- **Loudness range**: tight 2-5 LU for most (music bed + short SFX); v09 7.4 (big contrast drop at 4.3 s); v13 18 (quiet-text opening then loud blue slam: deliberate dynamics).
- **Beat grid quality**: tracks with a clean grid (residual 5-14 ms: v02 v05 v06 v08 v09 v10 v14) are the ones with strong, steady drums; residual above 40 ms (v03 v11 v12 v13) means rubato, swells or non-grid music, so cuts there are placed on sound events, not on a grid.
- **Cut sync**: where there are hard cuts, **57-100% land within 70 ms of an audio onset** (v01 100%, v02 86%, v11 86%, v03 80%, v08 67%, v14 67%, v06 62%, v09 57%; v12 42% with deliberate stop-motion offsets). Use 70% as the floor for beat-driven films.
- **Onset density**: 4-5.5 audible events per second in dense films (v01 v02 v06 v09 v14), up to 7.4/s (v05, rapid text pops), 2.3-4/s in calm ones (v04 v10 v12 v13). This is the sound-event budget: a picture event every 0.7-1.5 s (matches the visual cadence) each carries its own tick or whoosh.
- **v04 (vantae) is SFX only**: -37 LUFS (very quiet, 71% silence), no music; its on-screen SFX track names (Granular Ripple, Confirm Bubble, Modern Click, Long Whoosh, UI Click 2, Soft whoosh, Airy Reveal, Button press UI, Change beam, Cold Whoosh) are the clearest picture-driven sound example. Louder than this for delivery.
- **v09 structure**: 0-4.3 s sparse intro (quiet, rising pad), **drop at 4.3 s exactly on the first prompt**, energy dips before "Build faster" and builds to the CTA; copy this pattern. Open `v09-relay-ai/audio/audio-map.png`.
- **v15 fontzz is silent** (no audio track): kinetic-type stings can ship silent or take SFX at each word swap.

## How to use this
1. Before the first film, listen to 3-4 `audio-22k-mono.mp3` files next to their sheets: v09 (drop), v02 (dark UI + cursor clicks), v04 (SFX), v13 (dynamics).
2. Choose BGM with a build, a drop and an ending ( tempo 118-135; clean beat grid residual under 30 ms), fit its BPM/phase with `tools/analyse-audio.py` (librosa), and lay the film on bars.
3. SFX come from `libs/video-shotcraft/assets/audio/sfx/` (see `libs/video-shotcraft/FOR_THREADS.md`); pin each to a picture event at its measured peak.
4. Measure your own mix with the same script and compare: LUFS -14, true peak -1.5, LRA 2-5 (more only with an intentional quiet-to-loud move), at least 70% of hard cuts within 70 ms of an onset.
Limits: the analysis is automatic. BPM may be half or double time; librosa's beat tracker is approximate on swells; the audio files are 22 kHz mono previews (not for reuse in a film; sources are third-party brand films).
