# Apple-Motion Template Timing & Slot Recipes

Distilled from `heygen-com/hyperframes-launches/heygen-apple-motion/` (`01-ui-sting` through `04-generate-reel`, Apache-2.0 source/docs). Zero media, fonts, or brand marks copied.

## Core Principles Worth Stealing
1. **One ease family per film:** Everything arriving uses one curve (`EO`); everything leaving uses its exact mirror (`EI`). Nothing overshoots unexpectedly, nothing is linear, nothing bounces on stock `elastic`.
   - *Gotcha:* GSAP's built-in `"expo.out"` string is NOT identical to a hand-written `1 - 2^(-10p)` exponential curve — always pass explicit ease functions/curves when precision matters.
2. **Matched vectors at every cut:** No scene settles before its cut, and none starts from rest after one. Exit and entry must agree on `axis` (`x`, `y`, `z`) and `dir` (`-1` leftward/upward/shrinking, `+1` rightward/downward/growing). Track every cut in `ledger.json` (see `ledger-example.json`).
3. **Clip boundaries just below exact frame time:** e.g. `1.166`, not `1.1667`, to prevent stray single-frame flashes at scene handoffs.
4. **Private `@font-face` family names:** Register custom/substituted fonts under a private family name so the headless renderer never silently aliases them to a system fallback.
5. **Re-measure text-width offsets after re-branding:** Any cursor target, highlight pill, or underline derived from rendered glyph widths must be measured from an actual settled frame (never guessed).

## The 4 Template Architectures (30 fps, Silent Base)

### 01 — UI Sting (`720×720` · `10.8 s` · 7 slots)
Best structural blueprint for mapping onto almost any SaaS/tool product.
| Slot | Role | Product Mapping |
|---|---|---|
| A | Brand lockup | Mark + wordmark as two separate moving parts |
| B/C | Entry surface | Sign-in, onboarding, or first-run screen |
| D | One number that matters | Hero metric counting up |
| E | Navigation list | Real primary nav rows (measure highlight widths on settled frame ~f196) |
| F | One action taken | Primary create/compose affordance, clicked (bounce cursor, **no ripple**) |
| G | Endcard | Clean centered wordmark + one line (drop `"Made with"` badge per `taste.md`) |

*Key seam pattern (from `ledger-example.json`):* `logo→sign-in` (y −1), `sign-in→zoomed card` (x −1), `zoomed card→counter` (y −1), `counter→nav` (x +1), `nav→create` (z −1 inverse zoom-through), `menu→endcard` (z −1 inverse zoom-through).

### 02 — Bouncy UI (`1080×1080` · `12.13 s` · 5 beats)
Springy 3D depth with drop shadows; relies on stamped per-frame arrays (safe to change values, never change array count without retiming).
1. **The prompt:** Input typed and submitted
2. **The generate:** Processing / loading state
3. **The card flip:** Output object arrives and flips front → back
4. **The thread:** Short UI message/comment exchange
5. **The close:** Closing line selected like text (optional — prefer clean wordmark closer per `taste.md`)

### 03 — Message Sting (`720×720` · `12.83 s` · 7 beats)
Great for chat/agent/workflow products with drag-and-drop or queue states.
1. **Tile stack:** Outputs stacked & flipping into chat
2. **Thread:** Request typed into conversation
3. **The plus:** Primary add/attach affordance triggered
4. **The grab:** Object grabbed, dragged, and docked
5. **Store row:** Marketplace/listing card grows in
6. **Conveyor:** Queue / activity / status rows sweep past
7. **Close:** Tagline / clean wordmark closer

### 04 — Generate Reel (`720×1280` vertical / `720×720` · `11.8 s` · 5 beats)
Built for vertical social / prompt-to-output flows.
1. **Selection:** Phrase selected like text (what the user asks to create)
2. **Submit:** Primary submit affordance clicked
3. **Generate card:** Glass/translucent panel fills with progress + metric
4. **Folder:** Results arrive as tangible stacked cards/files/tracks
5. **Exit:** Entire stack pulled out and whipped off-frame

## Motion Studio Adaptation Rules
- Replace any `"Made with HyperFrames"` / footer badge with Ring's clean centered closer (`memory/taste.md`).
- Replace any click ripple with a cursor press-bounce (`scale` squash).
- Add SFX at each beat/seam using `tools/audio/` + `libs/video-shotcraft/assets/audio/sfx/`, pinned to exact cut/action peaks (`-14 LUFS, -1.5 dBTP`).
- Always verify every seam at 24 fps with `tools/seam-strip.sh`.
