import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { magazine } from "./words";
import css from "./decor.module.css";

/** Broken grid decor: the studio's name, three photographs that overlap across the columns, and the issue's number. */
export function OstraDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  return (
    <div className={css.issue} aria-hidden="true">
      <div className={css.nav}>
        <b>Ostra Studio</b>
        <span>{wordsFor(magazine, locale).nav}</span>
      </div>
      <i className={css.library} />
      <i className={css.clothes} />
      <i className={css.cat} />
      <span className={css.number}>03</span>
    </div>
  );
}
