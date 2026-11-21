---

title: "How to Sell Launch Videos With Opus 5.5: The Full Playbook From One Feature to a Paid Clip"

source: https://x.com/Asteri_eth/article/2109983305034563817

author: Asteri (@Asteri_eth)

published: 2026-10-13T12:23:16.000Z
---

# How to Sell Launch Videos With Opus 5.5: The Full Playbook From One Feature to a Paid Clip

![Image](https://pbs.twimg.com/media/HUgazTEWoAAWrk4?format=jpg&name=large)

TONY DINH PAID OVER $1,000 FOR A LAUNCH VIDEO A YEAR AGO. LAST MONTH HE MADE ONE WITH OPUS 5.5 IN UNDER 30 MINUTES

> Sep 26

>

> Holy shit. Just 1 year ago, I paid ~$1,000+ for a video like this. Now I made this with Opus 5.5 in less than 30 minutes

that post went around because it put a price on the trend. two weeks of the timeline was showreels, music videos and history films rendered from code. most of them were made to impress other builders.

the money is somewhere quieter. every week a developer ships a feature and has nothing to show it with except a screenshot. a 20-second clip of that one feature working is something they'll actually pay for.

this playbook is about building that clip on purpose, and selling it.

the method in one line: every moment of the clip gets a frame number before anything renders. the card lands on frame 42. the button press registers on 195. the result is readable by 234. the logo cuts in on 420.

once a clip is written like that, a client's "the cursor feels off" turns into one edit on three frames, and your one included revision stays one revision.

10 steps, in 4 parts:

- part 1, the product: what you're selling
- part 2, before any code: setup, reference, timeline, brief
- part 3, build and review: stills, scoped edits, sound, export
- part 4, selling it: sample, offer, buyer, production

copy what you need. the prompts and commands are all in here.

# PART 1 · THE PRODUCT

1. **PICK ONE FEATURE AND 600 FRAMES**

the Launch Clip is deliberately small:

- one feature, one action, one result
- 20 seconds, 1080x1080, 30 fps = 600 frames
- three scenes: opening, product, closing
- one cover image from an approved frame
- one revision round for timing, copy and sound

![Image](https://pbs.twimg.com/media/HUgcd5tXoAEvguj?format=jpg&name=large)

why one feature: a viewer can follow one action in 20 seconds. three features in 20 seconds is a slideshow.

why square: it sits well in a launch post and on a product page. other formats get quoted separately, so the first job stays small enough to finish.

the example used through this whole guide is an export feature: a filled report, the cursor clicks Export, the finished file appears and stays on screen long enough to read its name.

# PART 2 · BEFORE ANY CODE

**1. SET UP THE PROJECT**

you need Node.js, Claude Code, FFmpeg and FFprobe. for client work i'd use Remotion: React components, a live preview, and reusable pieces for the next client.

```bash
npx create-video --yes --blank launch-video
cd launch-video
npx remotion skills add
npm run dev
```

the skills command installs Remotion's own guidance for coding agents. pick Claude Code in the installer, then in a second terminal in the same folder:

```text
claude --model claude-opus-5-5
```

folders:

- public/ for the client's logo, screens, font, audio
- reference.mp4 for the clip you're learning from
- BRIEF.md for the brief
- frames/ for reference frames, out/ for stills and previews

one rule before anything moves: every value comes from useCurrentFrame(). no CSS transitions running on their own clock, no unseeded randomness. frame 195 has to look the same after the tenth re-render, or frame-numbered feedback stops working.

**2. GIVE THE REFERENCE ONE JOB**

pick a reference for one thing only: how a card lands, how a transition keeps the product in view, how a cursor makes a result obvious. you're borrowing timing decisions. layout, copy and product stay yours.

pull an overview, two frames per second:

```bash
ffmpeg -i reference.mp4 -vf "fps=2,scale=960:-2" frames/ref-%04d.jpg
```

then ask Opus to measure the moments that matter:

```plaintext
Analyze the main product reveal in reference.mp4.
Report its dimensions, frame rate, and duration first.
Extract overview images, then consecutive frames around the entrance and landing.

Save REFERENCE.md with:
timestamps and frame numbers for entrance, landing, hold, and cut
bounding boxes of the main object at start and at landing
direction, duration, scale change, opacity change, any overshoot
the order the product, headline, and labels appear
how long the result stays readable

Label measured values, visual estimates, and creative proposals separately.
For anything uncertain, name the frames needed to check it.

Then propose one original export-demo shot using our assets.
List missing assets and open questions. Return the plan before writing code.
```

![Image](https://pbs.twimg.com/media/HUgkW1tXwAA6DCH?format=jpg&name=large)

the "measured vs estimated" split matters because Claude's spatial estimates are approximate. if it says the button sits at x612, check it against the frame before it goes into the brief.

and label frame rates. a half-second move is 15 frames at 30 fps and 30 frames in a 60 fps reference.

**3. WRITE THE SHOT AS AN EVENT**

a product shot needs something the viewer can follow:

starting state -> cursor on the action -> press -> result -> hold

here it is on the clock, 30 fps:

```plaintext
1.4s   frame 42    card settled
4.0s   frame 120   product scene starts
5.0s   frame 150   cursor starts toward Export
6.0s   frame 180   cursor on the button
6.5s   frame 195   press registers
7.0s   frame 210   finished file appears
7.8s   frame 234   result label fully readable
14.0s  frame 420   closing card
```

![Image](https://pbs.twimg.com/media/HUglDRKWoAAiv_r?format=jpg&name=large)

these are starting values. play it at normal speed, stretch whatever feels rushed, trim whatever feels empty.

count the reading window from the moment words are legible. 8 frames at 30 fps is 0.27 seconds. read the label out loud at normal speed. if the hold ends before you do, it's too short.

**4. PUT FIVE DECISIONS IN ONE BRIEF**

BRIEF.md holds everything the clip depends on, so a revision touches one file:

```plaintext
GOAL
Show how [product] exports a finished report.
Viewer: [who uses this feature].
Opening copy: [outcome, max 8 words]. Closing copy: [one action + where].

DELIVERY
Composition "Launch", 1080x1080, 30 fps, 600 frames. Global, inclusive frames.
Assets in public/. Check dimensions and font loading before building.
Ask for any missing or illegible screen before continuing.

LAYOUT
Origin top-left, pixels. Background #101318, text #F5F7FA, accent #8AD8B0.
64px outer margin. Headline box x96 y112 w888, 64px font, max 2 lines.
Product card x120 y350 w840 h480, radius 24.
Layer order: background, card, product, cursor, headline.

TIMELINE
0-18: headline in (y offset 24 -> 0, opacity 0 -> 1)
18-42: card in (y offset 60 -> 0, opacity 0 -> 1), cubic ease-out, clamped
150-180: cursor to the measured button anchor, path clear of text
195: press, cursor scale 1 -> 0.92 -> 1 by 201, button responds
210: exported file appears, fully revealed by 234, still through 419
420: logo + closing copy, fade 420-438, hold to 599

REVIEW
Drive everything from useCurrentFrame. Expose timing and layout as constants.
Build the opening only. Render stills at 0, 18, 42, 60, 119 plus a preview.
Report changed files and open issues. Wait for my feedback.
```

![Image](https://pbs.twimg.com/media/HUglUPIWoAAHeZO?format=jpg&name=large)

the last line is the important one. the agent builds one scene and stops.

before the motion pass, test the layout with the longest headline the client might use, in the real font. if it wraps to three lines, shorten it, widen the box, or move the extra line into its own shot. a long product name at the end gets the same check.

# PART 3 · BUILD AND REVIEW

1. REVIEW THREE STILLS BEFORE ANY PLAYBACK

```bash
npx remotion still Launch out/opening.png --frame=60
npx remotion still Launch out/product.png --frame=240
npx remotion still Launch out/closing.png --frame=540
```

![Image](https://pbs.twimg.com/media/HUglnoSW4AA4oJo?format=jpg&name=large)

four questions per still:

- is the main text readable?
- is the product result visible?
- is anything cropped or overlapping?
- does the closing action have room?

stills catch layout. motion problems sit at the cuts, so render only the boundary:

```bash
npx remotion render Launch out/transition.mp4 --frames=90-149 --codec=h264
```

Opus reads images, so it can open the stills and report what's wrong before you look. a clipped label or text touching the card it will usually catch. a frame that passes every check and still feels off is your call.

**2. EDIT BY FRAME, NEVER BY FEELING**

every correction gets four fields: where, what's wrong, what changes, what stays fixed.

```plaintext
Revise the Launch composition using BRIEF.md.
Defect: the cursor overlaps the result label at global frame 210.

Change only the cursor's post-press path:
start leaving at 204, reach rest by 210,
rest inside the card with 24px clearance from the result label,
path stays clear of the label the whole way.
Keep the press at 195, reveal at 210, card geometry, copy, and audio cues.
Hold the cursor still through 419.

Render stills at 195, 210, 222, 240 and a preview of 180-249.
Report the new path coordinates and output files.
```

![Image](https://pbs.twimg.com/media/HUgmHyfWgAAmLQk?format=jpg&name=large)

"what stays fixed" is the field people skip, and it's the one that stops the agent from improving three other things while it's in there.

fix in this order: missing info and unreadable text, then timing, then visual detail.

for a second opinion, open a fresh session with the brief, the stills and the reference frames, and ask for up to five frame-specific corrections. the session that built the clip shouldn't grade it.

and expect rounds. Mable Joseph was open that her 45-second watercolor short took 163 model calls and close to seven hours. that's normal for work you'd put your name on.

> Sep 25

>

> I made a 45-second hand-painted animated short-film with Opus 5.5 No animation software. Every brushstroke, watercolour wash and sound effect is generated in code. Does Opus 5.5 absolutely cook in one shot, not really ? It's good but still needs a good supporting project. The

one trap: scene-local frames. frame 30 inside a sequence that starts at 120 is global frame 150. always say which one you mean.

**3. PUT SOUND ON THE SAME FRAMES**

```plaintext
BUTTON PRESS    frame 195   click transient
RESULT REVEAL   frame 210   reveal accent
CLOSING HOLD    frame 438   music settles
```

![Image](https://pbs.twimg.com/media/HUgmsX8XoAAeUEH?format=jpg&name=large)

most sound files start with a soft lead-in, so the hit isn't at 0:00. find it on the waveform and offset the clip so the hit lands on the frame. keep music and effects on separate tracks so each one moves on its own.

then listen on headphones and on a phone speaker. a click that's perfect on headphones can vanish on a phone.

**4. EXPORT AND VERIFY**

```bash
npx remotion render Launch out/launch.mp4 --codec=h264
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,avg_frame_rate,duration -of json out/launch.mp4
```

you want 1080x1080, 30/1, about 20 seconds. watch the file once at normal speed: first message, product action, ending.

keep the approved render together with its brief, timeline and cue list. the entrance, cursor and text components go into a folder for the next client. the second clip should start from there.

# PART 4 · SELLING IT

1. SAMPLE, OFFER, BUYER

build the sample first. your own product, or one whose owner agreed. put the export next to its three stills so a buyer sees both the motion and the decisions behind it. time the whole job, asset prep and feedback included.

then the offer:

```plaintext
Launch Clip | $150 pilot

Send your product screens, logo, and the feature you're launching.
I'll turn one product action into a 20-second launch video.

Includes: a short script for approval, a square MP4, one cover image,
one revision round within the approved script and visual direction.

Delivery date agreed after I review your assets.
Extra formats, scenes, and source files quoted separately.
```

$150 is a pilot number to test against your hours and real feedback. Tony's $1,000+ tells you where the ceiling was a year ago. your sample and your turnaround decide where you land.

this is already being sold. achxvi posted a 38-second product film he says took 45 minutes, and in the replies offered the same thing as a service: music, a mascot in any style, product features, an offer at the end, any language, up to three edits.

> Sep 27

>

> Opus 5.5 did this in 45 minutes It's INSANE

time claims in these posts are self-reported, and one reply under his asked why another post said 15 minutes. use them as proof of demand, and quote buyers your own measured time.

finding the buyer: someone with a working feature and a release date. pick the one action their users need to understand and pitch that exact clip: "your export feature could be the whole 20 seconds."

![Image](https://pbs.twimg.com/media/HUgnT3dWwAAxMEE?format=jpg&name=large)

production runs on the same frames you built with:

- agree on script, assets, deadline, payment, revision scope, usage, and whether it goes in your portfolio
- send three stills for direction approval
- send the moving preview
- collect feedback as frame numbers
- deliver the MP4 and the cover

## THE LICENSE PART NOBODY READS

Remotion is free for individuals and companies of up to 3 people, commercial use included. 4+ people need a company license.

for client work, one detail: when teams or companies collaborate, Remotion counts the combined headcount. a job inside a bigger client's team can push you over. read the license FAQ before the first paid clip.

## THE PRICE IS IN THE FRAMES

everyone saw the one-prompt clips. the clip a developer pays for is calmer: one feature, one press, one result held long enough to read.

write it as frame numbers, review it as three stills, fix it as scoped edits, and the 20 seconds become something you can deliver every week.

save this so you have it when the first client says yes.

## SOURCES

- Anthropic, "Introducing Claude Opus 5.5" (22 Sep 2026) <https://www.anthropic.com/claude-opus-5-5>
- Remotion, fundamentals <https://www.remotion.dev/docs/the-fundamentals>
- Remotion, rendering stills <https://www.remotion.dev/docs/cli/still>
- Remotion, license FAQ <https://www.remotion.dev/docs/license/faq>
- Tony Dinh on the $1,000 launch video <https://x.com/tdinh_me/status/2103703135902740699>
- achxvi, 38-second product film and service offer <https://x.com/achxvi/status/2104014659615392078>

Bookmark this for the night your loop tries to commit a secret.

Follow [@Asteri_eth](https://x.com/@Asteri_eth) for more local AI setups that actually run.
