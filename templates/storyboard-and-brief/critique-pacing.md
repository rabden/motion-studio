# Gate 5 Critique — Pacing, Rhythm & Music

> **Lens:** Cut cadence, payoff holds, continuous product passage, beat sync, loudness, and SFX balance.  
> **Honesty contract:** You did NOT build this film. Cite measured output from `tools/check-mix.py` and `tools/cadence.py` on the **final MP4** (not WAV).

- **Render inspected:** `out/film-v<N>.mp4` (`<duration>s`)
- **BGM track & license:** `<track, BPM, license>`
- **Verdict:** `<TIGHT | REVISE | REJECT>`

## Measured Audio & Cadence (`check-mix.py` on MP4)
- **Integrated loudness:** `<LUFS>` *(target ≈ -14 LUFS)*
- **True peak (post-AAC):** `<dBTP>` *(target ≤ -1.5 dBTP)*
- **Loudness range (LRA):** `<LU>` *(warning if < 4 LU — add break/stop/re-entry)*
- **Beat phase offset:** `<ms>`
- **Cuts on onsets (±70 ms):** `<X / Y (Z%)>` *(examples: 57–100%)*
- **Cadence score (`cadence.py`):** `<%>` *(examples: 84–100%)*

## Hold & Passage Check
- **Key payoff frames held ≥ 0.5 s?** `<Yes / No + shortest hold timestamp>`
- **One continuous 5–6 s product passage?** `<timestamp range / missing>`
- **Drop lands on first product moment?** `<drop timestamp vs beat timestamp>`
- **Dead air / frozen stretches?** `<none / timestamp>`
- **Any audible cue buried or harsh (2–8 kHz)?** `<none / timestamp>`
- **License gate (`tools/check-licenses.py`):** `<PASS / FAIL>`

## Ranked Fixes (Top 5)
1. **`[timestamp]` (High)** — `<pacing/audio defect>` → `<exact fix>`
2. **`[timestamp]` (High)** — `<pacing/audio defect>` → `<exact fix>`
3. **`[timestamp]` (Med)** — `<pacing/audio defect>` → `<exact fix>`
4. **`[timestamp]` (Med)** — `<pacing/audio defect>` → `<exact fix>`
5. **`[timestamp]` (Low)** — `<pacing/audio defect>` → `<exact fix>`
