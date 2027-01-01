#!/usr/bin/env node
/**
 * generate.mjs — Deterministic zero-dependency procedural SFX WAV generator.
 * Uses the pure-physics synth core extracted from MakersMCP/easysfxkit (MIT).
 *
 * Usage:
 *   node assets/audio/procedural/generate.mjs --list
 *   node assets/audio/procedural/generate.mjs --sound click --seed 1 --out /tmp/click.wav
 *   node assets/audio/procedural/generate.mjs --sound mechanical-enter --seed 42 --side -0.2 --out /tmp/enter.wav
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { RATE } = require("./audio-rate.js");
const { NAMES, MADE, make } = require("./sounds.js");

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--list") args.list = true;
    else if (a === "--help" || a === "-h") args.help = true;
    else if (a.startsWith("--") && i + 1 < argv.length) {
      args[a.slice(2)] = argv[++i];
    }
  }
  return args;
}

function encodeWav16Stereo(L, R, sampleRate = RATE) {
  const frames = L.length;
  const numChannels = 2;
  const bytesPerSample = 2;
  const dataSize = frames * numChannels * bytesPerSample;
  const buf = Buffer.allocUnsafe(44 + dataSize);

  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16); // PCM chunk size
  buf.writeUInt16LE(1, 20); // PCM format
  buf.writeUInt16LE(numChannels, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * numChannels * bytesPerSample, 28);
  buf.writeUInt16LE(numChannels * bytesPerSample, 32);
  buf.writeUInt16LE(16, 34); // bits per sample
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);

  let off = 44;
  for (let i = 0; i < frames; i++) {
    const lv = Math.max(-1, Math.min(1, L[i]));
    const rv = Math.max(-1, Math.min(1, R[i]));
    buf.writeInt16LE(Math.round(lv * 32767), off);
    buf.writeInt16LE(Math.round(rv * 32767), off + 2);
    off += 4;
  }
  return buf;
}

const args = parseArgs(process.argv.slice(2));
if (args.help || (!args.list && !args.sound)) {
  console.log(
    "Usage: node generate.mjs --list | --sound <name> --seed <int> [--side -1..1] [--seconds 0.34] [--hold ms] --out <file.wav>",
  );
  console.log(`Available sounds (${NAMES.length}): ${NAMES.join(", ")}`);
  process.exit(args.help ? 0 : 1);
}

if (args.list) {
  console.log(JSON.stringify({ sample_rate: RATE, target_lufs: MADE, sounds: NAMES }, null, 2));
  process.exit(0);
}

const seed = Number.parseInt(args.seed ?? "1", 10);
if (!Number.isFinite(seed)) throw new Error(`Invalid --seed: ${args.seed}`);
const side = args.side !== undefined ? Number(args.side) : 0;
const seconds = args.seconds !== undefined ? Number(args.seconds) : undefined;
const hold = args.hold !== undefined ? Number(args.hold) : undefined;
const outPath = args.out;
if (!outPath) throw new Error("Missing --out <file.wav>");

const result = make(args.sound, { seed, side, seconds, hold });
fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
const wav = encodeWav16Stereo(result.L, result.R, RATE);
fs.writeFileSync(outPath, wav);

console.log(
  JSON.stringify(
    {
      sound: result.name,
      seed,
      side,
      out: outPath,
      bytes: wav.length,
      sample_rate: RATE,
      duration_s: Number(result.seconds.toFixed(4)),
      anchor_s: Number(result.anchor.toFixed(4)),
      marks: result.marks,
    },
    null,
    2,
  ),
);
