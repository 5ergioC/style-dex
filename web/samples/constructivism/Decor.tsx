import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Constructivism sample: red circle, two-tone photo (CC0 "Oldman Portrait", StockSnap), the black bar with its line
 * of type and the red arrow, all on the diagonal. Under the pointer the bar and the arrow drive up it.
 */
export function ConstructivismDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <div className={css.poster}>
      <i className={css.circle} />
      <img className={css.photo} src="/sample-img/constructivism-reader.webp" alt="" loading="lazy" decoding="async" />
      <p className={css.bar}>{t.bar}</p>
      <i className={css.arrow} />
    </div>
  );
}
