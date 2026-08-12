/**
 * noise-overlay.tsx
 * ----------------------------------------------------------------------------
 * A fixed, full-viewport SVG fractal-noise texture laid over the entire
 * page at very low opacity. This keeps the deep black background from
 * looking flat/digital and gives it a subtle filmic grain — fitting for a
 * multimedia/video professional's site.
 */

export function NoiseOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-overlay"
      aria-hidden="true"
    >
      <svg width="100%" height="100%">
        <filter id="noiseFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>
    </div>
  );
}
