# Muslim AI Browser — opening

The first two chapters of the v16 timeline, rebuilt as separate compositions.
`muslim-browser-opening` is the first 10 seconds. `muslim-browser-ears` picks
up on the same phone at frame 0 and runs the next 21.8 seconds: the eyes line,
then one switch that removes the music from a YouTube video.
This does not require the original archive or its baked video. After installing
the packages and Remotion's browser, rendering uses only local media.

```sh
npm ci
npm run dev      # preview muslim-browser-opening in Remotion
npm run lint     # ESLint and TypeScript
npm run render   # 10 s, 1080p60, H.264 + stereo AAC, out/opening.mp4
npx remotion render muslim-browser-ears out/ears.mp4 --gl=angle --scale=1.5 --crf=15 --audio-bitrate=256k
```

Use Node 22.13+ or 24+. For Remocn Studio, open this folder. Edit the title,
device and stage in `src/videos/muslim-browser-opening/Opening.tsx`, browser in
`Browser.tsx`, travel posts in `Feed.tsx`, camera and scroll stops in `camera.ts`.
`cues.json` is the actual playback list, in global frames. Mute `opening.wav`
when inserting picture and effects into a timeline that already has the v16
master. The last frame of the opening is 599. The ears chapter starts on that
same pose, frame 0 of `muslim-browser-ears`. Its camera lives in
`src/videos/muslim-browser-ears/camera.ts`, the YouTube page and browser menu
in `YouTube.tsx`, and its playback list in `src/videos/muslim-browser-ears/cues.json`.

## Media and permissions

- `home.jpg` and the layout of the browser are from the supplied v16 project.
  `opening.wav` is its first ten seconds of mixed Bangla narration and sound,
  cut without retiming, peak limited at 48 kHz. No new music.
- `fonts/InterDisplay-*.otf` are the original four weights from v16, distributed
  under the included SIL OFL 1.1. The title uses remocn `soft-blur-in`.
- `ferry-friends`, `amalfi-lemon`, `alpine-trail`, `pier-evening`,
  `nasheed-stage`, `istanbul-tea` and the matching avatar crops are original generated demo
  imagery. Only pre-masked photographs enter the project. Keep this invariant
  when replacing posts. Accounts, captions, video titles and counts are
  illustrative; this is not a recording of a live Facebook or YouTube session.
- `chapter-ears.wav` is the master mix from 10.00 s to 31.80 s, cut without
  retiming, brought to about −14 LUFS and peak limited at 48 kHz. The chapter uses the same five verified
  CC0 effects as the opening. The YouTube page, captions and browser menu are
  drawn, not screen recordings.
- The five MP3 effects in `public/` are verified CC0 entries in the studio
  catalog, from Soundza (`assets/audio/sfx/{transition,ui}`). Social marks are
  shown solely to identify the interfaces in the demonstration.
- Confirm permission for supplied assets and brand use before paid publication.
  [Remotion license terms](https://remotion.dev/license) apply to the renderer.
