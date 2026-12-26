import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { shop } from "./words";
import css from "./decor.module.css";

/** Split-screen decor: the photograph that fills one half and the shop's name on the other. */
export function OakmoorDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(shop, locale);
  return (
    <>
      <div className={css.photo} aria-hidden="true">
        <span>{t.look}</span>
      </div>
      <div className={css.nav} aria-hidden="true">
        <b>OAKMOOR</b>
        <span>{t.nav}</span>
      </div>
    </>
  );
}
