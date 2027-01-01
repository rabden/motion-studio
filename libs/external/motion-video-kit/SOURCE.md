# Source Provenance: `echris6/motion-video-kit`

- **Origin URL:** https://github.com/echris6/motion-video-kit
- **Commit SHA:** `e4b1c0004080fe6a0deb883631bad5eba1e5f339` (`2026-10-14`)
- **SPDX License:** `MIT` (Copyright 2026 echris6; zero bundled media)
- **Motion Studio role:** Gate 5 critic prompts (Verification + Storyboard + Component + Full-film), Gauntlet builder-blind review workflow, "checks critics missed", 3D/4K realism gotchas, and seek-safe 3D-to-HTML callout overlay helper.

## Kept
- `references/critic-prompts.md` — copy-paste prompts for Component, Full-film, Verification (`FIXED / PARTLY / STILL PRESENT` + regression hunt), and Storyboard critics.
- `references/gauntlet.md` — builder ≠ judge loop, deadline mode, ledger format, and client-pass notes.
- `references/quality-bar.md` — measurable, visual, and business checks + "Checks critics missed".
- `references/product-hero-realism.md` — measured monotone cubic keys, screen frost continuity, 24-subframe motion blur, PMREM feathering, frozen `devicePixelRatio` at 4K, NaN shader black-frame scan, canvas text vs CSS transform stepping.
- `templates/projected-overlays.js` — pure seek-safe HTML/SVG callout labels & leader lines driven by projected Three.js anchors.

## Skipped
- `references/business-offers.md` — agency pricing/sales playbook (out of scope for studio craft).
- `references/case-study-*.md`, `launch-film-notes.md`, `motion-grammar.md`, `audio.md`, `three-js-patterns.md` — kept lean to avoid duplicating `system/SCENE_GRAMMAR.md`, `system/AUDIO.md`, and `examples/BREAKDOWNS.md`.
- `templates/component-lab.html` — references jsDelivr GSAP CDN; Remotion Studio provides native isolation.
- `scripts/` — audio/QA scripts are owned separately by `tools/`.

## Taste & Rule Precedence Notes
- Keep `system/AUDIO.md`'s **`-14 LUFS, -1.5 dBTP`** target for punchy product launch films (do not blindly apply `motion-video-kit`'s `-34 LUFS` calm home-service bed level).
- Ring's `memory/taste.md` and `examples/` override generic SaaS commercial rules (e.g., skip tutorial UI explanations and footer CTAs).
