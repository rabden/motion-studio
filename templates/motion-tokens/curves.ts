/**
 * Motion Studio — Deterministic Motion Tokens, Measured Curves & Pure-Time Springs
 *
 * ZERO Math.random(). ZERO CSS wall-clock deps. ZERO click ripples (memory/taste.md).
 * Every function maps frame/time deterministically to a pure number.
 *
 * Provenance / Licenses:
 * - Measured curves (12 ease functions fitted to 53 human-made films):
 *   Tejashmakwana/motionmaxxing/runtime/motion.js (commit 8c8ec0f2a6f6c9a0da15cd24f7b1298ab298368c, Apache-2.0)
 * - MD3 / Apple HIG / material & personality tables:
 *   LottieFiles/motion-design-skill/skills/motion-design/reference/timing-easing-tables.md
 *   (commit d77a9fc8cb371cab1ba5420df5bfd232cd14c9bb, MIT)
 * - Closed-form damped spring stepR(), Track, vis(), edge-split stretch, odometerDigit(), cursorBounce():
 *   AbubakrChan/product-launch-motion/references/technique.md
 *   (commit edbfb105382f21507bad895d8b5f6e0faa67487c, MIT)
 */

export type EaseFn = (t: number) => number;
export type CubicBezier = readonly [number, number, number, number];

export interface SpringSpec {
  /** Angular frequency (rad/s). Higher = snappier. */
  w: number;
  /** Damping ratio. <1 overshoots (0.72-0.9 subtle); 1.0 critical (no bounce, best for camera/text). */
  z: number;
}

export const clamp = (v: number, lo = 0, hi = 1): number =>
  v < lo ? lo : v > hi ? hi : v;

const guard = (fn: EaseFn): EaseFn => (t: number) =>
  t <= 0 ? 0 : t >= 1 ? 1 : fn(t);

const powerOut = (p: number): EaseFn => (t) => 1 - Math.pow(1 - t, p);
const powerIn = (p: number): EaseFn => (t) => Math.pow(t, p);
const expoOut = (k: number): EaseFn => {
  const d = 1 - Math.exp(-k);
  return (t) => (1 - Math.exp(-k * t)) / d;
};
const snapRamp = (w: number, tau: number): EaseFn => {
  const n = w * (1 - Math.exp(-1 / tau)) + (1 - w);
  return (t) => (w * (1 - Math.exp(-t / tau)) + (1 - w) * t) / n;
};
const snapOver = (A: number, ta: number, td: number): EaseFn => {
  const f = (t: number) => (1 + A * Math.exp(-t / td)) * (1 - Math.exp(-t / ta));
  const n = f(1);
  return (t) => f(t) / n;
};
const normSpring = (c: number, om: number): EaseFn => {
  const f = (t: number) =>
    1 - Math.exp(-c * t) * (Math.cos(om * t) + (c / om) * Math.sin(om * t));
  const n = f(1);
  return (t) => f(t) / n;
};
const smoothP = (p: number): EaseFn => (t) => {
  const a = Math.pow(t, p);
  const b = Math.pow(1 - t, p);
  return a / (a + b);
};

/**
 * 12 measured easing curves (every f(0)=0, f(1)=1).
 * Source: motionmaxxing (Apache-2.0).
 */
export const EASE = {
  /** Hits and slightly passes mark at once (peak ~1.18 at t~0.27). */
  crashIn: guard(snapOver(2.0, 0.19, 0.218)),
  /** Slow late overshoot (~1.08 at t~0.72). */
  popOver: guard(normSpring(2.67, 4.36)),
  /** Big overshoot (~1.48); use sparingly. */
  bounceHard: guard(normSpring(1.34, 5.07)),
  /** Default hero entry: 54% of travel in first 10% of duration. */
  snapSettle: guard(snapRamp(0.942, 0.118)),
  /** Firm decelerate — workhorse for text and panels. */
  softLand: guard(expoOut(3.41)),
  /** Hard-decelerating big move. */
  whip: guard(powerOut(2.52)),
  /** Gentle ease-out for medium moves / cursor glides. */
  glide: guard(powerOut(1.7)),
  /** Linear: fades, drifts, counters. */
  cruise: guard((t) => t),
  /** Symmetric S-curve for opacity / blur. */
  softInOut: guard(smoothP(1.42)),
  /** Mild acceleration. */
  gentleIn: guard(powerIn(2.07)),
  /** Standard leaving curve. */
  accelExit: guard(powerIn(2.6)),
  /** Hard acceleration into a cut. */
  crashOut: guard(powerIn(3.97)),
} as const satisfies Record<string, EaseFn>;

/** Suggested frame durations at 30 fps for each measured curve. */
export const EASE_FRAMES_30FPS = {
  crashIn: 10,
  popOver: 15,
  bounceHard: 22,
  snapSettle: 11,
  softLand: 12,
  whip: 7,
  glide: 10,
  cruise: 9,
  softInOut: 9,
  gentleIn: 9,
  accelExit: 13,
  crashOut: 17,
} as const;

/**
 * Industry standard cubic-bezier tuples (for Remotion Easing.bezier or CSS).
 * Source: LottieFiles/motion-design-skill (MIT).
 */
export const BEZIER = {
  md3Standard: [0.2, 0.0, 0.0, 1.0] as CubicBezier,
  md3Emphasized: [0.05, 0.7, 0.1, 1.0] as CubicBezier,
  md3Accelerate: [0.3, 0.0, 1.0, 1.0] as CubicBezier,
  md3Decelerate: [0.0, 0.0, 0.0, 1.0] as CubicBezier,
  appleHig: [0.25, 0.1, 0.25, 1.0] as CubicBezier,
  snappyUi: [0.2, 0.0, 0.0, 1.0] as CubicBezier,
  gentleFloat: [0.4, 0.0, 0.2, 1.0] as CubicBezier,
  bounceSettle: [0.175, 0.885, 0.32, 1.275] as CubicBezier,
  elasticSnap: [0.68, -0.55, 0.265, 1.55] as CubicBezier,
} as const;

/** Duration guidelines in milliseconds (Source: LottieFiles/motion-design-skill, MIT). */
export const DURATION_MS = {
  microFeedback: [80, 120] as const,
  buttonToggle: [120, 180] as const,
  iconTransition: [150, 250] as const,
  cardEnterExit: [200, 350] as const,
  modalDialog: [300, 400] as const,
  pageTransition: [400, 600] as const,
  dramaticReveal: [600, 1200] as const,
  exitRatio: 0.7, // Exits take 65-75% of entrance duration
} as const;

/** Remotion/React spring parameter presets (stiffness/damping). */
export const SPRING_UI = {
  veryStiff: { stiffness: 420, damping: 28 },
  standard: { stiffness: 300, damping: 21 },
  appleSpring: { stiffness: 300, damping: 20 },
  bouncy: { stiffness: 200, damping: 13 },
  veryBouncy: { stiffness: 150, damping: 8 },
  gentle: { stiffness: 120, damping: 22 },
} as const;

/** Material-based motion modifiers (Source: LottieFiles/motion-design-skill, MIT). */
export const MATERIAL = {
  rigid: { durationScale: 1.2, overshootPct: 0 },
  elastic: { durationScale: 0.8, overshootPct: 20 },
  fluid: { durationScale: 1.5, overshootPct: 5 },
  paper: { durationScale: 1.0, overshootPct: 4 },
  gas: { durationScale: 2.0, overshootPct: 0 },
  glass: { durationScale: 0.9, overshootPct: 0 },
} as const;

/**
 * Closed-form damped spring step response (0 -> 1) at elapsed time `tau` (seconds).
 * Pure function of time — 100% deterministic for frame seeking.
 * Source: product-launch-motion (MIT).
 */
export function stepR(tau: number, { w, z }: SpringSpec): number {
  if (tau <= 0) return 0;
  if (z >= 1) {
    const x = w * tau;
    return 1 - Math.exp(-x) * (1 + x);
  }
  const wd = w * Math.sqrt(1 - z * z);
  return (
    1 -
    Math.exp(-z * w * tau) *
      (Math.cos(wd * tau) + ((z * w) / wd) * Math.sin(wd * tau))
  );
}

/**
 * Multi-event spring accumulator: sum of one closed-form stepR() per target change.
 * Works identically for any arbitrary seek time `t` (even out-of-order renders).
 */
export class Track {
  private readonly v0: number;
  private cur: number;
  private readonly ev: Array<[number, number, SpringSpec]> = [];

  constructor(v0: number) {
    this.v0 = v0;
    this.cur = v0;
  }

  to(t: number, value: number, spec: SpringSpec): this {
    if (value !== this.cur) {
      this.ev.push([t, value - this.cur, spec]);
      this.cur = value;
    }
    return this;
  }

  at(t: number): number {
    let v = this.v0;
    for (const [ti, d, sp] of this.ev) {
      v += d * stepR(t - ti, sp);
    }
    return v;
  }
}

/**
 * Dual-spring edge-split stretch (for toggles, sliding tab indicators, active pills).
 * Leading edge runs stiff; trailing edge lags soft; width = right - left.
 */
export function dualEdgeStretch(
  t: number,
  tStart: number,
  fromL: number,
  fromR: number,
  toL: number,
  toR: number,
  stiff: SpringSpec = { w: 34, z: 0.9 },
  soft: SpringSpec = { w: 19, z: 0.9 },
): { left: number; width: number; right: number } {
  const movingRight = toR >= fromR;
  const l = fromL + (toL - fromL) * stepR(t - tStart, movingRight ? soft : stiff);
  const r = fromR + (toR - fromR) * stepR(t - tStart, movingRight ? stiff : soft);
  return { left: l, right: r, width: Math.max(0, r - l) };
}

/**
 * Content swap visibility with spring entry, early exit, blur & slight vertical lift.
 */
export function vis(
  t: number,
  tIn: number,
  tOut: number | null = null,
  dOut = 0.12,
  spec: SpringSpec = { w: 26, z: 1.0 },
): { opacity: number; blurPx: number; dyPx: number; enter: number } {
  const e = stepR(t - tIn, spec);
  const x = tOut === null ? 0 : clamp((t - tOut) / dOut);
  const xo = x * x;
  return {
    opacity: e * (1 - xo),
    blurPx: (1 - e) * 10 + xo * 10,
    dyPx: (1 - e) * 16 - xo * 10,
    enter: e,
  };
}

/**
 * Carry-aware odometer digit offset for place `p` (0 = ones, 1 = tens, ...).
 * A higher digit only rolls while the lower digit is crossing 9 -> 0.
 */
export function odometerDigit(value: number, place: number): number {
  const pow = Math.pow(10, place);
  const base = Math.floor(value / pow) % 10;
  const carry = Math.max(0, (value % pow) - (pow - 1));
  return base + carry;
}

/**
 * Logarithmic camera zoom interpolation (linear zoom feels noticeably wrong).
 */
export function logZoom(zFrom: number, zTo: number, p: number): number {
  return Math.exp(Math.log(zFrom) + (Math.log(zTo) - Math.log(zFrom)) * p);
}

/**
 * Ring's bounce-click rule (memory/taste.md): NO click ripples.
 * Apply returned scale with transform-origin set to the cursor hotspot.
 */
export function cursorBounceScale(
  t: number,
  tClick: number,
  depth = 0.16,
  widthS = 0.045,
): number {
  const u = (t - tClick) / widthS;
  return 1 - depth * Math.exp(-(u * u));
}
