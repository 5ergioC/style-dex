import css from "./decor.module.css";

/**
 * Ukiyo-e sample decor, all decorative (aria-hidden) and static:
 * - washi paper grain with faint horizontal woodgrain (SVG turbulence, multiplied onto the paper);
 * - a seigaiha (wave-scale) border band along the top, our own drawing;
 * - flat banded clouds (kasumi) in the bokashi sky, our own drawing;
 * - Hokusai's Great Wave (The Met 45434, public domain) across the whole lower half, under the cards;
 * - a large vertical cartouche and red seal.
 */

/** One seigaiha tile: rows of concentric scales, each lower row drawn over the one above it. */
const SCALES: [number, number][] = [
  [20, -10],
  [0, 0],
  [40, 0],
  [20, 10],
  [0, 20],
  [40, 20],
  [20, 30],
];

export function UkiyoeDecor() {
  return (
    <>
      <svg className={css.grain} aria-hidden="true" focusable="false">
        <filter id="sd-ukiyoe-washi" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.42" numOctaves="2" seed="4" result="wood" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="9" result="fibre" />
          <feBlend in="wood" in2="fibre" mode="multiply" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.33  0 0 0 0 0.2  -1.6 0 0 0 1.05" />
        </filter>
        <rect width="100%" height="100%" filter="url(#sd-ukiyoe-washi)" />
      </svg>

      <svg className={css.seigaiha} aria-hidden="true" focusable="false">
        <defs>
          <pattern id="sd-ukiyoe-seigaiha" width="40" height="20" patternUnits="userSpaceOnUse">
            {SCALES.map(([x, y]) => (
              <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
                <circle r="19.5" fill="#1f3a5f" stroke="#f2e8d5" strokeWidth="1.5" />
                <circle r="14.5" fill="none" stroke="#f2e8d5" strokeWidth="1.5" />
                <circle r="9.5" fill="none" stroke="#3e6e9c" strokeWidth="1.5" />
                <circle r="4.5" fill="#3e6e9c" />
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sd-ukiyoe-seigaiha)" />
      </svg>

      <svg className={css.kasumi} viewBox="0 0 320 120" aria-hidden="true" focusable="false">
        <path d="M40 24 H252 a12 12 0 0 1 0 24 H196 a10 10 0 0 0 0 20 H300 a12 12 0 0 1 0 24 H88 a12 12 0 0 1 0 -24 H132 a10 10 0 0 0 0 -20 H40 a12 12 0 0 1 0 -24 Z" />
      </svg>

      <div className={css.wave} aria-hidden="true">
        <img src="/sample-img/great-wave.webp" alt="" loading="lazy" decoding="async" />
      </div>

      <div className={css.cartouche} aria-hidden="true">
        <span lang="ja">浮世絵</span>
        <i className={css.seal} />
      </div>
    </>
  );
}
