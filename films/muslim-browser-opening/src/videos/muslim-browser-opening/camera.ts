import { Easing, interpolate } from "remotion";
import { shortcut } from "./Browser";

const move = Easing.bezier(0.65, 0, 0.22, 1);
export const ramp = (f: number, start: number, end: number, easing = move) =>
  interpolate(f, [start, end], [0, 1], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const mix = (a: number, b: number, progress: number) =>
  a + (b - a) * progress;
export const screen = { width: 388, height: 838 };
export const center = { x: screen.width / 2, y: screen.height / 2 };

// Both scroll distances are derived from the actual rows, in screen pixels.
export const feedLayout = {
  masthead: 96,
  gutter: 8,
  byline: 62,
  caption: 31,
  photo: 218,
  stats: 38,
  actions: 43,
  get focalY() {
    return (
      36 +
      52 +
      this.masthead +
      this.gutter +
      this.byline +
      this.caption +
      this.photo / 2
    );
  },
  get stride() {
    return (
      this.gutter +
      this.byline +
      this.caption +
      this.photo +
      this.stats +
      this.actions
    );
  },
};

// The opening window and phone share one wallpaper and one projection.
export function windowAt(f: number) {
  const open = ramp(f, 61, 94, Easing.bezier(0.28, 0.86, 0.31, 1));
  const expand = ramp(f, 109, 149, Easing.bezier(0.73, 0, 0.3, 1));
  const w = 168 * open + 1216 * expand;
  return { w, h: 98 * open + 706 * expand, open, expand };
}

export function cameraAt(f: number) {
  const { w, expand } = windowAt(f);
  const reveal = ramp(f, 149, 181, Easing.bezier(0.48, 0.02, 0.18, 1));
  const glide = ramp(f, 151, 237, Easing.inOut(Easing.sin));
  const zoom = ramp(f, 204, 239);
  const press =
    1 -
    0.15 * ramp(f, 241, 247) +
    0.2 * ramp(f, 247, 252) -
    0.05 * ramp(f, 252, 260);
  const aperture = ramp(f, 250, 254, Easing.out(Easing.quad));
  const launch = ramp(f, 251, 271, Easing.bezier(0.48, 0, 0.25, 1));
  // Fill the lens with the centre of the photo before pulling out to the pair.
  const dive = ramp(f, 251, 259, Easing.inOut(Easing.sin));
  const pair = ramp(f, 259, 278, Easing.bezier(0.4, 0, 0.16, 1));
  const push = ramp(f, 263, 328, Easing.inOut(Easing.sin));
  const read = ramp(f, 315, 359, Easing.bezier(0.57, 0.01, 0.18, 1));
  const approach = ramp(f, 361, 417, Easing.inOut(Easing.sin));
  const swipe = Easing.bezier(0.34, 0, 0.14, 1);
  const coast = ramp(f, 415, 456, swipe);
  const alps = ramp(f, 492, 522, swipe);
  const tilt = ramp(f, 413, 489, Easing.inOut(Easing.sin));
  const leave = ramp(f, 552, 595, Easing.bezier(0.55, 0, 0.15, 1));
  const scroll = (coast + alps) * feedLayout.stride;
  const homeScale = mix(Math.max(0.5, w / 358), 0.74, reveal) + 4.65 * zoom;
  const photoScale = mix(homeScale + 1.2 * dive, 3.64, pair) - 0.25 * push;
  // Land between rows: masthead through actions on the ferry, just the
  // caption and reactions on the coast, then the complete hiking post.
  const ferryScale = mix(photoScale, 1.42 + 0.014 * approach, read);
  const feedScale = mix(mix(ferryScale, 2.38, coast), 1.825, alps);
  const ferryY = mix(feedLayout.focalY, 339 - approach, read);
  const feedY = mix(mix(ferryY, feedLayout.focalY, coast), 389, alps);
  return {
    shift: 32 * (1 - expand),
    x: mix(center.x, shortcut.x + 16, zoom * (1 - launch)),
    y: mix(
      mix(439, center.y, reveal) + (shortcut.y - 10 - center.y) * zoom,
      mix(feedY, center.y, leave),
      launch,
    ),
    scale: mix(feedScale, 0.735, leave),
    roll: mix(
      (-7 + 10 * glide) * reveal,
      (-0.8 + 0.85 * push - 1.05 * read + 3 * tilt - 3 * alps) * (1 - leave),
      launch,
    ),
    yaw: mix(
      (-21 + 32 * glide) * reveal,
      (1 - 6 * read + 12 * tilt - 11 * alps) * (1 - leave),
      launch,
    ),
    pitch: mix(
      (5 - 12 * glide) * reveal,
      (2 * read - 6 * coast + 6 * alps) * (1 - leave),
      launch,
    ),
    press,
    aperture,
    launch,
    scroll,
  };
}
