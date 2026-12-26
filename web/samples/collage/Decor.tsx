import type { CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Collage decor: the headline cut letter by letter from different papers (the template's plain title stays for
 * assistive tech), and the pile: Fenton's self-portrait and the roses (both public domain), torn and taped, with a
 * perforated stamp. Pointing at a picture straightens it.
 */
export function CollageDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const letters = copy.heroTitle.replaceAll(" ", "").length;
  let cut = 0;
  return (
    <>
      <p className={css.nav}>
        {t.links.map((link) => (
          <span key={link}>{link}</span>
        ))}
      </p>
      <p className={css.letters} style={{ "--k": Math.min(1, Math.max(0.55, Math.sqrt(7 / letters))) } as CSSProperties} aria-hidden="true">
        {copy.heroTitle.split(" ").map((word, w) => (
          <span key={w}>
            {[...word].map((letter, i) => (
              <b key={i} data-cut={cut++ % 7}>
                {letter}
              </b>
            ))}
          </span>
        ))}
      </p>
      <div className={css.pile} aria-hidden="true">
        <span className={css.portrait}>
          <i />
        </span>
        <span className={css.roses}>
          <i />
        </span>
        <span className={css.stamp}>
          <span>
            <b>07</b>
            {t.stamp[0]}
            <br />
            {t.stamp[1]}
          </span>
        </span>
        <span className={css.tape} data-on="portrait" />
        <span className={css.tape} data-on="roses" />
      </div>
    </>
  );
}
