# Scene grammar (taken from the 15 example videos)

**The examples are the law.** Every scene in a new film must come from this grammar, and every beat in the storyboard must name the example moment it borrows from. If an idea, a paper or a skill disagrees with what the examples do, the examples win.

Look at `examples/SCENE_GRAMMAR_BOARD.jpg` first. It has one real frame for most scene types below; timestamps are in `examples/scene-grammar-board-index.txt`. Then open the 12 fps sheet (`examples/vNN-*/m12_NNN.jpg`, NNN = ceil(seconds)) to see how that scene moves.

---

## Why the first system failed (do not repeat)

The Markview film (2026-11-05) followed `MOTION-VIDEO-PLAYBOOK.md` Part 3: a caption column on the left (eyebrow pill, two lines, one sentence, "01 / 06" progress bars) and the same app window on the right, for six features in a row, 24 of 34 seconds. Its contact sheet looks like one slide repeated. **None of the 15 examples is built that way.** In the examples:
- the visual mass sits centred or fills the frame; it sits right of centre only 0-35% of the time, and never as a fixed split for more than one short section;
- the scene type changes every 1-3 s (6-9 distinct compositions per 10 s, measured);
- the product appears as **fragments** (one input, one card, one button, one notification, a macro crop of UI text), not as a whole app window parked in one place;
- type is a scene on its own (one word filling the frame, or tiny words in empty space), and it alternates with product scenes instead of sitting next to them;
- the stage itself changes: white, cream, black, full colour fields, gradients, photos.

---

## A. Type is the picture
| # | Scene | Examples (video, seconds) | How it moves |
|---|---|---|---|
| A1 | **Kinetic word**: one word, centred, one accent mark | v15 0-7 s, v05 0-4 s, v12 8-11 s | word swaps every 0.5-1 s; the font, colour dot or weight changes; no other element |
| A2 | **Giant word slam**: one word bigger than the frame can hold | v05 3.3 s "design." / "Every.", v03 7.6 s "Now", v07 12 s "33%" | arrives fast with blur or scale, holds 0.5-1 s, leaves through a seam (pixel dissolve, warp) |
| A3 | **Small type in huge whitespace**: short line, 2-4% of frame height | v13 0-8 s, v11 0-9 s, v14 12-15 s | words build one by one; silence and space carry tension |
| A4 | **Sentence with an inline object**: photo, card, logo or orb sits inside the sentence | v13 12.5 s "who's answering [photo] while you work?", v12 8 s "[monitor] code.", v11 "Improve [orb] your agents" | the inline object changes while the words stay; or the words change around a fixed object |
| A5 | **Verb swap**: fixed frame words, the middle word or card rolls | v13 25-34 s "rebook / fill / answer / track [card] orders.", v05 9-12 s "For [Factory AI]" | the swap rolls up or slides every 0.7-1 s; the card under it changes content |
| A6 | **Liquid or brand type**: type made of the brand material | v03 0-3 s and 7.6 s, v02 0-1 s | stripe-mask reveal, warp, gradient flow inside the letters |

## B. The product, as fragments
| # | Scene | Examples | How it moves |
|---|---|---|---|
| B1 | **One UI element centred on a colour field** (prompt box, URL pill, input) | v02 5-8 s, v01 10.6 s, v10 2-7 s, v04 4-7 s | text types; the field floods with colour behind; the element drifts and tilts slightly |
| B2 | **Cursor causes the change** | v02 7.6-8 s Build, v01 11 s Get started, v10 6.3 s Sign in, v09 25 s Open pull request | big cursor glides in on an eased arc; press scales the button; the click launches the next scene |
| B3 | **Macro into UI text, then pull back** | v09 10-11 s ("Workspace ready." fills the frame, then the whole app snaps into view in 0.25 s) | camera starts at 3-6x on the line that matters, then pulls back fast to reveal context |
| B4 | **One card centred, its rows build** | v14 4-8 s profile card, v01 41-43 s campaign brief, v01 52 s results | rows type or tick in one after another; the card is the only object |
| B5 | **Generated product fills the frame** | v06 20.5 s piano app, v09 11-12 s dashboard, v03 16-26 s output cards | appears whole and large (80% width or more), camera pushes or slides across it, held 1-2 s |
| B6 | **UI drops onto a photo** | v13 11-14 s notifications stack on a full-bleed photo, v09 6 s prompt on tulip photo | cards fall in one by one with a slight overshoot; photo stays still |
| B7 | **Word with depth-blurred UI fragments around it** | v01 5-9 s "Meet" | UI cards drift at different blur levels around a sharp centred word or mark |
| B8 | **Agent/feature chip with status badge over a screenshot** | v01 22-34 s | label chip and badge pop, screenshot tilts in under it, about 3 s per item; used only as one section |

## C. Objects and diagrams
| # | Scene | Examples | How it moves |
|---|---|---|---|
| C1 | **Hub fan-out**: one item sends lines to many | v10 5-7 s URL pill to client logos, v09 20 s "Any model" ring, v01 54 s icon orbit | lines draw out in a stagger, logos pop in an arc |
| C2 | **Hero objects connected**: A to B with a line and a node | v10 7-13 s robot to phone | the right object's screen changes while the caption under it grows word by word |
| C3 | **3D object on a stage** | v08 10-16 s phone on rock, slider changes the lighting | object turns slowly; one control drives a visible change |
| C4 | **Mascot or object bursts out of the UI** | v03 13-15 s mascot flies out of the domain pill | the UI element becomes the launch point of the next hero |

## D. Many things at once (then one)
| # | Scene | Examples | How it moves |
|---|---|---|---|
| D1 | **Collage orbiting a word** | v03 5-7 s "An idea" with photo cut-outs | pieces float in at different depths, word stays sharp in the middle |
| D2 | **Cards fly through a colour field** | v09 16-19 s on orange, v08 17-21 s on white | cards cross the frame on parallax paths with motion blur, then converge |
| D3 | **Pattern wall with one foreground element** | v14 0-3 s halftone portrait wall + search pill, v06 4-5 s photo grid | the wall scrolls or pulses, the single element sits on top |
| D4 | **One card multiplies into a wall** | v14 8-12 s | the card shrinks and copies into a grid, then the grid dissolves into dots |
| D5 | **Ticker or list with a moving highlight** | v03 16-29 s "Ads / Socials / Emails / SEO", task ticker | the highlight steps down the list; each step swaps the output card beside it |

## E. Numbers
| # | Scene | Examples | How it moves |
|---|---|---|---|
| E1 | **Giant stat** | v07 12 s "33%", v09 22 s "25x faster" | number fills the frame, counts or slams, then becomes the quote or source line |
| E2 | **Counter over a rising chart** | v03 36 s "45 706$", v01 52 s results card | digits roll while bars rise; ends on a still number |

## F. Seams (how one scene becomes the next)
| # | Seam | Examples |
|---|---|---|
| F1 | **Pixel or tile dissolve** | v05 4.3 s, 15 s, 31 s; v04 7 s |
| F2 | **Full-frame colour flip** (whole stage changes colour) | v13 34-36 s blue, v09 12 s black to white, 16 s orange, v08 7 s dark blue |
| F3 | **Object becomes the next scene** (morph) | v14 card to wall to dots, v03 pill to mascot, v01 mascot pixels to logo |
| F4 | **Macro zoom-through** | v09 10-11 s, v02 5-6 s blur-in of the prompt box |
| F5 | **Whip or motion-blur slide** | v08 19 s, v09 17 s, v07 9 s sliding text |
| F6 | **Gradient wipe or flood** | v02 6 s gradient floods behind the box, v08 9 s rainbow wipe |

## G. Close
| # | Scene | Examples |
|---|---|---|
| G1 | **Calm lockup + one CTA**, held 3-8 s | v01 63-67 s "Hire yours -> okara.ai", v03 41-44 s, v10 15-19 s, v13 37-41 s, v09 29-31 s |

---

## Composition rules (all measured or seen in the examples)
1. **One focal object per moment, centred or filling the frame.** Off-centre only when two objects talk to each other (C2) or in one short list section (D5, B8).
2. **No fixed split layout.** A text column beside a product window may appear for one section of 4 s at most, once per film. Never a caption column that stays while the product changes.
3. **Change the scene type every beat.** Never use the same type twice in a row. A 30 s film uses at least 8 different types from this file, and at least 3 groups (A to E).
4. **Alternate scale**: huge (A2, E1, B3 macro) then small (A3) then medium (B1, B4). The jump in size is the rhythm.
5. **Text and product alternate in time** (word scene, then product scene), or the text sits inside the product moment (caption under the objects, words inline in a sentence). They do not share the frame as two columns.
6. **Show the product as fragments.** The whole app window appears at most twice, large (80% width or more), with the camera moving into it. Otherwise show the one element that matters.
7. **The camera goes close.** Macro moves of 2-6x into the element are normal (v09, v02, v10). There is no 1.5x cap.
8. **Change the stage at least 3 times** in a 30 s film (white or cream, dark, full colour field, gradient or shader, photo). One accent colour still rules the content.
9. **Seams connect objects.** The outgoing focal object should launch, become or reveal the next one (F3, F4, C4) at least twice per film; colour flips and pixel dissolves mark chapters.
10. **Pace**: a visible new composition every 1-3 s; a product action (type, click, result) may take 2-4 s if the camera keeps moving.
11. **Copy is short.** One line per scene, usually 1-6 words. Long sentences only in A3 (small type) or inside UI.
12. **Real, specific content** in every fragment (names, numbers, strings).

## Failure test (run on every rough cut)
Make the 1 fps sheet of your film with `tools/compare-to-examples.sh` and look at it next to two example sheets. **Fail** if any of these is true:
- three or more seconds in a row share the same composition (same objects in the same places);
- a caption column and a product window share the frame for more than 4 s in total;
- the same app window is visible in more than a third of the seconds;
- fewer than 8 scene types, or fewer than 3 stage changes, in 30 s;
- you could not point to the example moment behind each beat;
- your sheet does not look like it belongs on the same wall as the example sheets.
