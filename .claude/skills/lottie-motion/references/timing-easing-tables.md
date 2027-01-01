# Timing & Easing Lookup Tables (with 30 fps Frames)

## 1. Duration by Element Type

| Element | Milliseconds | Frames @ 30 fps |
| --- | --- | --- |
| Micro-feedback / cursor press | 80–120 ms | 2–4 f |
| Button / toggle reaction | 120–180 ms | 4–5 f |
| Icon swap / state change | 150–250 ms | 5–8 f |
| Card enter / exit | 200–350 ms | 6–11 f |
| Modal / dialog focus shift | 300–400 ms | 9–12 f |
| Full-frame cut / camera transition | 400–600 ms | 12–18 f |
| Theatrical product reveal | 600–1200 ms | 18–36 f |
| Subtle ambient drift (optional) | 2000–20000 ms | 60–600 f |

## 2. Distance-Duration Scaling & Asymmetry

- **Distance multiplier:** `50 px = 0.8x` · `100 px = 1.0x` · `200 px = 1.3x` · `300 px = 1.5x` · `400 px = 1.6x` · full-frame = `1.8–2.0x`.
- **Enter vs. Exit:** Entrance = `100%` (base). Exit = **`65–75%`** of entrance duration.

## 3. Duration Palette by Personality

| Personality | Quick | Standard | Slow |
| --- | --- | --- | --- |
| **Playful** | 150 ms (5 f) | 250 ms (8 f) | 400 ms (12 f) |
| **Premium** | 350 ms (11 f) | 500 ms (15 f) | 800 ms (24 f) |
| **Corporate** | 200 ms (6 f) | 300 ms (9 f) | 450 ms (14 f) |
| **Energetic** | 100 ms (3 f) | 180 ms (5 f) | 300 ms (9 f) |

## 4. Cubic-Bezier Industry Standards

Compatible directly with Remotion `Easing.bezier(x1, y1, x2, y2)` and CSS/GSAP `CustomEase`:

| Name | Cubic Bezier | Use For |
| --- | --- | --- |
| MD3 Standard | `(0.2, 0, 0, 1)` | Default on-screen move |
| MD3 Emphasized | `(0.05, 0.7, 0.1, 1)` | Strong entrances, attention |
| MD3 Decelerate | `(0, 0, 0, 1)` | Crisp landing |
| MD3 Accelerate | `(0.3, 0, 1, 1)` | Fast exits, dismissals |
| Apple HIG | `(0.25, 0.1, 0.25, 1)` | Calm default |
| Snappy UI | `(0.2, 0, 0, 1)` | Decisive product UI |
| Expo Out | `(0.16, 1, 0.3, 1)` | Macro reveals & whip lands |
| Gentle Float | `(0.4, 0, 0.2, 1)` | Premium / editorial motion |
| Bounce Settle | `(0.175, 0.885, 0.32, 1.275)` | Playful overshoot (small pops) |
| Elastic Snap | `(0.68, -0.55, 0.265, 1.55)` | Dramatic punctuation (rare) |

**Directional rules:** Entrance = `ease-out` · Exit = `ease-in` · On-screen move = `ease-in-out` · Seamless loop = `sine` · Continuous rotation / progress bar = `linear`.

## 5. Material-Based Physics

| Material | Duration Scale | Overshoot |
| --- | --- | --- |
| Rigid (metal, hardware) | `1.2x` | `0%` |
| Paper (cards, sheets) | `1.0x` | `3–5%` |
| Glass (crisp overlays) | `0.9x` | `0%` |
| Elastic (rubber, playful UI) | `0.8x` | `15–25%` |
| Fluid (liquid/ink transitions) | `1.5x` | `5%` |
| Gas (fog/soft fade) | `2.0x` | `0%` |

## 6. Spring Parameters & Overshoot Budget

| Feel | Stiffness | Damping (`mass: 1`) | Remotion Note |
| --- | --- | --- | --- |
| Very stiff / no bounce | `400+` | `25–30` | Or `Easing.spring({ damping: 200 })` for zero bounce |
| Standard crisp UI | `250–350` | `18–24` | Good default for cards/chips |
| Bouncy pop | `150–250` | `10–15` | Small icons/badges only |
| Very bouncy | `100–200` | `5–10` | Rare celebration punctuation |
| Gentle settle | `100–150` | `20–25` | Smooth camera/text settle |

**Overshoot limits:** Success `5–10%` · Error `0%` (firm shake, 2–3 oscillations, 300–400 ms) · Feedback `2–5%` · Celebration `15–25%` · Premium `0%`.

## 7. Stagger Budgets (Deterministic Order Only)

| Pattern | Delay per Item | Frames @ 30 fps | Total Budget |
| --- | --- | --- | --- |
| Micro cascade (grid/list) | 20–40 ms | ~1 f | `< 200 ms` (`6 f`) |
| Standard (cards/panels) | 50–100 ms | 2–3 f | `< 400 ms` (`12 f`) |
| Dramatic (hero words) | 100–200 ms | 3–6 f | `< 600 ms` (`18 f`) |
| Wave (bars/charts) | 30–60 ms | 1–2 f | `< 500 ms` (`15 f`) |

**Orders (deterministic):** top-to-bottom · L-to-R · center-out · reverse (exits) · seeded PRNG order (`@remotion/random` / `mulberry32`). **Never** unseeded `Math.random()`.

---

*Provenance: Adapted from MIT-licensed `LottieFiles/motion-design-skill` (`skills/motion-design/reference/timing-easing-tables.md`, commit `d77a9fc8cb371cab1ba5420df5bfd232cd14c9bb`, © 2025 LottieFiles). Added 30 fps frame counts, Remotion spring notes, Expo Out curve, and strict determinism overrides.*
