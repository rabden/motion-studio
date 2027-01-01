"use strict";

// What every sound of the kit is built from. Nothing is recorded: a sound
// starts with a push (one body touching another), the push makes bodies ring,
// many small pushes make a rub, and noise through a moving band makes air.

const { RATE } = require("./audio-rate");

const TAU = Math.PI * 2;
const count = (seconds) => Math.max(1, Math.round(seconds * RATE));
const blank = (seconds) => new Float64Array(count(seconds));

// Chance, seeded and named: chance("mouse", 7) is one source, chance("mouse",
// 8) another, and each part of a sound has its own, so that a change in one
// part leaves the others as they were.
function hash(text) {
  let h = 0x811c9dc5;
  for (const byte of Buffer.from(text)) h = Math.imul(h ^ byte, 0x01000193);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}
function chance(...names) {
  let s = hash(names.join("\n"));
  const next = () => {
    s = (s + 0x9e3779b9) >>> 0;
    let t = Math.imul(s ^ (s >>> 16), 0x21f0aaad);
    t = Math.imul(t ^ (t >>> 15), 0x735a2d97);
    return ((t ^ (t >>> 15)) >>> 0) / 4294967296;
  };
  next.between = (from, to) => from + (to - from) * next();
  // Near 0 more often than not, never past -1 or 1.
  next.bell = () => ((next() + next() + next()) * 2) / 3 - 1;
  // A value that is about `v`, off by `part` of it at most.
  next.about = (v, part) => v * (1 + part * next.bell());
  next.sign = () => (next() < 0.5 ? -1 : 1);
  // Even noise, -1 to 1.
  next.noise = () => next() * 2 - 1;
  return next;
}

// One contact: the force rises and falls once within `long` seconds. A hard
// contact is short and reaches high pitches, a soft one is long and does not:
// what lies above about 2 / long is hardly there. `lean` is the part of the
// time it takes to rise. The force adds up to `size`.
function push(force, at, long, size, lean = 0.5) {
  const first = Math.max(0, Math.ceil(at * RATE));
  const last = Math.min(force.length - 1, Math.floor((at + long) * RATE));
  const shape = [];
  let sum = 0;
  for (let i = first; i <= last; i++) {
    const u = (i / RATE - at) / long;
    const v = u < lean ? 0.5 - 0.5 * Math.cos((Math.PI * u) / lean) : 0.5 + 0.5 * Math.cos((Math.PI * (u - lean)) / (1 - lean));
    shape.push(v);
    sum += v;
  }
  if (sum <= 1e-6) {
    // Shorter than a sample: shared between the two samples it falls between.
    const x = (at + long / 2) * RATE;
    const i = Math.floor(x);
    if (i >= 0 && i + 1 < force.length) {
      force[i] += size * (1 - (x - i));
      force[i + 1] += size * (x - i);
    }
    return;
  }
  for (let k = 0; k < shape.length; k++) force[first + k] += (size * shape[k]) / sum;
}

// Many tiny pushes, as when one surface rubs over another: `often(t)` a
// second, each of its own size, as large as `size(t)` on average.
function rub(force, from, to, { often, size, long = 0.00006, rnd }) {
  let t = from;
  for (;;) {
    const rate = Math.max(20, often(t));
    t += -Math.log(1 - rnd()) / rate;
    if (t >= to) return;
    push(force, t, long * rnd.between(0.7, 1.6), -Math.log(1 - rnd() * 0.98) * size(t) * rnd.sign());
  }
}

// A body is a list of the ways it can swing: [Hz, ms until it is down to 1/e,
// strength]. Pushed by `force`, each swings and dies by itself; what comes out
// is the speed of its surface, so nothing below its lowest swing gets out.
function ring(force, body, out = new Float64Array(force.length)) {
  // Before the first push there is nothing, and 12 times its own time after the
  // last one a swing is 100 dB down: neither is worth the work.
  let first = 0;
  while (first < force.length && force[first] === 0) first++;
  let last = force.length - 1;
  while (last > first && force[last] === 0) last--;
  for (const [hz, millis, size] of body) {
    if (hz >= RATE * 0.45 || !size) continue;
    const r = Math.exp(-1000 / (millis * RATE));
    const a1 = -2 * r * Math.cos((TAU * hz) / RATE);
    const a2 = r * r;
    const until = Math.min(force.length, last + 3 + Math.ceil((12 * millis * RATE) / 1000));
    let x1 = 0;
    let x2 = 0;
    let y1 = 0;
    let y2 = 0;
    for (let i = first; i < until; i++) {
      const x = force[i];
      const y = 0.5 * size * (x - x2) - a1 * y1 - a2 * y2;
      x2 = x1;
      x1 = x;
      y2 = y1;
      y1 = y;
      out[i] += y;
    }
  }
  return out;
}

// The swings above those one can name: a thin shell has them all over the
// band, close together, each of its own strength. `tau` and `size` run from
// their first value at `from` to their second at `to`. `outward` is the part of
// them that starts outward, as all do where the body is struck: those add up
// once, at the knock, and then scatter, where a few alone would keep beating.
// `uneven` is how many dB they differ from one to the next, up and down.
function many(name, { from, to, count: n, tau, size, outward = 0.5, uneven = 5 }) {
  const rnd = chance("body", name);
  return Array.from({ length: n }, (_, i) => {
    const hz = from + ((to - from) * (i + rnd())) / n;
    const u = Math.log(hz / from) / Math.log(to / from);
    const run = ([a, b]) => a * (b / a) ** u;
    return [hz, run(tau) * rnd.between(0.8, 1.25), run(size) * 10 ** (rnd.between(-uneven, uneven) / 20) * (rnd() < outward ? 1 : -1)];
  });
}

// The same body touched once more: at a slightly different place, so each
// swing is a little stronger or weaker, and never tuned quite the same.
// `tune` moves all of it, `low` is dB on what lies under 700 Hz, `damp` how
// much sooner it is still, `loose` how much the place changes, `drift` how
// much the tuning does. The place changes the colour, not how loud it is: the
// swings together keep the energy they had.
function touched(body, rnd, { tune = 1, low = 0, damp = 1, loose = 0.22, drift = 0.006 } = {}) {
  let before = 0;
  let after = 0;
  const now = body.map(([hz, millis, size]) => {
    const f = hz * tune * (1 + drift * rnd.bell());
    const g = size * 10 ** (low / (1 + (f / 700) ** 4) / 20);
    const v = g * (1 + loose * rnd.bell());
    const t = (millis / damp) * (1 + 0.1 * rnd.bell());
    before += g * g * (millis / damp);
    after += v * v * t;
    return [f, t, v];
  });
  const k = Math.sqrt(before / after);
  for (const swing of now) swing[2] *= k;
  return now;
}

// A band whose middle can move at every sample (Zavalishin's state variable
// filter, which stays steady while it moves). Its loudest point is at 1.
class Band {
  constructor(q) {
    this.k = 1 / q;
    this.a = 0;
    this.b = 0;
  }
  run(x, hz) {
    const g = Math.tan((Math.PI * Math.min(hz, RATE * 0.45)) / RATE);
    const h = 1 / (1 + g * (g + this.k));
    const v3 = x - this.b;
    const v1 = h * (this.a + g * v3);
    const v2 = this.b + g * v1;
    this.a = 2 * v1 - this.a;
    this.b = 2 * v2 - this.b;
    this.low = v2;
    return v1 * this.k;
  }
}

// Something that wanders slowly about 0, at most `hz` turns a second, mostly
// within -1 to 1: the gusts in a stream of air, a hand that is not a machine.
function wander(rnd, hz, n) {
  const step = RATE / hz / 2;
  const points = Array.from({ length: Math.ceil(n / step) + 3 }, () => rnd.bell() * 1.6);
  const offset = rnd() * step;
  return (i) => {
    const x = (i + offset) / step;
    const k = Math.floor(x);
    const u = 0.5 - 0.5 * Math.cos(Math.PI * (x - k));
    return points[k] * (1 - u) + points[k + 1] * u;
  };
}

// How loud each ear gets a sound that sits at `side`, -1 left, 0 middle, 1
// right, so that it is as loud on the side as in the middle.
const ears = (side) => {
  const turn = ((Math.min(1, Math.max(-1, side)) + 1) * Math.PI) / 4;
  return [Math.cos(turn) * Math.SQRT2, Math.sin(turn) * Math.SQRT2];
};
class Stereo {
  constructor(seconds) {
    this.L = blank(seconds);
    this.R = blank(seconds);
  }
  get length() {
    return this.L.length;
  }
  // Adds a sound for one ear to both.
  put(x, side = 0) {
    const [l, r] = ears(side);
    for (let i = 0; i < Math.min(x.length, this.length); i++) {
      this.L[i] += x[i] * l;
      this.R[i] += x[i] * r;
    }
    return this;
  }
  // A small room around it: what comes back off the desk and the walls, as
  // a few hundred thin echoes a second, others for each ear, the late ones
  // duller than the early ones. `level` is its energy in dB of the sound's.
  room(x, { level = -20, seconds = 0.14, from = 0.0035, bright = 6000, name = "room", often = 1400 } = {}) {
    let low1 = 0;
    let low2 = 0;
    let slow = 0;
    const near = new Float64Array(x.length);
    const far = new Float64Array(x.length);
    const a = 1 - Math.exp((-TAU * bright) / RATE);
    const b = 1 - Math.exp((-TAU * bright * 0.4) / RATE);
    const c = 1 - Math.exp((-TAU * 220) / RATE);
    for (let i = 0; i < x.length; i++) {
      slow += c * (x[i] - slow);
      low1 += a * (x[i] - slow - low1);
      low2 += b * (low1 - low2);
      near[i] = low1;
      far[i] = low2;
    }
    const tau = seconds / 6.91;
    // Stretches of silence send nothing back.
    const least = x.reduce((most, v) => Math.max(most, Math.abs(v)), 0) * 1e-5;
    const heard = [];
    for (let i = 0; i < x.length; i += 240) {
      let loud = false;
      for (let k = i; k < Math.min(x.length, i + 240); k++) if (Math.abs(x[k]) > least) loud = true;
      if (!loud) continue;
      if (heard.length && heard[heard.length - 1][1] === i) heard[heard.length - 1][1] = Math.min(x.length, i + 240);
      else heard.push([i, Math.min(x.length, i + 240)]);
    }
    for (const ear of ["L", "R"]) {
      const rnd = chance("room", name, ear);
      const echoes = [];
      const gap = RATE / often;
      let sum = 0;
      for (let k = 0; k * gap < seconds * RATE; k++) {
        const t = from + (k + rnd()) / often;
        const g = Math.exp(-(t - from) / tau) * rnd.sign();
        echoes.push([Math.round(t * RATE), g, t]);
        sum += g * g;
      }
      const scale = 10 ** (level / 20) / Math.sqrt(sum);
      const out = this[ear];
      for (const [d, g, t] of echoes) {
        const src = t < from + seconds * 0.22 ? near : far;
        const v = g * scale;
        for (const [start, stop] of heard) for (let i = start, end = Math.min(stop, out.length - d); i < end; i++) out[i + d] += src[i] * v;
      }
    }
    return this;
  }
  // Ends the sound where it is 78 dB down, or where it would end anyway, over
  // a short fade, so that it never stops on a value.
  end(fade = 0.012) {
    let high = 0;
    for (const ear of [this.L, this.R]) for (const v of ear) high = Math.max(high, Math.abs(v));
    let last = this.length - 1;
    const least = high * 10 ** (-78 / 20);
    while (last > 0 && Math.abs(this.L[last]) < least && Math.abs(this.R[last]) < least) last--;
    const n = Math.min(this.length, last + count(fade));
    const f = Math.min(n, count(fade));
    for (const ear of ["L", "R"]) {
      const v = this[ear].slice(0, n);
      for (let i = 0; i < f; i++) v[n - 1 - i] *= 0.5 - 0.5 * Math.cos((Math.PI * i) / f);
      this[ear] = v;
    }
    return this;
  }
}

module.exports = { TAU, count, blank, chance, push, rub, ring, many, touched, Band, wander, ears, Stereo };
