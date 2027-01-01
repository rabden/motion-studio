# Gate 5 Critique — Transitions at 24 fps

> **Lens:** Sub-frame continuity across every cut, morph, hand-off, and cursor flight.  
> **Honesty contract:** You did NOT build this film. Inspect actual 24 fps strips from `tools/seam-strip.sh out/film-v<N>.mp4 <start> <end>` and `ledger.json`. Never approve a seam from a 2 fps overview.

- **Render inspected:** `out/ears-v3.mp4` (60 fps, 21.8 s, local time)
- **Strips generated:** `reviews/seams-ears-v3/`
- **Contact sheets also opened:** `reviews/sheets-ears-v3/m12_009.jpg`, `m12_010.jpg`, `m12_012.jpg`, `m12_013.jpg`
- **Verdict:** `REVISE`

No `ledger.json` in the film folder. Seam IDs follow the scene ranges in `storyboard-ears.md`. Frame stamps are the ones printed on the strips.

## Seam-by-Seam Audit
| Seam ID (`ledger.json`) | Cut Time | Declared Vector (`exit → entry`) | Observed Motion Continuous? | Defect Type | Pass / Fail |
| --- | --- | --- | --- | --- | --- |
| `home launch -> watch` | `11.833s / f710` | `Your apps grid → watch page` | No | overlap | Fail |
| `caption + waveform insert` | `12.908s / f774` | `watch page gains captions, Subscribe, comments, waveform` | No | overlap | Fail |
| `phone exit -> ivory` | `9.000s / f540` | `phone leaves down, stage turns ivory → "Now listen."` | No | empty-first-frame | Fail |
| `opening hold` | `0.000–0.350s / f0–f17` | `same centered phone as opening last frame` | Yes | none | Pass |
| `feed scroll` | `1.700–2.100s / f102–f124` | `scroll toward harbor post` | Yes | none | Pass |
| `macro push` | `3.700–4.200s / f222–f249` | `macro on covered figure` | Yes | none | Pass |
| `macro pullback` | `5.500–6.000s / f330–f355` | `pull back, post and companion stay together` | Yes | none | Pass |
| `settle -> phone fade` | `7.700–8.900s / f462–f532` | `phone settles, then leaves downward` | Yes | none | Pass |
| `title hold -> home return` | `10.000s / f600` | `ivory title → home grid` | Yes | none | Pass |
| `home travel` | `10.300–10.800s / f618–f645` | `travel toward YouTube tile` | Yes | none | Pass |
| `sheet rise + camera` | `14.050–15.000s / f843–f898` | `menu sheet rises; camera moves to Remove Music (Beta)` | Yes | none | Pass |
| `toggle on` | `15.250–15.800s / f915–f945` | `switch turns on; music line and warm bars leave` | Yes | none | Pass |
| `sheet drop` | `18.600–20.000s / f1116–f1198` | `sheet drops; player holds voice-only` | Yes | none | Pass |

### Fail notes

**YouTube launch, f707 → f710 → f712.** At f707 the phone still shows the "Your apps" card, the four icons, and the labels Facebook / YouTube / Instagram / LinkedIn. At f710 the watch page is already up, and that card is still printed across the performer. The double image hides the new subject. f712 and f715 are clean watch pages. `m12_012` samples 11.750s as the apps card and 11.833s as a clean watch page, so the muddy frame sits between those 12 fps tiles. A short dissolve is allowed only when it leaves the subject readable.

**Caption insert, f771 → f774 → f777.** f771 has the title and the related card only. f774 already shows both caption lines, Subscribe, comments, and the waveform, and the comments panel is still translucent across the related thumbnail. "Four days in Istanbul" reads twice, once through the comments block and once below it. f777 is the settled layout: comments above, related card fully below, one title. `m12_013` at 12.833s is the pre-insert watch page and at 12.917s is the settled page, so the 12 fps sheet skips f774.

**Ivory entry, f538 → f540 → f543.** f538 is empty teal. f540, the first frame of the ivory stage, is a blank ivory field. "Now listen." is absent on f540; a soft gray line appears at f543, and the solid line is on f545. `m12_010` at 9.000s is the same empty ivory, and 9.083s already carries "Now listen." The stage cut is intentional, and it is allowed only if the first frame of the new stage already carries the new subject. The storyboard asks for "Now listen." on that first ivory frame.

### Pass notes

**Opening hold.** f0–f17 hold the centered Alps phone with no jump. Current-source stills of opening frame 599 and ears frame 0 differ by mean abs 0.019; the strip itself shows the chapter starting on that pose.

**Feed, macro, pullback, travel.** Scroll from f102 to f124 stays attached to the feed. Push-in from f222 to f249 tightens on the covered figure without a snap. From f330 to f355 the camera eases out and more of the post enters between samples. Home travel from f618 to f645 grows the app card continuously.

**Phone exit.** `m12_009` shows the phone settled at 8.750s, fading at 8.833s, and gone at 8.917s. On the strip, the phone fades in place on teal from f522 and is nearly gone by f532; f538 is empty teal. The declared exit is downward. The fade itself stays continuous. The defect is the empty ivory frame after the cut.

**Title exit and home return.** "Now listen." holds, then dissolves through a faint ghost and is gone by f596. That dissolve is the same line leaving. f598 is empty ivory. The strip's next stamp is f601 (10.016s), which already shows the home phone on the dark stage. f603 and f608 hold that pose. spikecheck's flag at f600 matches this stage cut. The first strip frame after the cut already carries the home phone.

**Sheet, toggle, drop.** The sheet peeks at f873 and rises through f888 with the watch page still readable above it. Camera tighten from f888 to f898 keeps the sheet and the title. Remove Music (Beta) is off at f920, mid-travel at f922, and on at f925, where the caption is already the single voice line and the waveform is shorter. The sheet is still up at f1136, lower at f1138, and nearly gone at f1141; f1143 shows the player without the sheet, and the pull-back through f1198 stays continuous.

## Automated Scan Check
- `tools/qa/spikecheck.py` (1-frame pops / black frames / A/V mismatch): `FAIL — flagged frames 540 and 600 (stage cuts) and a short burst at frames 774–775. Visual check: f540 is empty ivory and fails; f601, the first strip frame after the f600 cut, already carries the home phone; f774 is a muddy insert and fails, and f777 is clean.`
- `tools/qa/uibbox.py` (coded UI text jitter): `N/A — not re-run; seams judged from the 24 fps strips and the named contact sheets.`
- Inserted rows/blocks shift content below without overlap? `No at 12.908s / f774. Comments sit across the related thumbnail, and the related title reads twice. f777 has the related card fully below the comments.`

## Ranked Fixes (Worst Seams First)
1. **`home launch -> watch / 11.833s f710` (High)** — f710 shows the watch page with the "Your apps" card, icons, and labels still laid over the performer. The muddy double image hides the new subject. → Clear the home grid before the watch page becomes the subject, or finish the dissolve so the first watch frame already reads as the watch page alone.
2. **`caption + waveform insert / 12.908s f774` (High)** — f774 shows captions, Subscribe, and comments while the comments panel is still translucent over the related card, and "Four days in Istanbul" reads twice. → Move the related card down with the insert, and keep the arriving block opaque once the related card is no longer the subject.
3. **`phone exit -> ivory / 9.000s f540` (High)** — The first ivory frame is blank. "Now listen." is absent until the gray line at f543. → Put "Now listen." on f540, the first frame of the ivory stage. The phone may finish leaving on teal, and the new stage still has to open on its subject.
