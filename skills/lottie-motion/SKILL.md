---
name: lottie-motion
description: >
  Universal motion design craft reference for Motion Studio: Brand Motion Identity selection,
  timing/easing lookup tables (converted to 30 fps frames), 4-act micro-beat structure,
  emotion-to-motion mapping, counter-motion choreography, and Gate 5 smell→fix troubleshooting.
  Adapted from MIT LottieFiles/motion-design-skill with Motion Studio taste and determinism overrides.
---

# Motion Craft & Diagnostics (`lottie-motion`)

Implementation-agnostic motion judgment for Gate 0 (tone), Gate 2 (beat timing/curves), and Gate 5 (critique & repair). Works with Remotion (`interpolate`/`spring`), `remocn`, and HTML+Playwright `seek(t)`.

> **Precedence overrides (Motion Studio wins over upstream UI defaults):**
> 1. **No click ripples or rings** (`memory/taste.md` & Rule #18). Cursor clicks are **press-in + spring bounce back** only.
> 2. **1/3 screen rule applies to subtle UI internals only — NOT camera moves.** Macro `2–6x` dives, whip pans, and object-to-object flight seams intentionally sweep the full frame.
> 3. **Ambient layer is optional.** Clean white/cream/black stages and calm holds are strengths — never inject busy particles or glow blobs just to fill a checklist.
> 4. **Deterministic stagger only.** Never use unseeded `"random"` stagger; use sequential, center-out, reverse, wave, or seeded pseudo-random (`@remotion/random` / `mulberry32`).
> 5. **No Creator MCP.** Render locally via Remotion or Playwright + FFmpeg.

## 1. Brand Motion Identity (Lock at Gate 0 / Gate 2)

Pick **one** primary personality archetype (use it for ~90% of beats; borrow another only for an intentional punctuation moment):

| Archetype | Quick / Std / Slow (ms) | 30 fps Frames | Signature Curve | Overshoot | Typical `remocn` Vibe |
| --- | --- | --- | --- | --- | --- |
| **Playful** | 150 / 250 / 400 ms | 5 / 8 / 12 f | `ease-out-back` `(0.175, 0.885, 0.32, 1.275)` | 10–20% | `playful`, `social` |
| **Premium** | 350 / 500 / 800 ms | 11 / 15 / 24 f | `(0.4, 0, 0.2, 1)` | 0% | `premium`, `clean` |
| **Corporate** | 200 / 300 / 450 ms | 6 / 9 / 14 f | `(0.2, 0, 0, 1)` | 0–3% | `clean`, `data` |
| **Energetic** | 100 / 180 / 300 ms | 3 / 5 / 9 f | `ease-out-expo` `(0.16, 1, 0.3, 1)` | 15–30% | `tech`, `social` |

Define three constants per film in `BRIEF.md`:
1. **Signature easing** — one curve for ~80% of motion.
2. **3-tier frame palette** — Quick / Standard / Slow durations.
3. **Entrance pattern** — consistent entry family (Direct slide, Emergent scale, Clip/Mask reveal, or Assembled multi-part).

## 2. Four-Act Micro-Beat Structure

Inside a single `2–4 s` product action beat (or hero card arrival):

| Act | Share | Job | Skip When |
| --- | --- | --- | --- |
| **1. Anticipation** | 10–20% | Small counter-move / cursor press / wind-up | `< 150 ms` (`< 5 f`) micro-feedback |
| **2. Action** | 30–50% | Primary communicative move | Never |
| **3. Reaction** | 10–20% | Sibling shift, shadow adjust, counter-motion (`50–150 ms` / `2–5 f` lag) | Simple toggles |
| **4. Resolution** | 20–30% | Settle (even `50 ms` / `2 f` transforms feel) + hold | Never on key payoff frames (`≥ 0.5 s` hold!) |

## 3. Core Choreography & Disney Rules (Film-Adapted)

- **Directional easing:** Entrances = **decelerate (`ease-out`)**, Exits = **accelerate (`ease-in`)**, On-screen repositions = **`ease-in-out`**, Looping breath = **`sine`**, Linear = **only** progress bars/timers/continuous rotation.
- **Enter > Exit asymmetry:** Exits run **65–75%** of entrance duration.
- **Never opacity-only** for key state changes — pair opacity with subtle position or scale.
- **Cursor click recipe (Ring Rule #18):** Approach on a gentle arc → press scale `0.94–0.97` (1–2 f) → spring bounce back to `1.0` (4–6 f). **Zero ripple rings.**
- **Arcs over straight lines:** Add `5–20 px` perpendicular offset at path midpoint for organic cursor/card moves (straight diagonal OK for crisp mechanical UIs).
- **Counter-motion speed ratios:** Hero lifts → shadow softens/spreads (`20–30%`); hero enters left → subtle background drift right (`20–30%`); hero scales up → secondary element drifts back (`10–20%`).
- **Depth through speed:** Foreground `1.0x` · Midground `0.5x` · Background `0.2x`.
- **Follow-through:** Trailing child elements lag `50–150 ms` (`2–5 f`) behind parent with matching easing family.
- **Stagger discipline:** Keep total list/grid stagger budget **under `500 ms` (`15 f`)** so beats stay snappy inside `1–3 s` compositions.

## 4. Emotion → Motion Language

| Emotion | Character | Path Geometry | Curve | Duration |
| --- | --- | --- | --- | --- |
| Confidence | Direct, decisive | Horizontal / straight diagonal | `ease-out` | 200–400 ms (6–12 f) |
| Surprise / Impact | Sudden, expanding | Radial outward | `ease-out-expo` | 150–300 ms (5–9 f) |
| Elegance / Calm | Smooth, controlled | Long gentle arcs | `(0.4, 0, 0.2, 1)` | 400–700 ms (12–21 f) |
| Playfulness / Joy | Bouncy, light | Curved upward arcs | `ease-out-back` | 200–350 ms (6–11 f) |
| Urgency / Alert | Sharp, firm | Angular / short horizontal shake | `ease-in-out` | 100–200 ms (3–6 f) |

## 5. References Inside This Skill

- [references/timing-easing-tables.md](references/timing-easing-tables.md) — duration budgets, 30 fps frames, distance scaling, MD3/HIG/Snappy/Bounce beziers, material easing, spring notes, overshoot & stagger limits.
- [references/troubleshooting.md](references/troubleshooting.md) — Gate 5 smell→fix diagnostic checklist (`Looks Robotic`, `Feels Too Slow`, `Too Distracting`, `Personality Mistakes`).

---

*Provenance: Adapted from MIT-licensed `LottieFiles/motion-design-skill` (`SKILL.md`, `director/disney-principles.md`, `director/motion-personality.md`, `director/emotion-mapping.md`, `director/choreography.md`, `director/narrative-structure.md`; commit `d77a9fc8cb371cab1ba5420df5bfd232cd14c9bb`, © 2025 LottieFiles). Stripped Creator MCP upsell, click-ripple example, mandatory ambient layer, `"random"` stagger, and web-UI-only `prefers-reduced-motion` rules; added 30 fps frame mappings and Motion Studio taste overrides.*
