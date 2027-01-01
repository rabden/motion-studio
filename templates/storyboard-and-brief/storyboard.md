# Storyboard — `<Product Name>` (`<film-slug>`)

> **Gate 2:** Show this storyboard to Ring and **wait for a yes** before building.
> Every beat uses a scene type from `system/SCENE_GRAMMAR.md` and names a `remocn` v3 component from `libs/remocn/GRAMMAR_TO_REMOCN.md` (or sits under "Build new" with the reason).

- **Duration:** `<30 s / 900 frames @ 30 fps>`
- **Music:** `<track, BPM, drop frame, break/stop frame>`
- **Reference examples studied:** `<e.g. v09, v15>`

| # | Time (Frames) | Beat Job | Scene Type (`SCENE_GRAMMAR`) | Group | Stage & Scale | Focal Point | Copy (exact) | Seam Vector (Exit → Entry) | `remocn` Piece (or Build New) | SFX / Music Cue |
| - | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `0.0–2.4s` (`0–72`) | Hook | `<type>` | `<group>` | `<dark/light, macro/full>` | `<focal object>` | `<headline>` | `y:-1 → y:-1` | `<@remocn/...>` | Impact on f0 |
| 2 | `2.4–5.1s` (`72–153`) | Setup / Reveal | `<type>` | `<group>` | `<stage, scale>` | `<focal object>` | `<none or <=4 words>` | `z:-1 → z:-1` | `<@remocn/...>` | Riser f115 → drop f129 |
| 3 | `5.1–10.5s` (`153–315`) | Continuous Product Passage | `<type>` | `<group>` | `<stage, scale>` | `<focal object>` | `<visual payoff>` | `x:+1 → x:+1` | `<@remocn/...>` | Bounce-click f180 |
| 4 | `10.5–15.0s` (`315–450`) | Proof / Contrast | `<type>` | `<group>` | `<stage, scale>` | `<focal object>` | `<word>` | `<axis:dir>` | `<Build new: reason>` | Whoosh on cut |
| 5 | `15.0–20.0s` (`450–600`) | Capability Escalation | `<type>` | `<group>` | `<stage, scale>` | `<focal object>` | `<word>` | `<axis:dir>` | `<@remocn/...>` | Keystrokes (seeded) |
| 6 | `20.0–26.0s` (`600–780`) | Visual Payoff | `<type>` | `<group>` | `<full-bleed>` | `<focal object>` | `<none>` | `z:0 → y:-1` | `<@remocn/...>` | Music break + re-entry |
| 7 | `26.0–30.0s` (`780–900`) | Closer | Clean Wordmark | End | `<brand stage>` | Centered wordmark | `<Name / 1 line>` | Hold | `<@remocn/...>` | Tail fade out |

## Build-New Components (if any)
- `<component>`: `<why no remocn v3 component fits>`
