# Procedural SFX Synth (`assets/audio/procedural/`)

Deterministic, zero-dependency, code-synthesized UI sound effects (no samples, no recordings, zero licensing risk).

- **Source:** [`MakersMCP/easysfxkit`](https://github.com/MakersMCP/easysfxkit) (`skills/easysfxkit/scripts/lib/synth.js`, `sounds.js`, and `RATE` constant from `audio.js`)
- **Commit:** `01dc31fd2811d50605ee86006cf13567fb5b5482`
- **License:** MIT (`LICENSE-easysfxkit.txt`)
- **Requirements:** Node.js 18+ (no ffmpeg needed to generate WAVs)

## Sounds (11 synthesized instruments, normalized ~ -24.5 LUFS)
`click`, `tap`, `laptop-letter`, `laptop-space`, `laptop-enter`, `mechanical-letter`, `mechanical-space`, `mechanical-enter`, `whoosh-in`, `slide`, `pop`

Every sound is deterministic given `(name, seed, side, seconds, hold)`. Use different integer seeds across consecutive keystrokes so ten keys sound human rather than identical.

## Usage
```bash
node assets/audio/procedural/generate.mjs --list
node assets/audio/procedural/generate.mjs --sound click --seed 1 --out films/<slug>/public/sfx/click-1.wav
node assets/audio/procedural/generate.mjs --sound mechanical-enter --seed 7 --side -0.15 --out films/<slug>/public/sfx/enter.wav
```

The CLI prints `anchor_s` (the exact peak/knock offset in seconds from start of file) — subtract `anchor_s` when placing cues in Remotion or `cues.json` so the transient lands on the exact visual frame.
