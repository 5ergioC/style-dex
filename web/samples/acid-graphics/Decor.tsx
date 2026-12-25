import css from "./decor.module.css";

const STARS = ["a", "b", "c"];

/**
 * Acid graphics decor: liquid shapes, ornament, stars and the word FLUX, all cast by scripts/art/chrome.mjs
 * from silhouettes drawn for StyleDex. Still pictures; the two liquids drift slowly.
 */
export function AcidGraphicsDecor() {
  return (
    <div className={css.poster} aria-hidden="true">
      <i className={css.liquid} data-tone="magenta" />
      <i className={css.ornament} />
      <i className={css.liquid} data-tone="green" />
      <i className={css.word} />
      {STARS.map((star) => (
        <i key={star} className={css.star} data-star={star} />
      ))}
    </div>
  );
}
