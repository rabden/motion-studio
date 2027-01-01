# Check a Captioned Export (Sidecar SRT / WebVTT)

Use this check whenever a film ships a separate `.srt` or `.vtt` caption sidecar. For captions burned into the video, inspect rendered frames and playback at every target aspect ratio (`16:9`, `1:1`, `9:16`).

## 1. Check Cue Boundaries Against Cut Duration

Probe the delivered **video stream** duration and the matching caption sidecar packets with `ffprobe`:

```bash
ffprobe -v error -select_streams v:0 \
  -show_entries stream=duration,width,height,avg_frame_rate -of json out/film.mp4

ffprobe -v error \
  -show_entries packet=pts_time,duration_time -of json out/film.srt
```

- Every cue must start at `>= 0` and finish at `<= video_duration` (e.g., on a `4.000 s` cut, a cue at `1.450 s` with `2.450 s` duration ends at `3.900 s` — pass; `2.650 s` ends at `4.100 s` — fail).
- Trim, split at a speech boundary, or hold the final frame longer, then re-export and re-probe.
- If `ffprobe` omits `stream.duration`, verify exact frame count (`nb_frames` / `avg_frame_rate`) before approving the sidecar.
- Flag: empty sidecars, zero/negative durations, and unintended overlapping cues.

## 2. Accuracy & Layout Review

Timing checks do **not** verify transcription accuracy or visual placement:
- Play at target display size (including phone width) and check names, numbers, brand terms, and words straddling cuts.
- Review each aspect ratio independently for collisions with lower thirds, focal objects, or cropped edges.

## 3. Web Delivery & Reduced-Motion Static Fallback

When embedding an autoplaying video preview on a web page:
- Provide WebVTT (`.vtt`) and verify the `<track>` can be toggled on.
- Honor `prefers-reduced-motion: reduce` with a crisp poster still or short keyframe sequence preserving the message, plus a labeled button/link to the captioned, controllable player.

---

*Provenance: Adapted from CC0-1.0 `frankxai/awesome-motion-design-agent-skills` (`skills/remotion-video-agent/references/caption-delivery-check.md`, commit `6d32d3d3daff502debd74b9cf71b4643e7335bfe`).*
