import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Risograph sample: the photo (CC0 "Succulent Plant", StockSnap, separated into a pink and a blue plate), a yellow
 * disc overprinting its corner, the caption, the yellow tag, and paper grain multiplied over the whole sheet.
 * Under the pointer the blue plate slips further out of register.
 */
export function RisographDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <div className={css.inks} aria-hidden="true">
        <i className={css.disc} />
        <img src="/sample-img/risograph-pink.webp" alt="" loading="lazy" decoding="async" />
        <img className={css.blue} src="/sample-img/risograph-blue.webp" alt="" loading="lazy" decoding="async" />
      </div>
      <p className={css.caption}>
        <span>{t.caption}</span>
        <span>{t.price}</span>
      </p>
      <p className={css.tag}>{t.tag}</p>
      <i className={css.grain} aria-hidden="true" />
    </>
  );
}
