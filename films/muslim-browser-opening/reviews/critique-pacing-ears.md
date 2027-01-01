# Gate 5 Critique — Pacing, Rhythm & Music

> **Lens:** Cut cadence, payoff holds, continuous product passage, beat sync, loudness, and SFX balance.
> **Honesty contract:** Numbers below are from `tools/check-mix.py` and `tools/cadence.py` on `out/ears-v6.mp4`. Picture checks are from that render. This pass was written by the same agent that edited the source.

- **Render inspected:** `out/ears-v6.mp4` (21.803 s, 1308 frames, 1920×1080, 60 fps, AAC 48 kHz stereo).
- **BGM:** No new music. Master voice continues from 10.00 s to 31.80 s.
- **Verdict:** `REVISE` on cadence only. Loudness passes. The music caption now leaves with the switch.

## Measured Audio & Cadence

```
LUFS: -14.0
LRA: 4.4
truepeak_dBTP: -1.7
cuts_n: 3
cuts_within_70ms_pct: 67
worst_cuts: [10.0, 217], [9.0, 37], [11.8, 19]
warnings: []
```

- Integrated loudness −14.0 LUFS, true peak −1.7 dBTP, LRA 4.4 LU. No mix warnings.
- Cadence: `17/21 (81%)`. Dead seconds: `[17, 18, 19, 20]`. v5 was 76% with dead seconds 13 and 17–20. Second 13 now clears. The remaining dead seconds are the brief's cleared-player pause.
- `check-licenses.py`: exit 0, violations 0, 18 project-local catalog warnings.

## Hold & Passage Check
- Home grid holds from f600 to f636 (0.60 s) before the travel. v5 held 0.40 s.
- "Now listen." is on f540 and drifts slightly through the ivory second.
- Remove Music turns on across f922–f940. The on state holds until the sheet starts down at f970 (0.50 s).
- Cleared player holds from about 16.55 s through 21.80 s, covering "leaves the voice untouched" (frames 1052–1130).
- Music caption stays until the switch moves. On v5 it left about 0.32 s early because the camera cropped it.

## Ranked remaining notes
1. **`17.00–21.80s` (Med)** — Cadence is 81%, under the tool's 85% line, because the pause barely moves. The brief asks to hold this picture.
2. **`10.00s` (Low)** — The home cut is 217 ms from the onset at 10.217 s. The line "you open a video" starts at frame 605 (10.083 s). The cut stays on the chapter boundary so the ivory card can finish.
3. **Tail transients (Low)** — v5 measured short events after the last line in both the mp4 and `chapter-ears.wav`. Not re-listened on v6. Phone-speaker harshness remains unverified.
