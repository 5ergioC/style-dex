import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Editorial decor: the portrait with its caption, the headline with one word in italics (the template's plain title stays for assistive tech), the byline and the opening paragraph. */
export function EditorialDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <div className={css.photo}>
        <span>{t.caption}</span>
        <small>Daria Shevtsova / StockSnap, CC0</small>
      </div>
      <p className={css.title} aria-hidden="true">
        {copy.heroTitle.split(new RegExp(`(${t.em})`)).map((part, i) => (part === t.em ? <em key={i}>{part}</em> : part))}
      </p>
      <p className={css.by}>{t.by}</p>
      <p className={css.opening}>{t.opening}</p>
    </>
  );
}
