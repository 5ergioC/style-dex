import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Bar heights in percent, one per label in `months`: the drawing of the emblem, not real data. */
const BARS = [30, 55, 40, 90, 65, 35];

/**
 * Bento decor: the headline with its second sentence in grey (the template's plain title stays for assistive tech)
 * and five of the emblem's tiles, real grid items beside the template's own parts.
 */
export function BentoTilesDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const [first, ...rest] = copy.heroTitle.split(/(?<=\.) /);
  return (
    <>
      <p className={css.title} aria-hidden="true">
        {first} <span>{rest.join(" ")}</span>
      </p>
      <div className={`${css.tile} ${css.wide}`}>
        <i />
        <p>
          <small>{t.walk[0]}</small>
          <b>{t.walk[1]}</b>
        </p>
      </div>
      <div className={`${css.tile} ${css.dark}`}>
        <small>{t.countries}</small>
        <b>7</b>
      </div>
      <div className={`${css.tile} ${css.chart}`}>
        <small>{t.trips}</small>
        <span aria-hidden="true">
          {BARS.map((height, i) => (
            <i key={height} style={{ height: `${height}%` }} data-month={t.months[i]} />
          ))}
        </span>
      </div>
      <div className={`${css.tile} ${css.cafe}`} aria-hidden="true" />
      <div className={`${css.tile} ${css.blue}`}>
        <small>{t.saved[0]}</small>
        <b>{t.saved[1]}</b>
      </div>
    </>
  );
}
