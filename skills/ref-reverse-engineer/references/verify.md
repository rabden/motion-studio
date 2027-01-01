# Verifying a Reference Rebuild

A verification round is: capture the rebuild with identical viewport/crop/fps/duration as the reference → run comparison (`tools/ref/compare.py`, `tools/seam-strip.sh`, or optional Bun `reanimate` `compare.ts` / `easing.ts`) → inspect side-by-side sheets → fix **one** root cause → next round. Keep each round (`clone-1/`, `compare-1/`, `clone-2/`, …) as evidence.

## What Comparison Reports Measure

- **Offset:** frame matched to reference frame `0`. A large offset means the trigger fires early or late — fix trigger timing instead of relying on auto-alignment.
- **Mean mismatch & worst frames:** fraction of differing pixels per frame. Read directly for `pixel-faithful`; read as a trend (low at rest, spikes only on state changes) for `motion-faithful`.
- **Motion window & timing error:** first visible change, last visible change, peak frame, and duration delta in seconds. Primary motion metric independent of copy and colors.
- **Activity curve:** per-frame visual change bars. Same silhouette = same easing & stagger (front-loaded bars vs. flat bars reveal `ease-out` vs. `linear`).
- **Diff sheets:** reference, rebuild, and red-highlighted pixel diff side by side.

## Pass Criteria

**Motion-faithful (default for borrowing grammar from examples):**
- Start, end, and duration error `≤ 0.08 s` (`~2–3 f` at 30 fps).
- Same best-fit easing family (`out` / `in` / `in-out` / `linear` / `spring`), curve RMSE `≤ 0.05` or `meanAbsDiff ≤ 5%` of travel distance.
- Stagger order exact; inter-item gaps within `0.04 s` (`~1 f`).
- Travel distance within `10%` relative to element size, same direction.
- Nothing moves in the rebuild that is still in the reference (and vice versa).

**Pixel-faithful (only when recreating owned UI 1:1):**
- Mean mismatch `≤ 2%`, no frame `> 5%`, rest frames `≤ 0.5%`.
- Identical loaded webfonts, colors, sizes, and assets.

**Canvas / WebGL / 3D (captured with `clock.js` virtual clock + `gl-hooks.js`):**
- Every animated uniform/object channel matches start/end within `0.08 s` and mean error `≤ 5%` of reference range.
- Context attributes (`antialias`, `premultipliedAlpha`, DPR, tone mapping, `outputColorSpace`) match.
- For ported seeded generators, sharp mismatch applies; otherwise compare blurred (`--blur 4`) alongside sharp metrics.

## Symptom → Fix Table (DOM / Video)

| Symptom | Usual Cause | Fix |
| --- | --- | --- |
| Everything shifted by constant offset, identical shape | Trigger latency / missing delay | Adjust initial delay or start frame |
| Shorter & front-loaded curve | Easing too aggressive (e.g., `expo` vs `quint`) | Fit actual duration & switch curve family |
| Ends on time but starts late | Delay too long, duration too short | Adjust both together |
| Flat activity bars vs. spiky reference | `linear` / `ease-in-out` instead of `ease-out` | Match easing family |
| High mismatch on rest frames | Layout/font fallback/crop mismatch | Fix crop & load matching webfonts |
| Reference overshoots, rebuild doesn't | Bezier used instead of damped spring | Switch to spring (`stepR` / `spring()`) |
| Stagger gaps drift | Wrong index or delay formula | `delay = base + index * step` |
| Activity where reference is static | Stray CSS transition or unintended hover | Remove stray transitions; park cursor off-target |
| Only final frames differ | Missing end-state hold / rounding | Clamp extrapolation or set `fill: "forwards"` |

## Symptom → Fix Table (Canvas / WebGL / 3D)

| Symptom | Usual Cause | Fix |
| --- | --- | --- |
| Right shapes, slightly wrong colors | Color space / tone mapping / renderer version | Match `outputColorSpace`, texture color space, tone mapping |
| Edges harder or softer | `antialias`, DPR, or `premultipliedAlpha` | Match context attributes & freeze DPR at load |
| Motion matches but steppier/smoother | Render cadence (draws every 2nd frame) or lag | Match update cadence |
| Particles differ in placement, same density | Different PRNG seed or call order | Share `clock.js` seed & call order (or check blurred diff) |

## Stopping Rule & Report Block

Stop when every row passes, **or after 5 rounds** without progress (report exact numbers & reason — never silently relax thresholds).

```markdown
## Verification (round N of M)
| element / property | timing err (start/end/dur) | easing (ref → rebuild) | mismatch mean / worst | result |
| --- | --- | --- | --- | --- |
| hero title translateY+opacity | +0.00 / -0.04 / -0.04 s | easeOutExpo 700 → easeOutExpo 700 | 0.3% / 1.1% | pass |
Sheets: films/<slug>/reviews/ref-<name>/compare-N/
Residuals: <none | row, numbers, reason>
```

---

*Provenance: Adapted from MIT-licensed `NiazMorshed2007/reanimate` (`skills/reanimate/references/verify.md`, commit `3f7a55a2986a84ca2173e86ee9127eefe31d046d`, © 2026 Niaz Morshed).*
