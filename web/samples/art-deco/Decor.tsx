import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Art Deco sample: the sunburst, the stepped tower behind the hero, the thin double frame and the hotel's menu. */
export function ArtDecoDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <div className={css.scene} aria-hidden="true">
        <i className={css.sun} />
        <i className={css.step} />
        <i className={css.step} />
        <i className={css.step} />
        <i className={css.frame} />
      </div>
      <p className={css.nav} aria-hidden="true">
        {t.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </p>
      <p className={css.since}>{t.since}</p>
    </>
  );
}
