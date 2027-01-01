# Muslim AI Browser — opening

The first 600 frames of the v16 timeline, rebuilt as a separate composition.
This does not require the original archive or its baked video. After installing
the packages and Remotion's browser, rendering uses only local media.

```sh
npm ci
npm run dev      # preview muslim-browser-opening in Remotion
npm run lint     # ESLint and TypeScript
npm run render   # 10 s, 1080p60, H.264 + stereo AAC, out/opening.mp4
```

Use Node 22.13+ or 24+. For Remocn Studio, open this folder. Edit the title,
device and stage in `src/videos/muslim-browser-opening/Opening.tsx`, browser in
`Browser.tsx`, travel posts in `Feed.tsx`, camera and scroll stops in `camera.ts`.
`cues.json` is the actual playback list, in global frames. Mute `opening.wav`
when inserting picture and effects into a timeline that already has the v16
master. The last frame here is 599, not the first frame of the next sequence.

## Media and permissions

- `home.jpg` and the layout of the browser are from the supplied v16 project.
  `opening.wav` is its first ten seconds of mixed Bangla narration and sound,
  cut without retiming, peak limited at 48 kHz. No new music.
- `fonts/InterDisplay-*.otf` are the original four weights from v16, distributed
  under the included SIL OFL 1.1. The title uses remocn `soft-blur-in`.
- `ferry-friends`, `amalfi-lemon`, `alpine-trail` and the three matching avatar
  crops are original generated demo imagery. Only pre-masked photographs enter
  the project. Keep this invariant when replacing posts. Accounts, captions and
  counts are illustrative; this is not a recording of a live Facebook session.
- The five MP3 effects in `public/` are verified CC0 entries in the studio
  catalog, from Soundza (`assets/audio/sfx/{transition,ui}`). Social marks are
  shown solely to identify the interfaces in the demonstration.
- Confirm permission for supplied assets and brand use before paid publication.
  [Remotion license terms](https://remotion.dev/license) apply to the renderer.
