import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Flat cells of the composition, placed by name in decor.module.css. */
const CELLS = ["red", "blue", "ground", "grey", "yellow", "blank", "yellowLow", "blankLow", "greyLow"] as const;

/** De Stijl sample: every cell of the grid that is not the hero's own text or buttons. */
export function DeStijlDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      {CELLS.map((cell) => (
        <i key={cell} className={`${css.cell} ${css[cell]}`} aria-hidden="true" />
      ))}
      <p className={`${css.cell} ${css.logo}`} aria-hidden="true">
        Grid
        <br />
        House
      </p>
      <p className={`${css.cell} ${css.nav}`} aria-hidden="true">
        {t.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </p>
      <p className={`${css.cell} ${css.about}`}>{t.about}</p>
    </>
  );
}
