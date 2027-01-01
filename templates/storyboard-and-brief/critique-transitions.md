# Gate 5 Critique — Transitions at 24 fps

> **Lens:** Sub-frame continuity across every cut, morph, hand-off, and cursor flight.  
> **Honesty contract:** You did NOT build this film. Inspect actual 24 fps strips from `tools/seam-strip.sh out/film-v<N>.mp4 <start> <end>` and `ledger.json`. Never approve a seam from a 2 fps overview.

- **Render inspected:** `out/film-v<N>.mp4`
- **Strips generated:** `reviews/seams-v<N>/`
- **Verdict:** `<SEAMLESS | REVISE | REJECT>`

## Seam-by-Seam Audit
| Seam ID (`ledger.json`) | Cut Time | Declared Vector (`exit → entry`) | Observed Motion Continuous? | Defect Type | Pass / Fail |
| --- | --- | --- | --- | --- | --- |
| `hook -> hero` | `2.40s` | `y:-1 → y:-1` | Yes / No | none / drift-snap / empty-first-frame / overlap / cursor-jump / 1f-pop | |

## Automated Scan Check
- `tools/qa/spikecheck.py` (1-frame pops / black frames / A/V mismatch): `<PASS / FAIL + frame numbers>`
- `tools/qa/uibbox.py` (coded UI text jitter): `<PASS / FAIL / N/A>`
- Inserted rows/blocks shift content below without overlap? `<Yes / No + timestamp>`

## Ranked Fixes (Worst Seams First)
1. **`[seam / timestamp]` (High)** — `<frame-level defect>` → `<exact fix>`
2. **`[seam / timestamp]` (High)** — `<frame-level defect>` → `<exact fix>`
3. **`[seam / timestamp]` (Med)** — `<frame-level defect>` → `<exact fix>`
