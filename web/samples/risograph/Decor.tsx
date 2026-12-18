import css from "./decor.module.css";

/**
 * Risograph sample: two spot-ink shapes (pink circle, blue square), each part solid and part halftone dots,
 * bleeding off the top right edge and overprinting with multiply; then one grain layer multiplied over the
 * whole sample, text included. Static.
 */
export function RisographDecor() {
  return (
    <>
      <span className={`${css.layer} ${css.pink}`} aria-hidden="true" />
      <span className={`${css.layer} ${css.blue}`} aria-hidden="true" />
      <span className={`${css.layer} ${css.grain}`} aria-hidden="true" />
    </>
  );
}
