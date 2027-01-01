# Gate 5 Critique — Pacing, Rhythm & Music

> **Lens:** Cut cadence, payoff holds, continuous product passage, beat sync, loudness, and SFX balance.  
> **Honesty contract:** I did not build this film. Numbers below are from `tools/check-mix.py` and `tools/cadence.py` on the **final MP4**. Picture checks are from `reviews/sheets-ears-v5/` and ffmpeg stills extracted to `/tmp/ears-pacing-critic/`.

- **Render inspected:** `out/ears-v5.mp4` (21.803 s, 1308 frames, 1920×1080, 60 fps, AAC 48 kHz stereo). Local 0.00 s is master 10.00 s.
- **BGM track & license:** No new BGM in this chapter. The master voice continues from 10.00 s to 31.80 s. Chapter bed `public/chapter-ears.wav` is 21.800 s; decoded MP4 audio correlates with that WAV at 0.9997. `check-mix.py` reports a speech-rhythm tempo of **71.8 BPM**, not a music grid. There is no beat grid. The cuts-on-onsets check is against voice/SFX onsets as `check-mix.py` reports them. `check-licenses.py` exit 0, violations 0.
- **Verdict:** `REVISE`

## Measured Audio & Cadence (`check-mix.py` on MP4)

Command: `python3 /workspace/tools/check-mix.py /workspace/films/muslim-browser-opening/out/ears-v5.mp4`

```
bpm: 71.8
beat_period_s: 0.8359
beat_phase_offset_s: 0.813
first_beats_s: [0.302, 1.37, 2.183, 3.042, 3.855, 4.737, 5.712, 6.571]
LUFS: -14.0
LRA: 4.4
truepeak_dBTP: -1.7
cuts_n: 3
cuts_within_70ms_pct: 67
worst_cuts: [[10.0, 217], [9.0, 37], [11.8, 19]]
warnings: []
```

- **Integrated loudness:** `-14.0 LUFS` *(target ≈ -14 LUFS)*. `warnings` is empty.
- **True peak (post-AAC):** `-1.7 dBTP` *(target ≤ -1.5 dBTP)*.
- **Loudness range (LRA):** `4.4 LU` *(warning if < 4 LU)*. Above the floor.
- **Beat phase offset:** `813 ms` (circular median; period 0.8359 s from the 71.8 BPM speech fit). This is not a usable music phase. Do not lay cuts on that grid.
- **Cuts on onsets (±70 ms):** `2 / 3 (67%)` *(examples: 57–100%)*. `check-mix.py` auto-detected 3 scene cuts. `reviews/sheets-ears-v5/hard-cuts.txt` lists `9 10 11.8`. Distances from `worst_cuts`: 9.00 s → 37 ms, 10.00 s → 217 ms, 11.80 s → 19 ms. Those distances imply nearest onsets at 8.963 s, 10.217 s, and 11.819 s. 67% sits inside the example band. The 10.00 s miss is still 217 ms early: home lands at 10.00 s, and “you open a video” RMS rises at 10.20 s (storyboard frame 605 = 10.083 s). `check-mix.py` was also run with `hard-cuts.txt`; printed loudness, peak, LRA, phase, `cuts_n`, `cuts_within_70ms_pct`, and `worst_cuts` matched the auto-detect run.

- **Cadence score (`cadence.py`):** `76%` *(examples: 84–100%)*.

Command: `python3 /workspace/tools/cadence.py /workspace/films/muslim-browser-opening/out/ears-v5.mp4`

```
secs with change>1.0: 16/21 (76%)  [1920x1080@60fps -> 160x90]
dead seconds: [13, 17, 18, 19, 20]
```

JSON (`cadence.py --json`): `{"fps": 60, "scale": "160x90", "active_secs": 16, "total_secs": 21, "pct": 76, "dead_seconds": [13, 17, 18, 19, 20]}`.

`analyse-audio.py` was **skipped**. The pacing template requires `check-mix.py` and `cadence.py`. Gate 6 uses `analyse-audio.py` to fit a new BGM track. This chapter has no new music, and `check-mix.py` already printed loudness, peak, LRA, phase, and cut-to-onset numbers from the MP4.

## Hold & Passage Check

- **Key payoff frames held ≥ 0.5 s?** `No`. Shortest key hold: home screen **10.000–10.400 s (0.400 s)**. On a 160×90 gray decode, each home frame from 10.000 through 10.400 stays within 0.001 mean abs of the 10.000 frame; the travel zoom starts at 10.417 s. Stills `t10.00.jpg` and `t10.40.jpg` match; `t10.50.jpg` and `t10.58.jpg` are already zooming. Other payoffs clear 0.5 s:
  - Harbor companion covered and readable at 2.50 s (`t2.50.jpg`). Near-freeze **3.250–3.817 s (0.567 s)** and **4.833–5.650 s (0.817 s)** (`m12_004.jpg`, `m12_006.jpg`, `t3.67.jpg`, `t4.83.jpg`).
  - “Now listen.” is already settled on the first ivory frame at 9.00 s and holds through 9.97 s (`t9.00.jpg`, `t9.17.jpg`, `t9.97.jpg`, `m12_010.jpg`). Near-freeze **9.167–9.983 s (0.817 s)**.
  - Remove Music (Beta) on-state is visible from 15.42 s to the sheet drop at 16.43 s, about **1.01 s** (`t15.42.jpg`, `t16.43.jpg`).
  - Cleared player: at 16.70 s the sheet is still dropping and the bottom nav is hidden (`t16.70.jpg`). The full page with nav is readable by 16.92–17.00 s and holds through 21.78 s, about **4.86 s** from 16.92 (`t16.92.jpg`, `t17.00.jpg`, `t17.53.jpg`, `t18.83.jpg`, `m12_018.jpg`, `m12_022.jpg`). Storyboard “leaves the voice untouched” is frames 1052–1130 (17.533–18.833 s). At 17.53 s the cleared player and teal bars are on screen. Last 10 ms window with RMS above 0.02 before 19.4 s starts at 18.94 s, so the spoken payoff is held past the line. The hold is long enough; motion inside it is not (see dead air).
- **One continuous 5–6 s product passage?** Yes. Feed scroll and camera **0.60–6.73 s (6.13 s)** (`m12_001.jpg`–`m12_007.jpg`, `ov2_001.jpg`). Home → YouTube → sheet **10.00–16.43 s (6.43 s)** (`m12_011.jpg`–`m12_017.jpg`).
- **Drop lands on first product moment?** No BGM drop. This chapter continues the master voice. First picture is the opening’s last phone pose at 0.00 s (`t0.00.jpg`). There is no drop timestamp to place.
- **Dead air / frozen stretches?** Yes.
  - Cadence dead seconds **13, 17, 18, 19, 20**. Second 13 is the YouTube player with the music caption and mixed bars still up (`t13.62.jpg`, `m12_014.jpg`). Consecutive 160×90 diffs in 13.00–14.00 s stay between 0.329 and 0.718, under the cadence threshold of 1.0.
  - Tail **17–20 s**: after the sheet finishes dropping (~16.92–17.00 s) the cleared player stays near-static through 21.80 s (`ov2_003.jpg`, `m12_022.jpg`). Consecutive diffs in 17.00–21.00 s have median 0.292 and max 0.466. Last frames near-freeze **21.183–21.783 s (0.600 s)** (`t21.18.jpg`, `t21.78.jpg`). The brief asks to hold the cleared player for the pause before the next chapter. The hold is present. Cadence still fails because those seconds do not clear the motion threshold.
  - Voice ends ~18.94 s. About **2.86 s** of picture remains after the last line.
  - Other near-freezes (consecutive mean abs < 0.15, ≥ 0.30 s): opening pose **0.000–0.617 s**; harbor **1.500–1.800 s**; macros above; “Now listen.” **9.167–9.983 s**; home **10.000–10.400 s**; sheet after the toggle **15.350–16.317 s (0.967 s)**.
- **Any audible cue buried or harsh (2–8 kHz)?** Measured, not heard. Method: mono 48 kHz decode of the MP4, 2048-sample Hann FFT, hop 512, share of energy in 2000–8000 Hz, voiced when 10 ms RMS > 0.02. Mean 2–8 kHz share on those voiced frames is **0.136**. Peak share **0.984 at 15.317 s**, during the “strips the music” consonants. True peak is −1.7 dBTP, so those consonants are not clipping. No BGM bed sits under the voice. Events after the last line, also present in `chapter-ears.wav` (MP4–WAV correlation 0.9997): **19.650 s** (sample peak 0.239, 35.4 ms above 0.05) and **21.665 s** (sample peak 0.277, 32.4 ms above 0.05), plus a low hump **20.20–20.54 s** (sample peak 0.076). Whether those read as clicks, and whether the 15.32 s sibilants are harsh on a phone speaker: **UNVERIFIED** (no listening pass). Separate SFX stems: **UNVERIFIED** (single AAC mix).
- **License gate (`tools/check-licenses.py`):** `PASS` (exit 0, violations 0, 18 project-local catalog warnings, including `chapter-ears.wav`).

### Ears payoff order (picture vs voice)

Storyboard frames: “One switch” 857 (14.283 s), “strips the music” 896–976 (14.933–16.267 s). Brief: the music caption leaves when Remove Music (Beta) turns on. Storyboard frames 922–986: the switch turns on; the music caption and the warm bars leave.

| Time | Picture |
|---|---|
| 13.62 s | Music caption `[♪ soft background music]`, mixed warm/teal bars, full player (`t13.62.jpg`) |
| 14.93 s | Caption still visible, mixed bars, sheet rising (`t14.93.jpg`, `m12_015.jpg`) |
| 15.05–15.06 s | Caption still visible, mixed bars, Remove Music **off** (`t15.05.jpg`, `t15.06.jpg`) |
| 15.07 s | Music caption **gone**, mixed bars still, switch still **off** (`t15.07.jpg`) |
| 15.08–15.37 s | Caption gone, mixed bars, switch off (`t15.08.jpg`, `t15.10.jpg`, `t15.20.jpg`, `t15.37.jpg`) |
| 15.42 s | Switch **on**; mixed bars still present (`t15.42.jpg`) |
| 15.50 s | Switch on; mixed warm/teal bars still present (`t15.50.jpg`) |
| 15.55 s | Switch on; bars teal only (`t15.55.jpg`) |
| 16.27–16.43 s | Switch on, teal bars, sheet still covering the lower page (`t16.27.jpg`, `t16.43.jpg`) |
| 16.70–16.87 s | Sheet still dropping; Istanbul thumbnail readable; bottom nav still covered (`t16.70.jpg`, `t16.87.jpg`) |
| 16.92–17.00 s | Sheet down; full cleared player with nav (`t16.92.jpg`, `t17.00.jpg`) |

The music caption leaves about **0.35 s before** the switch turns on (15.07 s vs 15.42 s). Warm bars leave about **0.13 s after** the switch (gone by 15.55 s). The full cleared player is not settled until ~16.92–17.00 s, after the storyboard end of “strips the music” (16.267 s). MP4 RMS for that phrase continues through ~17.09 s, so the drop overlaps the tail of the line.

## Ranked Fixes (Top 5)

1. **`[15.05–17.00 s]` (High)** — Music caption leaves at 15.07 s while Remove Music (Beta) is still off. The switch turns on at 15.42 s. Warm bars stay mixed through 15.50 s and are teal by 15.55 s. The sheet then covers the page until the drop finishes ~16.92–17.00 s, so “strips the music” (storyboard 14.933–16.267 s) does not land on a settled cleared player. → Keep the music caption and the warm bars until the switch turns on. Drop the sheet on that toggle so the voice-only player is visible during the strip line, before “leaves the voice untouched” (17.533 s).
2. **`[13.00–14.00 s, 17.00–21.80 s]` (High)** — Cadence is 76% (16/21). Dead seconds `[13, 17, 18, 19, 20]`. Second 13 is a near-still player during the music-caption beat. After the sheet drop the cleared hold is the brief’s pause, but seconds 17–20 never clear the cadence threshold, and 21.183–21.783 s is a 0.600 s near-freeze. → Keep living motion through both stretches (larger waveform travel, progress, or a slow push) so each second clears the cadence threshold, without cutting the brief’s pause to nothing.
3. **`[10.00–10.40 s]` (High)** — Hard cut to home is 217 ms before the nearest onset at 10.217 s (`check-mix.py` worst cut). The readable home pose then freezes only 0.400 s (10.000–10.400 s), under the 0.5 s key-frame hold. → Land the home cut on the “you open a video” onset, and hold the readable home grid at least 0.5 s before the travel zoom.
4. **`[9.17–9.98 s]` (Med)** — “Now listen.” sits fully static for 0.817 s on ivory after the slam (`m12_010.jpg`, `t9.17.jpg`, `t9.97.jpg`). The hold clears 0.5 s. Voice RMS for the line runs 9.16–9.58 s, then ~0.42 s of silent ivory remains before the home cut. → Add a slow drift or scale on the settled type, and start the home cut on the next onset rather than leaving a dead ivory tail.
5. **`[19.65 s, 20.20–20.54 s, 21.67 s]` (Low)** — After the last line ends ~18.94 s, the mix still has two short transients and a low hump, also present in `chapter-ears.wav`. Identity and phone-speaker harshness are **UNVERIFIED**. → On the next mix pass, confirm those events are intended (breath, click, or tail) and that nothing after 18.94 s reads as an accidental click under the silent picture hold.
