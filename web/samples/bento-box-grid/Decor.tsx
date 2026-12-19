import css from "./decor.module.css";

/** Sparkline points across a 120 x 48 box. A drawn shape, not data. */
const SPARK = "4,38 18,34 30,36 42,26 54,29 66,20 78,23 90,13 102,16 116,6";
const BARS = [38, 58, 46, 74, 62, 92];

/**
 * Bento sample: three extra tiles that sit in the same grid as the template parts (sample.module.css names
 * the areas), each with one idea: a big number (the 24px corner radius from the style's tokens, with the
 * corner drawn), an icon tile in the brand tint, and a dark chart tile. Numbers and drawings only.
 */
export function BentoTilesDecor() {
  return (
    <>
      <div className={`${css.tile} ${css.stat}`} aria-hidden="true">
        <svg className={css.corner} viewBox="0 0 40 40" focusable="false">
          <path d="M4 36V22A18 18 0 0 1 22 4h14" />
        </svg>
        <span className={css.number}>
          24<small>px</small>
        </span>
      </div>
      <div className={`${css.tile} ${css.icon}`} aria-hidden="true">
        <svg viewBox="0 0 48 48" focusable="false">
          <rect x="4" y="4" width="24" height="16" rx="5" />
          <rect x="32" y="4" width="12" height="28" rx="5" />
          <rect x="4" y="24" width="12" height="20" rx="5" />
          <rect x="20" y="24" width="8" height="8" rx="3" />
          <rect x="20" y="36" width="24" height="8" rx="4" />
        </svg>
      </div>
      <div className={`${css.tile} ${css.chart}`} aria-hidden="true">
        <svg viewBox="0 0 120 48" preserveAspectRatio="none" focusable="false">
          <polyline className={css.spark} points={SPARK} />
        </svg>
        <span className={css.bars}>
          {BARS.map((height, index) => (
            <span key={index} style={{ height: `${height}%` }} />
          ))}
        </span>
      </div>
    </>
  );
}
