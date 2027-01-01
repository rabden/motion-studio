# Cursors (`assets/cursors-icons/`)

Five studio-original, **CC0-1.0** SVG cursors designed for crisp visibility on both light and dark stages (dual stroke/fill contrast):

- `arrow.svg` — hotspot `(7.5, 4.5)`
- `pointer.svg` — hotspot `(15.5, 4)`
- `hand.svg` — hotspot `(16, 15)`
- `text.svg` — hotspot `(16, 16)`
- `crosshair.svg` — hotspot `(16, 16)`

## Click rule (`memory/taste.md`)
**NO click ripples.** Animate a press bounce with `scale` (`cursorBounce(t, tClick)` in `templates/motion-tokens/curves.ts`) using `transform-origin` set to the cursor hotspot. Do not draw expanding concentric circles or flash rings around clicks.
