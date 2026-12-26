import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Bauhaus sample: the poster's own cells (menu line, shapes over the bar, column heading, dates). */
export function BauhausDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <p className={css.nav} aria-hidden="true">
        <b lang="de">bauhaus woche</b>
        <span>{t.nav}</span>
      </p>
      <div className={css.poster} aria-hidden="true">
        <i className={css.circle} />
        <i className={css.square} />
        <i className={css.triangle} />
        <i className={css.bar} />
      </div>
      <p className={css.heading}>{t.workshop}</p>
      <p className={css.dates}>
        1919
        <br />
        1933
      </p>
    </>
  );
}
