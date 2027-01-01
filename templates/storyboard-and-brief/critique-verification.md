# Gate 5 Critique — Verification (Builder-Blind)

> **Source pattern:** Adapted from `echris6/motion-video-kit/business-motion-film/references/critic-prompts.md` (MIT) + `Tejashmakwana/motionmaxxing` honesty contract (Apache-2.0).  
> **Rule:** You did **NOT** build this cut. Do **NOT** read the builder's notes or change log — judge **only** the new render, the previous critic report(s), and any shifted section timings.

- **New render:** `out/film-v<N>.mp4`
- **Previous render:** `out/film-v<N-1>.mp4`
- **Previous critique report(s):** `<reviews/critique-*.md>`
- **Timing shift note:** `<e.g. "Sections moved +0.4s after beat 3">`

## Issue-by-Issue Verification
For **every** item in the previous report's ranked fixes and defects, assign exactly one status:
- `FIXED` — defect is completely gone in rendered pixels / measured audio.
- `PARTLY` — improved, but residue remains (state exact timestamp).
- `STILL PRESENT` — unchanged or worse (state exact timestamp).

| # | Previous Item (Report + ID) | Status | Evidence (Timestamp / Measurement) |
| - | --- | --- | --- |
| 1 | `<e.g. Craft #1: empty frame at 2.4s>` | `FIXED / PARTLY / STILL PRESENT` | |
| 2 | `<e.g. Transitions #1: drift-snap 5.1s>` | `FIXED / PARTLY / STILL PRESENT` | |
| 3 | `<e.g. Pacing #1: peak -0.7 dBTP>` | `FIXED / PARTLY / STILL PRESENT` | |

## Regression & New Defect Hunt
- Any **new** 1-frame glitches, pops, overlaps, clipped text, or awkward mid-crossfade frames? `<none / timestamps>`
- Any **new** cursor jump, drift-snap, or click ripple introduced during fixes? `<none / timestamps>`
- Audio hit verified at `<key timestamp>` (audible in MP4, not clipped)? `<Yes / No>`
- Final check: `tools/qa/spikecheck.py` & `tools/check-licenses.py` pass? `<Yes / No>`

## Final Verdict (Pick Exactly One)
- **`SHIP`** — all high-severity items `FIXED`, zero critical regressions.
- **`ONE MORE PASS`** — list **at most 3** concrete fixes:
  1. `<fix>`
  2. `<fix>`
  3. `<fix>`
