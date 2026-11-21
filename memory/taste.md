# Ring's taste and working rules (read before every film; add new notes here)

From the markview film reviews (2026-11-05/06). Each one cost a rebuild.

- The examples are everything. A fixed layout (caption column left, app window right, repeated per feature) is "boring, generic, ugly". Change the focal point and composition every beat.
- Motion should look cool and tempting to try. It does not need to replicate the app UI exactly. Build interactive scenes as coded mockups, not animated screenshots.
- Never caption a feature the viewer just watched happen. Replace explainer captions with a visual payoff (full-bleed living picture, dive to black).
- No click ripples. The cursor bounces as if clicking.
- No tutorial-style demos (step-by-step UI proof with guides and caption chips). The markview Ctrl+E demo became a font swap on the product name (example v15).
- Settings scenes have no text: the product changing is the message (accent scene = zoomed page + accent blobs).
- Clean closers: wordmark centred, one line under it. No command line, no platform footer, no icon beside the name.
- When a scene is rejected, bring a completely different idea, not a polished version of the same one.
- Ring reviews at 12-24 fps frame by frame and catches sub-frame jumps (a word flying to a tab label that drifts then snaps). Check every seam at 24 fps before showing anything (`tools/seam-strip.sh`).
- Ring batches notes: edit the source only and re-render only when Ring says "do it" / "build it".
- Ring liked it when four critics (craft, story, transitions, pacing/music) reviewed a cut; that is now Gate 5.
