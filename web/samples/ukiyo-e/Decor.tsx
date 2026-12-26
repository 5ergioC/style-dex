import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Ukiyo-e sample: the print room's header, a vertical cartouche with the print's Japanese title (Under the Wave off
 * Kanagawa) and a red seal, Hokusai's Great Wave (The Met 45434, public domain) on a paper mount, washi grain with
 * faint horizontal woodgrain, and a seigaiha (wave-scale) border along the foot, our own drawing. Under the pointer
 * the print comes slowly closer.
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

export function UkiyoeDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <div className={css.header} aria-hidden="true">
        <b>{t.brand}</b>
        {t.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className={css.cartouche} aria-hidden="true">
        <span lang="ja">神奈川沖浪裏</span>
        <i className={css.seal} lang="ja">
          北
        </i>
      </div>

      <div className={css.print} aria-hidden="true">
        <span>
          <img src="/sample-img/great-wave.webp" alt="" loading="lazy" decoding="async" />
        </span>
      </div>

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

      <i className={css.grain} aria-hidden="true" />
    </>
  );
}
