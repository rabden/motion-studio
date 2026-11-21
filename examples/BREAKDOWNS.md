# Example library breakdowns (15 videos)

How to use: read `../system/SCENE_GRAMMAR.md` and `SCENE_GRAMMAR_BOARD.jpg` first, then this file (5 min), then open the sheets of the 4 or more videos the system doc tells you to study.
Every folder `examples/vNN-name/` holds:

| File | What it is | When to read |
|---|---|---|
| `ov1_NN.jpg` | 1 fps overview, 4x4 tiles of 480 px = 16 s per sheet, timestamp burned in | Start here: whole story in a few images |
| `ov2_NNN.jpg` | 2 fps, 4x4 tiles of 480 px = 8 s per sheet | Beat timing and text build-ups |
| `m12_NNN.jpg` | **12 fps, 3x4 tiles of 640 px = exactly 1 second per sheet**, every tile stamped `hh:mm:ss.mmm.F` (F = frame 0-11 inside that second) | Motion study: easing, overshoot, stagger, transitions, cursor paths, small UI text |
| `hard-cuts.txt` | Scene-cut times in seconds (threshold 0.3). Empty = continuous motion, no hard cuts | Pacing |
| `audio/audio-22k-mono.mp3`, `audio/audio-map.png` | Soundtrack preview and waveform + spectrogram + onsets + beat grid + cuts | Sound study (see `../system/AUDIO.md`) |

Sheet to time: `m12_NNN` covers second `NNN-1` to `NNN` (e.g. 6.0-7.0 s is `m12_007`). `ov2_NNN` covers `(NNN-1)*8` to `NNN*8` s; `ov1_NN` covers `(NN-1)*16` to `NN*16` s. (The "m12 around X s" pointers in the breakdowns below were written for the first version of the sheets at 2.5 s each; convert with the rule above: second = ceil(X).)
Sources at 60 fps are sampled every 5th frame at 12 fps; for a closer look run `tools/make-sheets.sh` or the ffmpeg line in its header on the original in `examples/videos/`.
Timings below are read off the sheets, so treat them as plus or minus 0.5 s. Audio facts for every video are in `../system/AUDIO.md`.

Spec key: size, fps, length. "Cuts" = count of hard cuts found.

---

## v01 okara-ai-cmo (`examples/videos/v01-okara-ai-cmo.mp4`)
1920x1080, 30 fps (approx), 66.9 s, 1 hard cut. Light mode, near-white, black type, one pixel-art mascot, tiny accent colours only inside platform icons. Product film for an AI marketing agent.
- 0-2 s: pixel mascot assembles out of pixel blocks with "This Agent"; 2-5 s: "Will replace your / Entire Marketing Stack" with a row of tool icons sliding through a browser-chrome bar.
- 5-9 s: "Meet" then mascot, "Okara" scales big then settles smaller above "Your AI CMO"; faint UI cards drift behind.
- 9-12 s: "Just drop in your website" then input types `yourwebsite.com`, cursor clicks **Get started**.
- 12-22 s: dashboard UI pushes in (traffic chart, metrics), caption "Everything a marketing team does, handled", then "Multiple Agents. One Content Engine." with icon row.
- 22-34 s: one agent per 3 s: label chip with logo and status badge on top ("Reddit Agent / Comment Posted", "SEO/GEO Agent / Fixed" with a cursor click on **Fix with CMO**, Writer, Copy, X, LinkedIn, Hacker News / Published), real-looking screenshot under it, slight tilt and parallax.
- 34-38 s: "And even more integrations." grid of cards; "And when you're ready to launch" with a giant ghost growth arrow behind the big type.
- 38-52 s: Influencer Agent story as one continuous chat flow: typed prompt, brief card, cursor clicks **Approve Brief** ("You just approve."), shortlist, outreach accept/declined list, escrow payment, "Campaign results" card (284K impressions, 3.4K clicks, $3,520).
- 52-59 s: "Everything you need to crack growth and distribution." with icons orbiting the text; "All in one platform." over the dashboard.
- 59-67 s: logo reveal (pixel mark, then wordmark, then "AI CMO" fades in), CTA pill "Hire yours -> okara.ai" held about 4 s.
Camera/motion: push-in on UI cards, gentle tilt, text blur-in and char-by-char build, UI states swap in place. Cursor = black hand/arrow.
Steal: the **label-chip + status badge + screenshot** pattern for every capability; story told through one running chat; final numbers payoff; long calm end hold.
Read first: `ov1_01`, `ov1_02`, then m12 around 38-44 s for the prompt-to-brief card morph.

## v02 google-ai-studio (`examples/videos/v02-google-ai-studio.mp4`)
1920x1080, ~30 fps, 33.1 s, 7 cuts. Dark mode, black background, rainbow gradient light as the only colour, white UI cards, blue arrow cursor.
- 0-2 s: "Integrate" in gradient type, then "Google ... Apps" rolls vertically around a row of app icons (slot-roll text).
- 2-4 s: yellow orb blooms, becomes a flowing liquid gradient shape, resolves into the AI Studio mark; "in Google AI Studio".
- 5-8 s: prompt box types "Create an app that uses Google Sheets to help me track my Copenhagen vacation expenses"; a saturated gradient wash floods behind a blurred input, cursor glides to **Build** and clicks (about 7.5-8 s).
- 9-14 s: chat UI, Google Sheets chip, "I've initiated the Google Sheets setup" types out; gradient glow lives only as a floor glow at the bottom edge.
- 14-19 s: card "Spreadsheets on autopilot" and a white **Sounds great, continue** pill; cursor click; the card tilts away in 3D, then a big "Let's do it" bubble with the cursor.
- 20-29 s: OAuth sheets slide in (sign-in card, Google consent), then the finished expense app appears over the glow.
- 29-33 s: "Try it today" blur-in, `ai.studio/build` in blue.
Camera/motion: depth blur on non-focus layers, 3D tilt on cards, cursor with soft ease and a small ripple on click.
Steal: **dark UI cards on a black stage with one coloured glow**; cursor-driven action sequence; giant single-phrase closer.
Read first: `ov1_01`, m12 around 5-9 s.

## v03 holo (`examples/videos/v03-holo.mp4`)
3840x2160, 30 fps, 44.6 s, 5 cuts. White canvas, pink/orange/blue liquid-gradient glass type, photo cut-outs, a white mascot. Maximalist brand film for an AI CMO.
- 0-3 s: "You" in liquid gradient type with strip-mask reveal, "You built something" in a pill; confetti dot burst.
- 3-7 s: "A business" over a hand holding a phone with floating app icons; "An idea / Worth knowing about" with photo cut-outs floating around the text.
- 7-12 s: giant "Now" type warps in; a gradient orb with country pins rotates; "Meet" then logo lockup `holo` at about 11 s.
- 12-16 s: warm gradient bg, domain pill types `domain.com`, jetpack mascot flies out of it with a smoke trail.
- 16-28 s: service list "Ads / Socials / Emails / SEO": one word highlights with a bullet, a matching generated asset card enters on the right (bottle ad, Instagram profile, email list, Google result); then an **Autopilot** toggle flips on over a collage.
- 28-36 s: task ticker ("Reading Slack", "Looking up Trends", "Drafting Newsletters"...), UGC collage "Generating", phone on paper, "Chief Marketing Officer" word swap.
- 36-44 s: counter "45 706$" over rising bars, then `tryholo.ai` held about 8 s.
Camera/motion: warps and elastic overshoot on type, blur-stripe reveals, collage scatter then converge, mascot parallax.
Steal: a **list whose highlight steps through items while each item's output card swaps in**; toggle as a payoff; mascot as continuity device.
Read first: `ov1_01`, m12 at 0-3.5 s for liquid type, 13-16 s for the mascot.

## v04 vantae (`examples/videos/v04-vantae.mp4`)
720x720 (1:1), 30 fps, 18.6 s, 0 cuts. Blue-to-white gradient, hand cursor, pill prompt box. **The screen shows the editor's SFX track along the bottom** (clip names such as Granular Ripple, Confirm Bubble, Modern Click, Long Whoosh, UI Click 2, Soft whoosh, Airy Reveal, Button press UI, Change beam, Cold Whoosh), with a playhead. Good evidence of how sound is laid out per beat.
- 0-3 s: "Have an idea?" types on the gradient; a landscape photo zooms in as the stage.
- 4-7 s: prompt pill "Create a mood board for inspired interior"; hand cursor presses the arrow button.
- 7-9 s: pixel-mosaic tiles wipe to a photo collage.
- 9-13 s: second prompt "expand this image & keep the 70s theme", blue orb click ripple.
- 13-15 s: image resolves to a warm interior with the product name "Vantae" over it; 15-18.6 s: "Vantae" wordmark on the gradient.
Motion: short ease-out slides, SFX hit on every state change, one hand cursor path per prompt.
Steal: **one SFX per visible event**, placed on the same frame (see paper 2 on sound). Square canvas composition.
Read first: `ov1_01` (SFX strip is legible in tiles), m12 around 4-7.5 s.

## v05 design-to-code (`examples/videos/v05-design-to-code.mp4`)
1280x720, 60 fps, 35 s, 6 cuts (all inside the pixel-dissolve moments). Off-white, mono type, one pale-blue highlight chip as the accent, blue pixel-block wipes.
- 0-4 s: "Your agent / Gets your design. / Ships something else. / Every." (each a new line, the last in giant bold black).
- 4-5 s: blue pixel-dissolve wipe; 5-8 s: "Introducing `design-to-code`" typed into a blue highlight chip, ends with `</>`.
- 9-12 s: "For [Factory AI] / [Gemini CLI] / And every [agent]." chip text swaps.
- 12-15 s: "From a screenshot. / a Figma frame. / live URL." with a matching source image.
- 16-19 s: "It renders its own build / Compares it to your design (red diff boxes) / Fixes every difference."
- 19-23 s: "Down to the last pixel." beside a terminal where check lines tick in.
- 23-29 s: "6 sites. One prompt each." result thumbnails cycle (5 per 6 s).
- 29-31 s: diagram "Your agent -> design-to-code", "One skill. Every agent."; 31 s pixel wipe; 32-35 s install card `npx skills add ...`.
Motion: hard-cut-quality swaps with 6-frame fades, highlight chip is the recurring motif, chip text types and re-types.
Steal: the **one repeating device** (highlight chip + short sentence + visual proof) that keeps a feature video from reading as a list. Best "narrative thread" example.
Read first: `ov1_01`, m12 around 3.5-6 s for the pixel dissolve.

## v06 base44 (`examples/videos/v06-base44.mp4`)
1280x720, ~24 fps, 50.1 s, **39 hard cuts** (fastest of the set; many are rapid photo/UI flashes at 8, 17-18 s). Light neutral base, stock photography of makers, watercolour and paper textures, dark UI inserts.
- Repeating unit (4x): prompt box types an app idea ("daily outfits", "gamified piano app", "robotic arm controller", "mood board") -> generated app UI -> photo of a real person using it -> collage of results. About 8-9 s per unit.
- 0-8 s: "Build an app" with watercolour swirl, "With your name on it" photo grid, Base44 logo.
- 8-12 s: "Build" / "daily" giant type, outfit prompt; 16 s giant glyph "p" as a hard-cut accent.
- 32-37 s: stat "47,200 weekly active users" over a collage, hand clicks an orange upload button.
- 39-44 s: "The security scan came back clean. You're ready to launch." then **Publish** click; 45-50 s: "Build it today" over the pianist photo.
Motion: constant swap rate of about 1 change per 1.2 s, type scale jumps, collage pop-ins.
Steal: **repeatable unit structure** (prompt -> UI -> person -> proof). Warning: heavy on stock imagery, only copy it if real photos are supplied.
Read first: `ov1_01`, m12 at 7.5-9 s.

## v07 humera (`examples/videos/v07-humera.mp4`)
1280x720, 60 fps, 40 s, 0 cuts but heavy in-scene change. White ground, navy and teal, red only for failure ("GONE!", failed payment). Security product film: bots beat captchas.
- 0-4 s: logo glitch assembles, cursor enters; 4-8 s: "Select all images with boats" grid, cursor verify, "Please try again".
- 8-15 s: "humans here 33%" slams in sliding text, giant "33%", then the quote card ("...the humans got a mere 33 percent" - The Verge) fades up and out.
- 15-19 s: cart icon, checkout form, red "payment failed" bar.
- 19-25 s: avatar-icons scatter like particles, "GONE!" in red.
- 25-31 s: captcha cards stack, "I'm not a robot" checkbox, "INVISIBLE!" tilted type.
- 31-35 s: avatars row slides by as social proof; 36-40 s: logo with **Try Demo / Request Access** buttons.
Motion: type as image: giant number as the hero, scatter/converge particles, slide-through text blur.
Steal: **problem-first hook with a real stat**, big-number moment, red used once for pain.
Read first: `ov1_01`, m12 around 9-12.5 s.

## v08 raylight (`examples/videos/v08-raylight.mp4`)
1280x720, 60 fps, 32.4 s, 7 cuts. White and black alternation, blue accent, selection-box UI with labelled cursors ("Monica").
- 0-4 s: "better / product mockups / in real 3D / faster" with mockup frames flying in behind, blue selection boxes with name tags.
- 7-10 s: logo on a dark blue radial, then rainbow gradient wipe.
- 10-16 s: dark 3D scene, phone on a rock, "Lighting" slider moves and the screen content changes (live-edit proof).
- 16-22 s: blue 3D "R" letters, mockup collage on white with motion-blur wipe, collage converges.
- 22-24 s: **Share** button click; 24-26 s: chat pills "This is perfection!" / "The lighting looks sooo good".
- 26-32 s: "Made in Raylight", mark, `raylight.app`.
Motion: multi-cursor collaboration, fast whip/motion-blur transitions, dark/light alternation to reset attention.
Steal: **slider scrub as proof of control**, social-proof chat bubbles as the closing beat.
Read first: `ov1_01`, m12 around 10-13 s.

## v09 relay-ai (`examples/videos/v09-relay-ai.mp4`)
1280x720, 29.97 fps, 30.9 s, 7 cuts. Black stage with red-orange horizon glow, one orange accent, photographic prompt backdrop (tulips), orange flat-colour section.
- 0-4 s: "Build what you imagine" builds word by word ("Any product," orange then "any stack, any scale" white); 4-6 s: asterisk mark, "Relay AI".
- 6-12 s: prompt "Build me a stock trading & investment management platform." on a tulip photo, cursor sends; "Setting up your workspace... Workspace ready."; dashboard UI scrolls up; **Publish** click.
- 12-16 s: flip to white with italic orange "Build" then "Build what you imagine."
- 16-20 s: orange bg, collage of designs fly through; 19 s `=+[*` glyph; 20 s ring of model icons "Any model".
- 21-24 s: orange card "Build faster / 25x faster" (number counts);
- 23-27 s: "{ From task to the pull request }", GitHub **Open pull Request** button turns orange on click; 27 s "Give it the task".
- 28-31 s: logo, "Start a free trial now!" red gradient floor.
Motion: bracket/code glyph motif, colour flip (black -> white -> orange -> black) as scene reset, typed-then-clicked pattern.
Steal: **whole-frame background colour changes as chapter marks**; developer glyph motif.
Read first: `ov1_01`, m12 at 6-8.5 s.

## v10 phone-harness (`examples/videos/v10-phone-harness.mp4`)
1280x720, 60 fps, 19.55 s, 0 cuts. Off-white, soft shadows, red accent, claymorphic 3D mascot robot and phone. Developer tool (MCP server).
- 0-2 s: logo, "/ mcp" tag; 2-3 s: empty URL pill, `mcp.phone-harness.com/mcp` types in with sparks, keycaps **Cmd V** "Paste one URL".
- 5-7 s: pill fans red lines out to client logos (Claude, Cursor, Codex, Copilot...), cursor clicks the red connect button.
- 7-8 s: robot and phone slide in, connected by a red line with a node.
- 8-13 s: phone screen cycles Home -> Messages -> typing keyboard -> Maps route -> Shop; caption swaps "Your agent uses a phone like a human. / Tap. Swipe. / Tap. Swipe. Type. / In any app." with the cursor visible on screen.
- 13-14.5 s: phone blanks to the red mark; 14.5-19.5 s: logo lockup + URL, final gentle shrink.
Motion: smooth glide, small overshoot on the mascot, caption builds additively (same sentence gains a word).
Steal: **one-line additive caption** and a single how-it-works diagram; shortest complete product story (about 20 s).
Read first: `ov1_01`, m12 at 5-7.5 s.

## v11 elevenlabs-architect (`examples/videos/v11-elevenlabs-architect.mp4`)
998x720, 25 fps, 67.2 s, 7 cuts. Captured inside an editor UI: a chapter timeline strip along the bottom (Intro, Demos, Features, Build, Outro) with a playhead. Soft warm-grey ground, aubergine/rose/blue gradient fields, portraits, white UI cards. Long-form product film for a voice agent builder.
- 0-9 s Intro: pause icon, "Your agents" with two dots and a moving gradient tile, "IIEleven Agents Architect" wordmark.
- 9-30 s Demos: "Customer support agent" prompt input, node-graph flow, Reject / **Approve** cursor decision, portrait of a caller, photo tiles of people on calls, dark "Scanning conversations..." scene.
- 30-48 s Features: "Proposals" table, tiled dark/light grid transitions, prompt box on a magenta gradient with file chips dropping in one by one ("I need an agent that can set appointments and answer questions. See..."), then settings screens (agent language, LLM, system prompt).
- 48-67 s Build/Outro: "to the standards you set", "For Real Customers", photo mosaic, "Connect Architect to [Claude | Claude Code | Grok Bot | ChatGPT]" with a gradient per word, "Improve your agents" orb, "Elevate your customer experiences", final wordmark.
Motion: grid tile transitions, slow gradient drift, in-place text swap (word replaced, line stays still).
Steal: **chapter structure** for 60 s+ films and the in-line word swap with a gradient behind each variant. Capture UI is not part of the style: ignore the timeline strip.
Read first: `ov1_01`, `ov1_02`, m12 at 12-15 s.

## v12 code-into-feeling (`examples/videos/v12-code-into-feeling.mp4`)
960x720 (4:3), 24 fps, 20.4 s, 19 cuts. Hand-made craft look: warm paper grain and near-black alternating, pixel-art icons with 3D bevel, thermal-camera orange silhouettes, red thread lines, one red accent.
- 0-3 s: "how do you turn a few lines of code into a feeling?" types, a pen loop circles "lines of code"; blue ink blot blooms.
- 3-6 s: "you don't. / you give" over an orange heat-map head profile with an orbiting ring; pixelated blob morph.
- 6-12 s: pixel icons (terminal, film clap, heart, play) orbit a ring; keyword slots "code." (monitor) "motion." (chip) "feeling." (vinyl) each with a mini caption and glow.
- 13-17 s: icons scatter; "from your mind to every frame." beside an orange hand;
- 17-20 s: letters drift apart on paper.
Motion: stop-motion feel (24 fps, uneven timing), organic overlaps, mixed media. Most expressive reference in the library.
Steal: **texture and imperfection**, keyword-per-scene rhythm of about 1.5 s. Needs custom assets; not a template.
Read first: `ov1_01`, m12 at 3-6 s.

## v13 just-text-it (`examples/videos/v13-just-text-it.mp4`)
_Timing correction (checked on frames): the verb swap runs about 25-34 s, the blue flip about 34-36 s, "Just text it." on blue about 36-38 s, the lockup from about 38 s._
1920x1080, 30 fps, 41 s, 0 cuts. Cream background, black type, one iOS-blue accent (#1E7BFF-ish), notification and chat-bubble UI.
- 0-8 s: small type builds line by line: "Sorry to interrupt your appointment. Quick question. when did you last finish a set without checking your phone? who's answering while you work?" (tiny type, huge whitespace, tension).
- 8-14 s: lash-artist photo fills the frame, 3 to 4 stacked phone notifications drop onto it.
- 14-19 s: "Meet your new assistant. It lives in your [phone]." chat bubbles type.
- 19-31 s: **word-reel**: "works with any booking platform" (logos spin through), then "rebook clients. / fill cancellations. / answer DMs. / track orders. / sort your day." each verb swaps in place with its own mini UI card.
- 31-34 s: full-frame blue rectangle wipe, "Just text it." in white on blue; 34-41 s: lockup + tagline "The AI assistant for independent beauty pros."
Motion: type-led, slot-machine word swap, long calm holds, one colour flip as the climax.
Steal: **hook as a question that names the viewer's moment**; the verb-swap structure for multi-feature films. Best template for text-led storytelling.
Read first: `ov1_01`, m12 around 31-35 s.

## v14 context-dev (`examples/videos/v14-context-dev.mp4`)
1280x720, 30 fps, 19.8 s, 3 cuts. White, one royal-blue accent, blue halftone portraits, dot particles, mono UI.
- 0-3 s: halftone portrait grid behind a search pill "Founders of AI devtools companies with <200 emps"; one portrait zooms to the foreground.
- 4-8 s: profile card builds (Summary text, LinkedIn / X / Instagram rows with email `yahia@context.dev`, `/in/yahia-bak`), rows type.
- 8-11 s: grid of cards, cards shrink into a dot field, dots fly into a loose cloud.
- 12-15 s: "Describe who you need" -> "Get the people" with dots forming; 15-19.8 s: "People Search" and the Context.dev logo.
Motion: dot-matrix morphs, grid-to-cloud transforms, quick zooms.
Steal: **data shape morphs** (grid -> dots -> text) as transitions; the shortest complete problem/solution/brand film besides v15.
Read first: `ov1_01`, m12 at 8-12 s.

## v15 fontzz (`examples/videos/v15-fontzz.mp4`)
1280x720, 60 fps, 6.9 s, no audio track. Near-black #111, white type, one tiny square period "." that changes colour for each word.
- 0-1 s: "fontzz." the font itself changes every frame at about 12 fps (typeface roulette) while the dot cycles colour; 1-2 s: "36 fonts." held 1 s.
- 2-3.4 s: names in their own typefaces ("Plaza." "Diode." "Brioche." "Marquee." "Rewind." "Lustre.") at 6 per second, then a 6x6 grid grid-fills; 3.5 s: "Pebble. Beacon..." grid zoom.
- 4-5.5 s: "Free." then "Open source." (each about 1 s); 5.5-6.9 s: "fontzz.vercel.app".
Motion: pure kinetic typography, step-timed, no easing needed; every state is a clear pose.
Steal: **one-word-per-beat** rhythm, a single colour accent as a moving punctuation mark, grid fill as a "36 of them" proof. Shortest brief (7 s).
Read first: `m12_001` to `m12_007` (all of it, 1 s each).

---

## Cross-video patterns (use these as defaults)
1. **Hook in 0-3 s, a statement or a question in large type.** Every video does it, 12 of 15 with sentence-case type that builds word by word or char by char.
2. **Change interval**: a visible state change roughly every 0.7-1.5 s (v15, v06), 1.5-3 s for UI storytelling (v01, v02, v10), up to 4 s only for dense UI cards with a cursor.
3. **Cursor-driven interaction** appears in 11 of 15: type in a prompt/input, cursor moves, click, state changes, result card. Cursor is always visibly different from the UI (dark arrow or hand), with a click ripple or button press scale.
4. **One accent colour** (orange v09, red v10, blue v04/v08/v13/v14, lime/yellow gradient only in brand-led v02/v03). Everything else neutral.
5. **Closing beat**: logo lockup + URL or CTA pill, held 3-8 s, calm (v01 4 s, v03 8 s, v10 5 s, v13 7 s). Never rush the last frame, it is the poster.
6. **Transitions are mostly in-scene** (morph, blur-through, wipe in the brand colour, pixel dissolve, tile grid); hard cuts only in v06 and v12 which are deliberate fast-cut styles.
7. **Real content**: specific numbers and strings (284K impressions, 33%, 47,200 users, `mcp.phone-harness.com/mcp`). No lorem.
8. **Lengths**: 7, 19, 20, 20, 31, 32, 33, 35, 40, 41, 45, 50, 67, 67 s. Sweet spot 18-45 s; the 60 s+ ones use a chapter structure (v11) or a running story (v01).
9. **Format**: 13 of 15 are 16:9 (1280x720 to 4K), v04 is 1:1, v12 is 4:3.

## Cadence benchmark (measured with `tools/cadence.py`)
Seconds whose largest frame-to-frame change exceeds 1.0 on a 160x90 grey frame. Target for product/UI films: **at least 85%**.

| Video | Cadence | Note |
|---|---|---|
| v12 code-into-feeling | 100% | constant organic motion |
| v15 fontzz | 100% | 7 s |
| v06 base44 | 98% | 39 cuts |
| v09 relay-ai | 96% | |
| v02 google-ai-studio | 93% | |
| v01 okara-ai-cmo | 92% | dead seconds are the calm end hold |
| v07 humera | 89% | |
| v03 holo | 88% | |
| v08 raylight | 84% | |
| v10 phone-harness | 84% | |
| v14 context-dev | 84% | |
| v04 vantae | 77% | square, slow prompt typing |
| v05 design-to-code | 67% | text-led, small type changes under-register |
| v11 elevenlabs-architect | 65% | long form with holds |
| v13 just-text-it | 50% | tiny type, long calm holds (deliberate, text-led) |

Reading: the stage-and-UI films cluster at 84-100%. The low scores are text-led films where the change is small type; that is fine when it follows the examples (v13), so treat cadence as a hint, and the scene grammar failure test as the real check.
