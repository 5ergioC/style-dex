"use client";

import type { SampleCopy } from "../Template";
import { usePauseOffscreen } from "../usePauseOffscreen";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

const COUNTER = "004712";

/**
 * GeoCities decor: the parts of Dana's homepage that are not in the template: the sliding greeting, the construction
 * sign, the links box, the hit counter and the row of badges. They are items of the sample's own grid (see
 * decor.module.css) and lead nowhere, so they are hidden from assistive technology.
 */
export function GeocitiesDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const greeting = usePauseOffscreen<HTMLDivElement>();
  return (
    <>
      <div ref={greeting} className={css.marquee} aria-hidden="true">
        <span>{t.marquee}</span>
      </div>
      <div className={css.construction} aria-hidden="true">
        <span>{t.construction}</span>
      </div>
      <div className={css.links} aria-hidden="true">
        <b>{t.links}</b>
        {t.list.map((link) => (
          <u key={link}>{link}</u>
        ))}
        <u>{t.webring}</u>
      </div>
      <div className={css.news} aria-hidden="true">
        <p>
          <b>{t.fresh}</b> {t.news}
        </p>
        <p>{t.visitor}</p>
        <p className={css.counter}>
          {[...COUNTER].map((digit, i) => (
            <b key={i}>{digit}</b>
          ))}
        </p>
      </div>
      <div className={css.badges} aria-hidden="true">
        {t.badges.map((badge) => (
          <span key={badge}>{badge}</span>
        ))}
      </div>
    </>
  );
}
