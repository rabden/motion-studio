# Motion Troubleshooting (Gate 5 Critic Diagnostic Table)

Use this smell→fix table during Gate 5 critique passes (**Craft & composition** and **Transitions at 24 fps** lenses) alongside `tools/seam-strip.sh` and `tools/qa/spikecheck.py`.

## Looks Robotic
- Linear easing on spatial movement → switch to `ease-out` (entrance) or `ease-in-out` (on-screen move).
- Perfectly straight cursor/flight paths → add `10–20 px` perpendicular arc offset at midpoint.
- Uniform simultaneous motion → stagger `50–100 ms` (`2–3 f` @ 30 fps) between sibling elements.
- Everything stops on the exact same frame → add `50–150 ms` (`2–5 f`) follow-through offset.
- Zero reaction → add subtle sibling shift, cursor bounce, or shadow response (**no click ripples**).

## Feels Too Slow / Sluggish
- Duration exceeds element budget → check `timing-easing-tables.md` (cards 6–11 f, modals 9–12 f).
- `ease-in-out` used on an entrance → switch to `ease-out` / `Expo Out` (feels noticeably snappier).
- Over-long anticipation wind-up → trim to `≤ 10%` of the beat or remove on short actions.
- Total stagger exceeds `500 ms` (`15 f`) → compress per-item step or stagger in pairs.
- Spring ring-out drags too long → raise damping (`Easing.spring({ damping: 200 })` or damping `≥ 20`).

## Feels Too Fast / Jarring
- Entrance under minimum readable frames → hold key payoff frames `≥ 0.5 s` (`≥ 15 f`); transitions `≥ 9–12 f`.
- Missing curve / hard stop → add `ease-out` minimum + `2–3 f` settle.
- No motion blur on whip/pan → consider `<TransitionSeries.Transition motionBlur={{ shutterAngle: 180, samples: 16 }} />` or multi-subframe `tmix` in HTML+Playwright.
- First frame after cut is empty or flashes old subject → inspect via `tools/seam-strip.sh` at 24 fps and align cut frames.

## Feels Cheap / Flat
- Opacity-only fade on key state changes → combine with position shift (`16–24 px`) or subtle scale (`0.96 → 1`).
- Identical curve on every layer → differentiate hero curve from slower secondary response (`1.2–1.4x`).
- Zero overshoot on playful UI pops → add `3–8%` bounce (only on small pops; keep Premium at `0%`).
- No scale contrast across beats → alternate full-frame macro/headline with tiny type in empty space (`SCENE_GRAMMAR.md`).

## Too Distracting / Busy
- Multiple elements fighting for hero attention → enforce **one focal object per beat**; dim supporting context to `40–60%`.
- Unnecessary background shimmer/particles → drop them; clean empty stage beats visual clutter.
- Ambient motion too loud → if used, keep amplitude subtle (`10–20%`) and slower than hero motion.
- No breathing room between dense actions → leave `100–200 ms` (`3–6 f`) of calm settle after peak action.

## No Personality / Inconsistent Feel
- Default curve everywhere → lock one **Brand Motion Identity** (signature curve + 3-tier frame palette).
- Same element type uses different durations/origins → standardize entrance origin & duration tier across scenes.
- Mixing `paper` (stop-motion) and smooth `tech` curves unintentionally → match vibe consistently.

## Personality Mistakes
- **Playful:** overshoot `> 25%` looks broken; not every element bounces; ultra-short bounce looks glitchy.
- **Premium:** too subtle reads invisible; too slow feels stalled; zero settle feels abrupt.
- **Corporate:** overly stiff feels lifeless; bouncy overshoot undermines trust; identical timings feel monotonous.
- **Energetic:** max intensity on every frame kills contrast; no calm lockup hold at the end.

## 10-Point Quick Diagnostic
1. Zero linear easing on spatial moves.
2. Durations match element type and 30 fps frame budget.
3. Directional easing matches enter (`out`) / exit (`in`) / on-screen (`in-out`).
4. One focal hero per beat; non-hero context restrained.
5. Consistent Brand Motion Identity across film.
6. Follow-through offset (`2–5 f`) on multi-part moves.
7. Cursor clicks bounce (press + spring back) — **no ripples**.
8. Key payoff frames held `≥ 0.5 s` (`≥ 15 f`); end lockup held `3–8 s`.
9. Every seam checked at 24 fps with `tools/seam-strip.sh` (zero drift-then-snap).
10. Deterministic (zero `Math.random()`, zero unseeded stagger, zero CSS clock).

---

*Provenance: Adapted from MIT-licensed `LottieFiles/motion-design-skill` (`skills/motion-design/reference/troubleshooting.md`, commit `d77a9fc8cb371cab1ba5420df5bfd232cd14c9bb`, © 2025 LottieFiles). Tuned for Motion Studio Gate 5 critique, 30 fps frame counts, and Ring's taste rules.*
