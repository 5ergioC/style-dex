import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Quiet luxury decor: the house's bar, the large photograph of the studio shelves and the price. */
export function QuietLuxuryDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <div className={css.bar}>
        <span>
          {t.shop.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </span>
        <b>MAISON VERE</b>
        <span>
          {t.tools.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </span>
      </div>
      <div className={css.photo} aria-hidden="true">
        <i />
      </div>
      <p className={css.price}>€ 640</p>
    </>
  );
}
