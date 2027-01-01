import { Easing } from "remotion";
import { center, feedLayout, mix, ramp } from "../muslim-browser-opening/camera";

const swipe = Easing.bezier(0.34, 0, 0.14, 1);

// Local frame 0 is the opening's last frame: upright phone, Alps post, scroll 800.
export const handoffScroll = feedLayout.stride * 2;

// Fourth post sits under the Alps comments. Measured from the feed rows.
// Alps comments, then the harbor byline, caption and photo.
export const harborScroll = handoffScroll + 430;

// Voice, local frames: "Now listen" 548, "you open a video" 605,
// "background track" 732, "One switch" 857, "strips the music" 896,
// "leaves the voice untouched" 1052–1130.
export const watchFrom = 708;
export const homeFrom = 600;

export function earsAt(f: number) {
  const dive = ramp(f, 36, 92, Easing.bezier(0.5, 0, 0.2, 1));
  const coast = ramp(f, 108, 196, swipe);
  const macro = ramp(f, 228, 292, Easing.bezier(0.55, 0, 0.18, 1));
  const back = ramp(f, 338, 404, Easing.bezier(0.45, 0, 0.16, 1));
  const drift = ramp(f, 404, 468, Easing.inOut(Easing.sin));
  const watchDrift = ramp(f, 756, 812, Easing.inOut(Easing.sin));
  // Pull back far enough that the menu control is on screen before it is pressed.
  const showNav = ramp(f, 812, 846, Easing.bezier(0.45, 0, 0.16, 1));
  const leave = ramp(f, 468, 532, Easing.bezier(0.62, 0, 0.2, 1));
  // Home grid holds through 0.60s before the travel, so the returning phone can be read.
  const toTube = ramp(f, 636, 682);
  const tubePress =
    1 -
    0.2 * ramp(f, 684, 692) +
    0.24 * ramp(f, 692, 700) -
    0.04 * ramp(f, 700, 706);
  const page = ramp(f, 708, 756, Easing.bezier(0.42, 0, 0.16, 1));
  const menuPress =
    1 -
    0.16 * ramp(f, 848, 854) +
    0.2 * ramp(f, 854, 860) -
    0.04 * ramp(f, 860, 868);
  const sheet = ramp(f, 856, 894, Easing.bezier(0.3, 0.8, 0.3, 1));
  const toSwitch = ramp(f, 890, 922, Easing.bezier(0.5, 0, 0.18, 1));
  const flip = ramp(f, 922, 940, Easing.bezier(0.2, 0.9, 0.2, 1));
  // Hold the on switch for half a second, then drop the sheet so the cleared
  // player is readable before "leaves the voice untouched".
  const release = ramp(f, 970, 1018, Easing.bezier(0.45, 0, 0.16, 1));
  const endPush = ramp(f, 1018, 1280, Easing.inOut(Easing.sin));

  const scroll = mix(handoffScroll, harborScroll, coast);
  const feedScale = mix(mix(0.735, 1.22, dive), 1.34, coast);
  const macroScale = mix(feedScale, 2.35, macro);
  const readScale = mix(macroScale, 1.28, back);
  const settleScale = mix(readScale, 1.08, drift);
  const feedY = mix(mix(center.y, 400, dive), 455, coast);
  const macroY = mix(feedY, 470, macro);
  const readY = mix(macroY, 430, back);
  const settleY = mix(readY, 442, drift);

  // YouTube tile is the second shortcut. Home grid: Facebook center ~97, pitch ~83.
  const tubeX = 168;
  const tubeY = 347;

  const onFeed = f < homeFrom;
  const onHome = f >= homeFrom && f < watchFrom;
  const onWatch = f >= watchFrom;

  let x = center.x;
  let y = center.y;
  let scale = 0.735;
  let roll = 0;
  let yaw = 0;
  let pitch = 0;

  if (onFeed) {
    x = mix(center.x, 228, macro * (1 - back));
    y = mix(settleY, center.y + 40, leave);
    scale = mix(settleScale, 0.62, leave);
    roll = mix(0, -1.4, dive) * (1 - leave);
    yaw = mix(0, 4.5, macro) * (1 - back) * (1 - leave);
    pitch = mix(0, -2.2, coast) * (1 - leave);
  } else if (onHome) {
    x = mix(center.x, tubeX, toTube);
    y = mix(center.y, tubeY, toTube);
    scale = mix(0.78, 2.15, toTube);
    yaw = mix(0, -6, toTube);
    pitch = mix(0, 3, toTube);
    roll = mix(0, -2, toTube);
  } else if (onWatch) {
    // Start on the same pose as the YouTube tile. Close on the captions,
    // pull back for the menu press, then frame both caption lines with the
    // Remove Music switch. The music line leaves only when the switch flips.
    const readY = mix(462, 478, watchDrift);
    const readScale = mix(1.22, 1.38, watchDrift);
    const navY = mix(readY, 528, showNav);
    const navScale = mix(readScale, 1.14, showNav);
    const switchY = mix(navY, 536, toSwitch);
    const switchScale = mix(navScale, 1.27, toSwitch);
    const heldY = mix(switchY, 468, release);
    const heldScale = mix(switchScale, mix(1.3, 1.48, endPush), release);
    x = mix(tubeX, center.x, page);
    y = mix(tubeY, heldY, page);
    scale = mix(2.15, heldScale, page);
    yaw = mix(-6, 0, page) * (1 - toSwitch);
    pitch = mix(3, 0, page) * (1 - release);
    roll = mix(-2, 0, page);
  }

  // Hold the phone through the last teal frame. The ivory stage opens on the type.
  const phoneOpacity = f < 540 ? 1 : f < homeFrom ? 0 : 1;

  return {
    shift: 0,
    x,
    y,
    scale,
    roll,
    yaw,
    pitch,
    scroll,
    tubePress,
    menuPress,
    sheet,
    flip,
    page,
    release,
    phoneOpacity,
    stage: f < 540 ? "teal" : f < homeFrom ? "ivory" : "teal",
  };
}
