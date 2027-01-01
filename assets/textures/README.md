# Procedural Textures (`assets/textures/`)

Keep the repository lean: generate film grain, paper fiber, halftone dots, and vignettes procedurally in code (deterministic, resolution-independent, zero binary bloat) rather than committing large PNG overlays.

## 1. Deterministic SVG Film Grain (Remotion / HTML)
Seeded via `seed` attribute — identical on every frame render unless you intentionally step `seed` per frame (e.g., `seed={Math.floor(frame / 2)}` for 12/15 fps tactile flicker):
```tsx
<svg
  width="100%"
  height="100%"
  style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.045, mixBlendMode: "overlay" }}
>
  <filter id="studio-grain">
    <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" seed={7} stitchTiles="stitch" />
    <feColorMatrix type="saturate" values="0" />
  </filter>
  <rect width="100%" height="100%" filter="url(#studio-grain)" />
</svg>
```

## 2. Subtle Editorial Halftone Dot Grid (CSS)
```css
.texture-halftone {
  background-image: radial-gradient(rgba(0, 0, 0, 0.14) 1px, transparent 1px);
  background-size: 8px 8px;
}
```
Invert dot color (`rgba(255, 255, 255, 0.09)`) for dark stages.

## 3. Radial Vignette (CSS)
```css
.texture-vignette {
  background: radial-gradient(ellipse at center, transparent 58%, rgba(0, 0, 0, 0.32) 100%);
  pointer-events: none;
}
```

## 4. Paper Fiber Base (SVG)
```xml
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
  <filter id="paper">
    <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" seed="11" />
    <feDiffuseLighting lighting-color="#f6f1e7" surfaceScale="1.6">
      <feDistantLight azimuth="45" elevation="58" />
    </feDiffuseLighting>
  </filter>
  <rect width="256" height="256" filter="url(#paper)" />
</svg>
```

## 5. FFmpeg Post-Render Film Grain (optional final pass)
Add tiny temporal grain to prevent 8-bit gradient banding on dark stages (`yuv420p`):
```bash
ffmpeg -i in.mp4 -vf "noise=alls=3:allf=t+u" -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy out.mp4
```
*(License: all recipes above are studio-original CC0-1.0.)*
