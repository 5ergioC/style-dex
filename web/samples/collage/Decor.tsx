import css from "./decor.module.css";

/**
 * Collage sample: the cut-out pile top right. A torn newsprint scrap under the focal photo (Fenton, public
 * domain), a strip of tape across it, a red rubber stamp on its corner, a halftone cut-out of a marble bust
 * (public domain) stuck over its lower corner, and three ransom-note glyphs cut from different papers. Static;
 * every piece is decorative.
 */
export function CollageDecor() {
  return (
    <div className={css.pile} aria-hidden="true">
      <span className={`${css.piece} ${css.news}`} />
      <span className={`${css.piece} ${css.photo}`} />
      <span className={`${css.piece} ${css.tape}`} />
      <span className={`${css.piece} ${css.stamp}`} />
      <span className={`${css.piece} ${css.halftone}`}>
        <span className={css.halftoneImage} />
      </span>
      <span className={`${css.piece} ${css.letters}`}>
        <span>&amp;</span>
        <span>?</span>
        <span>!</span>
      </span>
    </div>
  );
}
