# Gate 5 Critique — Transitions at 24 fps

> **Lens:** Sub-frame continuity across every cut, morph, hand-off, and press.
> **Honesty contract:** Inspect 24 fps strips from `tools/seam-strip.sh`. This pass was written from `out/ears-v6.mp4` by the same agent that edited the source.

- **Render inspected:** `out/ears-v6.mp4` (60 fps, 21.8 s, local time)
- **Strips generated:** `reviews/seams-ears-v6/`
- **Verdict:** `CLEAR` for the seams checked on this render. Hard cuts are intentional and land on a readable subject.

## Seam-by-Seam Audit
| Seam | Cut Time | Observed | Pass / Fail |
| --- | --- | --- | --- |
| opening hold | `0.000s / f0` | Same centered phone as opening frame 599. Fresh stills of both compositions: mean abs diff 0.002, 0.005% of pixels differ by more than 8 levels. Encoded `opening.mp4` frame 599 against `ears-v6.mp4` frame 0: mean abs diff 0.565, 0.97% of pixels differ by more than 8 levels, from H.264. The two frames match by eye. | Pass |
| phone exit → ivory | `9.000s / f540` | Phone still on teal at f537. f540 is ivory with "Now listen." already drawn. | Pass |
| ivory → home | `10.000s / f600` | Home phone is on the first frames after the cut. Grid holds through f636. | Pass |
| YouTube press → watch | `11.800s / f708` | f692 compresses the YouTube icon. f707 is the rest pose. f708 is the watch page alone. No double exposure. | Pass |
| page settle | `12.45–13.15s` | Captions, comments, and the related card stay separated while the camera eases out. | Pass |
| menu reveal → sheet | `13.50–15.20s` | Nav enters by f830. Sheet rises from f891. Both captions stay in frame through f909. | Pass |
| toggle on | `15.25–15.80s` | f922: music caption still up, switch off. f925: caption fading with the switch. f930–f940: music caption gone, voice line stays, switch on. | Pass |
| sheet drop | `16.05–17.10s` | Sheet lowers from f973 and is gone by f993. Cleared player is readable after that. | Pass |

## Automated Scan Check
- `tools/qa/spikecheck.py`: 1308 frames, 0 black frames, A/V gap 0.18 frame. Flagged frames 540, 600, and 708. Those are the three hard cuts in `sheets-ears-v6/hard-cuts.txt` (`9 10 11.8`). Each first frame after the cut already carries the new subject.
- Inserted comment block: the 12.45–13.15s strip does not show the related title printed twice.

## Ranked remaining notes
None of the checked seams fail. The 10.00s cut is 217 ms before the onset `check-mix.py` reports at 10.217s. The picture cut is the chapter boundary; the spoken line "you open a video" starts at frame 605.
