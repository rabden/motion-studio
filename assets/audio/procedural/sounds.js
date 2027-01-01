"use strict";

// The sounds, made by the kit's own code and nothing else: no recording, no
// sample. Each is made from the way the real one comes about: which bodies
// touch, how hard and how long, what they are made of. The same name, seed and
// options give the same samples; another seed is the same thing done once more,
// so ten keys do not sound like one key ten times. Everything that plays a
// sound goes through make(), so a change here touches nothing else.

const { RATE } = require("./audio-rate");
const { TAU, count, blank, chance, push, rub, ring, many, touched, Band, wander, ears, Stereo } = require("./synth");

// The sounds make() knows: the mouse's, one key of each kind on two boards, and
// the three small ones, each with what it is multiplied by, so that all are as
// loud as each other: MADE LUFS in the loudest 100 ms, on the mean of 12 seeds.
// For a click that is its press alone, which makes the two knocks together
// about 0.7 dB louder. The keys of a board have their letter's, so a space bar
// stays louder than a letter.
const MADE = -24.5;
const GAINS = new Map([
  ["click", 0.1648],
  ["tap", 0.3559],
  ...["letter", "space", "enter"].map((key) => [`laptop-${key}`, 0.2753]),
  ...["letter", "space", "enter"].map((key) => [`mechanical-${key}`, 0.1524]),
  ["whoosh-in", 0.1251],
  ["slide", 0.01075],
  ["pop", 0.263],
]);
const NAMES = [...GAINS.keys()];

const MS = 0.001;
const add = (into, x, at = 0, gain = 1) => {
  const from = Math.round(at * RATE);
  for (let i = 0; i < x.length && from + i < into.length; i++) into[from + i] += x[i] * gain;
  return into;
};
// A harder push is also a shorter one, a little (Hertz: time goes with speed to
// the power of -1/5).
const shorter = (strength) => strength ** -0.2;

// The mouse. A hollow shell of thin plastic about 11 cm long. Under the button
// sits a switch the size of a pea: a bent metal leaf that snaps over and
// strikes its contact, and the button's plate lands on it a millisecond later.
// Let go, the leaf snaps back and the plate springs up against its stop.
const MOUSE = [
  [690, 4.4, 0.34], [1130, 4.0, -0.5], [1720, 3.3, 0.7], [2380, 2.8, 0.95], [3120, 2.3, -0.9], [4170, 1.8, 0.85], [5350, 1.4, -0.65],
  ...many("mouse d", { from: 1500, to: 12000, count: 38, tau: [2.1, 0.45], size: [0.45, 0.14] }),
];
function mouseDown(rnd) {
  const force = blank(0.06);
  const s = rnd.about(1, 0.12);
  const k = shorter(s);
  push(force, 0.05 * MS, 0.15 * MS * k, 1.2 * s);
  push(force, rnd.about(1.1, 0.3) * MS, 0.3 * MS * k, 0.34 * s * rnd.between(0.8, 1.2));
  push(force, rnd.about(3.3, 0.25) * MS, 0.2 * MS, 0.16 * s * rnd.between(0.5, 1.3));
  return ring(force, touched(MOUSE, rnd, { loose: 0.5, drift: 0.012 }));
}
function mouseUp(rnd) {
  const force = blank(0.06);
  const s = rnd.about(1, 0.13) * 0.62;
  push(force, 0.05 * MS, 0.13 * MS, s);
  push(force, rnd.about(1.8, 0.3) * MS, 0.22 * MS, 0.45 * s * rnd.between(0.8, 1.2));
  push(force, rnd.about(4.4, 0.25) * MS, 0.16 * MS, 0.15 * s * rnd.between(0.5, 1.3));
  return ring(force, touched(MOUSE, rnd, { tune: 1.07, low: -5, damp: 1.1, loose: 0.5, drift: 0.012 }));
}
const MOUSE_ROOM = { level: -21, name: "desk", seconds: 0.12 };

function click({ seed, side, hold }) {
  const x = blank(hold + 0.2);
  add(x, mouseDown(chance("mouse down", seed)));
  add(x, mouseUp(chance("mouse up", seed)), hold);
  return { sound: new Stereo(hold + 0.2).put(x, side).room(x, MOUSE_ROOM).end(), anchor: 0, marks: [{ what: "down", at: 0 }, { what: "up", at: hold }] };
}

// A finger on glass. Flesh gives way, so the push takes two milliseconds and
// only the low swings of the phone answer; the edge of the fingertip adds a
// faint, quicker touch. Nothing sounds when the finger leaves.
const PHONE = [
  [250, 8, 0.24], [440, 7.5, -0.75], [680, 6.6, 1.1], [1010, 5.4, -1.15], [1480, 4.2, 1], [2150, 2.9, -0.75], [3100, 2, 0.5],
  ...many("phone", { from: 2400, to: 7600, count: 14, tau: [1.6, 0.6], size: [0.26, 0.07] }),
];
function tap({ seed, side }) {
  const rnd = chance("tap", seed);
  const force = blank(0.12);
  const s = rnd.about(1, 0.14);
  push(force, 0.05 * MS, rnd.about(1.5, 0.12) * MS * shorter(s), s, 0.36);
  push(force, rnd.about(0.35, 0.4) * MS, 0.42 * MS, 0.12 * s * rnd.between(0.5, 1.5));
  const x = ring(force, touched(PHONE, rnd, { tune: rnd.about(1, 0.05), drift: 0.03, loose: 0.5 }));
  return { sound: new Stereo(0.24).put(x, side).room(x, { level: -20, name: "hand", seconds: 0.13, bright: 4000 }).end(), anchor: 0, marks: [{ what: "touch", at: 0 }] };
}

// Keys. A key has a way to go: the finger touches the cap, the cap travels and
// lands on the bottom (that is the knock one hears as the key), and when the
// finger leaves, the cap comes up against its stop. Two bodies answer: the cap,
// small and quick, and the case with what it stands on, larger, lower and
// longer.
//
// `cap` and `case` are the bodies, `each` how much one key's own cap and spot
// differ from the next one's, `again` how much one press of it does from
// another, `travel` the ms to the bottom, `dull` how much longer a contact
// lasts for the case, which feels it through the plate, than for the cap,
// `wide` how hard a wide key lands against a letter. A wide key is the same key
// with a longer cap (`tune` under 1), more of the case in it (`low`) and a wire
// under it that keeps it level, whose ends land one after the other and rattle.
const BOARDS = {
  // A flat laptop: 1 mm of travel onto a rubber dome, plastic scissors under
  // the cap, a metal case full of things that damp it.
  laptop: {
    cap: [
      [980, 4.2, 0.5], [1480, 3.6, 0.8], [2150, 2.9, 1], [2980, 2.2, 0.9], [4050, 1.7, 0.7],
      ...many("laptop cap a", { from: 3900, to: 11000, count: 16, tau: [1.1, 0.4], size: [0.45, 0.13], outward: 0.7 }),
    ],
    case: [
      [240, 8.5, -0.35], [385, 8, 0.6], [590, 7, 0.65], [860, 6, 0.7], [1240, 4.6, 0.6], [1730, 3.4, 0.45],
      ...many("laptop case g", { from: 420, to: 2600, count: 12, tau: [6.5, 2.6], size: [0.42, 0.35], outward: 0.85 }),
    ],
    travel: 5.5, touch: [1.8, 0.14], bottom: 0.6, corner: [0.9, 0.24], ticks: [3, 0.1], bounce: 0, stem: 0, dull: 1.7,
    release: { long: 0.45, size: 0.38, case: 0.35, tune: 1.08, low: -5, second: 0.2 }, mix: { cap: 1.4, case: 0.76 }, each: [0.6, 0.65], again: 0.2,
    room: { level: -21, name: "laptop", seconds: 0.12, bright: 4500 }, hold: 88, wide: 0.8,
  },
  // A mechanical one: 4 mm of travel, the stem slides, then hard plastic lands
  // on hard plastic over a metal plate in a case that rings for a moment.
  mechanical: {
    cap: [
      [1240, 6.2, 0.4], [1820, 5.4, 0.55], [2560, 4.4, 0.65], [3420, 3.5, 0.55], [4700, 2.5, 0.4],
      ...many("mechanical cap e", { from: 1400, to: 6500, count: 16, tau: [5.2, 1.7], size: [0.5, 0.42], outward: 0.65 }),
      ...many("mechanical cap, high", { from: 6500, to: 14000, count: 16, tau: [1.2, 0.4], size: [0.36, 0.1], outward: 0.7 }),
    ],
    case: [
      [165, 17, -0.3], [285, 15, 0.5], [440, 13.5, 0.55], [655, 11.5, 0.75], [930, 9, 0.65], [1310, 7, 0.55],
      ...many("mechanical case b", { from: 350, to: 2700, count: 13, tau: [11, 4], size: [0.45, 0.4], outward: 0.75 }),
    ],
    travel: 9, touch: [1.1, 0.07], bottom: 0.3, corner: [0.8, 0.16], ticks: [0, 0], bounce: 0.13, stem: 0.006, dull: 2,
    release: { long: 0.2, size: 0.44, case: 0.4, tune: 1.1, low: -4, second: 0.36 }, mix: { cap: 1.3, case: 0.72 }, each: [0.65, 0.95], again: 0.36,
    room: { level: -20, name: "keyboard", seconds: 0.14, bright: 6000 }, hold: 98, wide: 0.95,
  },
};
const KINDS = {
  letter: { tune: 1, low: 0, size: 1, wire: 0, hold: 1 },
  enter: { tune: 0.82, low: 1, size: 1.08, wire: 0.55, hold: 1.05 },
  space: { tune: 0.66, low: 2, size: 1.12, wire: 1, hold: 1.1 },
};
function key(board, kind, { seed, side, hold }) {
  const b = BOARDS[board];
  const k = KINDS[kind];
  const rnd = chance(board, kind, seed);
  // Each key of a board has a sound of its own, always the same: it sits at its
  // own spot of the plate, where some swings of the case are strong and others
  // hardly there, and its cap was moulded a little differently. The seed picks
  // the key, never a letter: the code is public, so a sound for each letter
  // would let anybody read a password out of a video.
  const own = chance(board, "key", kind === "letter" ? `any ${seed}` : kind);
  const tune = kind === "letter" ? own.about(1, 0.055) : 1;
  const ownCap = touched(b.cap, own, { tune, loose: b.each[0], drift: 0.02 });
  const ownCase = touched(b.case, own, { loose: b.each[1], drift: 0.02 });
  const place = kind === "letter" ? own.between(-0.16, 0.16) : kind === "enter" ? 0.2 : 0;
  const size = k.size * (k.wire ? b.wide : 1);
  const s = rnd.about(1, 0.15) * size;
  const quick = shorter(s);
  const bottom = rnd.about(b.travel, 0.25) * MS;
  const cap = blank(hold + 0.26);
  const body = blank(hold + 0.26);
  const both = (at, long, size, lean) => {
    push(cap, at, long * MS, size, lean);
    push(body, at, long * MS * b.dull, size, lean);
  };

  push(cap, 0.05 * MS, b.touch[0] * MS, b.touch[1] * s, 0.35);
  if (b.stem) rub(cap, 0.8 * MS, bottom, { often: () => 11000, size: () => b.stem * s, rnd });
  const wide = k.wire * (kind === "space" ? rnd.between(1.4, 3.6) : rnd.between(1.8, 3)) * MS;
  if (k.wire) {
    // The wire's two ends and the stem between them.
    both(bottom, b.bottom * quick, s);
    both(bottom + wide * rnd.between(0.3, 0.6), b.bottom * quick * 1.2, 0.13 * s);
    both(bottom + wide, b.bottom * quick, 0.22 * s * rnd.between(0.8, 1.2));
    let t = bottom + wide;
    for (let i = 0; i < 3; i++) {
      t += rnd.between(1.6, 4.6) * MS;
      push(cap, t, 0.12 * MS, k.wire * s * (board === "laptop" ? 0.06 : 0.22) * rnd.between(0.75, 1.2) * 0.8 ** i);
    }
  } else {
    both(bottom, b.bottom * quick, s);
    both(bottom + rnd.about(b.corner[0], 0.35) * MS, b.bottom * 1.1, b.corner[1] * s * rnd.between(0.6, 1.3));
  }
  for (let i = 0; i < b.ticks[0]; i++) push(cap, bottom + rnd.between(0.1, 1.9) * MS, 0.1 * MS, b.ticks[1] * s * rnd.between(0.7, 1.3));
  if (b.bounce) both(bottom + rnd.about(3.6, 0.25) * MS, 0.3, b.bounce * s * rnd.between(0.4, 1.4));
  const x = blank(hold + 0.26);
  add(x, ring(cap, touched(ownCap, rnd, { tune: k.tune, loose: b.again })), 0, b.mix.cap);
  add(x, ring(body, touched(ownCase, rnd, { tune: 1 - (1 - k.tune) * 0.35, low: k.low, drift: 0.01, loose: b.again })), 0, b.mix.case);

  const up = bottom + hold;
  const r = b.release;
  const cap2 = blank(hold + 0.26);
  const body2 = blank(hold + 0.26);
  const s2 = r.size * rnd.about(1, 0.2) * size;
  push(cap2, up, r.long * MS, s2);
  push(body2, up, r.long * MS * b.dull, s2 * r.case);
  push(cap2, up + rnd.about(1.7, 0.35) * MS, r.long * 1.2 * MS, s2 * r.second * rnd.between(0.6, 1.3));
  if (k.wire) push(cap2, up + rnd.between(1.2, 4) * MS, 0.14 * MS, s2 * 0.3 * k.wire * rnd.between(0.5, 1.2));
  for (let i = 0; i < b.ticks[0] - 1; i++) push(cap2, up + rnd.between(0.1, 2.4) * MS, 0.1 * MS, b.ticks[1] * 0.7 * s * rnd.between(0.5, 1.5));
  add(x, ring(cap2, touched(ownCap, rnd, { tune: k.tune * r.tune, low: r.low, loose: b.again })), 0, b.mix.cap);
  add(x, ring(body2, touched(ownCase, rnd, { tune: r.tune, low: r.low, loose: b.again })), 0, b.mix.case);
  const sound = new Stereo(hold + 0.26).put(x, side + place).room(x, b.room).end();
  return { sound, anchor: bottom, marks: [{ what: "touch", at: 0 }, { what: "bottom", at: bottom }, { what: "release", at: up }] };
}

// Air. A thing that passes stirs the air: the faster, the higher the band (the
// eddies come off at a rate that goes with its speed) and the louder, by much.
// So one curve, its speed, moves both. Arriving, it gathers and stops short.
const GUST = 0.2;
const Q = 0.8;
const WIDE = 0.6;
function stream(sound, { rnd, speed, bandAt, level, side }) {
  const n = sound.length;
  const mine = Math.sqrt(1 - WIDE * WIDE);
  const slow = wander(rnd, 14, n);
  const drift = wander(rnd, 7, n);
  const bands = [sound.L, sound.R].map(() => [new Band(Q * 0.9), new Band(Q), new Band(Q * 1.1), new Band(0.71)]);
  for (let i = 0; i < n; i++) {
    const v = speed(i / n);
    const hz = bandAt(v) * (1 + 0.1 * drift(i));
    // The gusts die down towards the top, so that the loudest moment is the one that is meant.
    const g = level(v) * (1 + GUST * (1 - 0.85 * v * v) * slow(i));
    const shared = rnd.noise();
    const placed = ears(side(i / n));
    for (let e = 0; e < 2; e++) {
      const [low, mid, high, over] = bands[e];
      // Eddies smaller than the ones the speed makes are few: over twice the band it falls off quickly.
      over.run(mine * shared + WIDE * rnd.noise(), hz * 2.1);
      const x = over.low;
      const y = 0.55 * low.run(x, hz * 0.45) + mid.run(x, hz) + 0.42 * high.run(x, hz * 2.1);
      (e ? sound.R : sound.L)[i] += y * g * placed[e];
    }
  }
}
function whoosh({ seed, side }) {
  const rnd = chance("whoosh", "in", seed);
  const long = rnd.about(0.56, 0.06);
  const sound = new Stereo(long);
  const top = rnd.about(0.64, 0.05);
  const fast = rnd.about(2050, 0.1);
  stream(sound, {
    rnd,
    speed: (u) => (u < top ? Math.sin((Math.PI / 2) * (u / top)) ** 2.6 : Math.cos((Math.PI / 2) * ((u - top) / (1 - top))) ** 2),
    bandAt: (v) => 190 + (fast - 190) * v,
    level: (v) => v ** 1.6,
    side: (u) => side * (1 - u),
  });
  return { sound: sound.end(0.02), anchor: top * long, marks: [{ what: "loudest", at: top * long }] };
}

// A slide: one surface over another, thousands of tiny touches a second, more
// of them the faster it goes, and the sheet answers each. Its colour is the
// sheet's, so it stays where it is while the speed changes. At the end it meets
// its stop.
const SHEET = [
  [540, 1.6, 0.35], [860, 1.3, -0.55],
  ...many("sheet", { from: 1100, to: 9500, count: 60, tau: [0.75, 0.22], size: [0.8, 0.28], uneven: 2.5 }),
];
const STOP = [[290, 8, 0.5], [470, 7, -0.9], [720, 5.8, 1], [1080, 4.4, -0.75], [1650, 3, 0.45]];
function slide({ seed, side, seconds: long }) {
  const rnd = chance("slide", seed);
  const force = blank(long + 0.2);
  const top = rnd.about(0.2, 0.1);
  const speed = (t) => {
    const u = t / long;
    return u >= 1 ? 0 : u < top ? Math.sin((Math.PI / 2) * (u / top)) ** 2 : (1 - (u - top) / (1 - top)) ** 0.8;
  };
  const uneven = wander(rnd, 30, force.length);
  rub(force, 0, long, { rnd, often: (t) => 400 + 5200 * speed(t), size: (t) => (0.1 + 0.9 * speed(t)) * (1 + 0.25 * uneven(t * RATE)), long: 0.09 * MS });
  const x = ring(force, touched(SHEET, rnd));
  const stop = blank(long + 0.2);
  const at = long * 0.985;
  push(stop, at, rnd.about(1.5, 0.15) * MS, 2.6, 0.4);
  push(stop, at + rnd.about(4, 0.3) * MS, 1.2 * MS, 0.5);
  ring(stop, touched(STOP, rnd), x);
  const sound = new Stereo(long + 0.3).put(x, side).room(x, { level: -17, name: "table", seconds: 0.16, bright: 5000 }).end();
  return { sound, anchor: 0, marks: [{ what: "start", at: 0 }, { what: "stop", at }] };
}

// A pop: a skin breaks and the hollow behind it opens: the breaking is a tick
// of half a millisecond, the hollow rings for a moment, and as its mouth widens
// its pitch climbs. The climb is what tells a pop from a beep.
function pop({ seed, side }) {
  const rnd = chance("pop", seed);
  const n = count(0.16);
  const x = new Float64Array(n);
  const from = rnd.about(455, 0.07);
  const rise = rnd.about(0.85, 0.08);
  const opens = rnd.about(17, 0.1) * MS;
  const gone = rnd.about(13, 0.08) * MS;
  let a = 0;
  let b = 0;
  for (let i = 0; i < n; i++) {
    const t = i / RATE;
    const hz = from * (1 + rise * (1 - Math.exp(-t / opens)));
    a += hz / RATE;
    b += (hz * 2.32) / RATE;
    const starts = t < 1.4 * MS ? 0.5 - 0.5 * Math.cos((Math.PI * t) / (1.4 * MS)) : 1;
    x[i] = starts * (Math.sin(TAU * a) * Math.exp(-t / gone) + 0.16 * Math.sin(TAU * b) * Math.exp(-t / (gone * 0.4)));
  }
  const force = blank(0.03);
  push(force, 0.1 * MS, 0.12 * MS, 0.6);
  push(force, rnd.about(0.7, 0.3) * MS, 0.1 * MS, 0.35 * rnd.sign());
  add(x, ring(force, many(`skin ${seed}`, { from: 1400, to: 8000, count: 14, tau: [1, 0.35], size: [0.3, 0.12] })), 0, 0.55);
  return { sound: new Stereo(0.26).put(x, side).room(x, { level: -19, name: "pop", seconds: 0.13 }).end(), anchor: 0, marks: [{ what: "opens", at: 0 }] };
}

// How long a button or a key is held where the call does not say: about `middle`
// ms, by the seed.
const holdOf = ({ seed, hold }, middle, name) => (hold === undefined ? chance("hold", name, seed).about(middle, 0.13) * MS : hold);

function sounded(name, o) {
  if (name === "click") return click({ ...o, hold: holdOf(o, 86, "mouse") });
  if (name === "tap") return tap(o);
  if (name === "whoosh-in") return whoosh(o);
  if (name === "slide") return slide({ ...o, seconds: o.seconds === undefined ? 0.34 : o.seconds });
  if (name === "pop") return pop(o);
  const [board, kind] = name.split("-");
  return key(board, kind, { ...o, hold: holdOf(o, BOARDS[board].hold * KINDS[kind].hold, `${board} ${kind}`) });
}

// One sound: its two sides, how long it is, and in seconds from its start
// `anchor`, the point that belongs on the moment (the knock of a click, the
// bottom of a key's travel, the loudest point of a whoosh), and `marks`, the
// other points in it. `seed` is a whole number, `side` -1 left to 1 right,
// `seconds` how long a slide lasts and `hold` how long a button or a key is
// down.
function make(name, { seed, side = 0, seconds, hold }) {
  if (!GAINS.has(name)) throw new Error(`There is no sound named ${JSON.stringify(name)}. The names are ${NAMES.join(", ")}`);
  const { sound, anchor, marks } = sounded(name, { seed, side, seconds, hold });
  const [L, R] = [sound.L, sound.R].map((ear) => Float32Array.from(ear, (v) => v * GAINS.get(name)));
  return { name, L, R, seconds: L.length / RATE, anchor, marks };
}

module.exports = { NAMES, MADE, make };
