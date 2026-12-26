import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Neubrutalism decor: the shop's bar and the headline with one highlighted word (the template's plain title stays for assistive tech). */
export function NeubrutalismDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <div className={css.nav} aria-hidden="true">
        <b>Shelfmade</b>
        {t.links.map((link) => (
          <span key={link}>{link}</span>
        ))}
        <span className={css.cta}>{copy.primary}</span>
      </div>
      <p className={css.title} aria-hidden="true">
        {copy.heroTitle.split(new RegExp(`\\b(${t.mark})\\b`)).map((part, i) => (part === t.mark ? <mark key={i}>{part}</mark> : part))}
      </p>
    </>
  );
}
