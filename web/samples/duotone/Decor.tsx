"use client";

import { useId, useState } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page, template } from "./words";

/** The two ink pairs, as sRGB 0..1: navy and hot pink (the photo's), then deep purple and yellow (data palette). */
const PAIRS = [
  { name: "pink", dark: [0.118, 0.165, 0.353], light: [0.941, 0.141, 0.357] },
  { name: "yellow", dark: [0.176, 0.106, 0.412], light: [1, 0.839, 0.039] },
] as const;
/** The photo prints its midtones a little heavy. */
const PRESS = 1.25;

/**
 * Sonar Nights' poster: the photo's portrait ("Portrait Girl" by Alexander Krivitskiy, StockSnap, CC0) in two inks,
 * mapped live from a grey picture by an SVG filter. The two swatches reprint the whole page, portrait included, with
 * another pair, which is what a duotone is for.
 */
export function DuotoneDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  const [pair, setPair] = useState(0);
  const id = useId();
  return (
    <>
      <svg className={css.photo} data-pair={PAIRS[pair].name} data-poster={copy.heroTitle === wordsFor(template, locale).heroTitle ? "" : undefined} aria-hidden="true" focusable="false">
        <defs>
          {PAIRS.map(({ name, dark, light }) => (
            <filter key={name} id={`${id}${name}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feComponentTransfer>
                <feFuncR type="table" tableValues={`${dark[0]} ${light[0]}`} />
                <feFuncG type="table" tableValues={`${dark[1]} ${light[1]}`} />
                <feFuncB type="table" tableValues={`${dark[2]} ${light[2]}`} />
              </feComponentTransfer>
              <feComponentTransfer>
                <feFuncR type="gamma" exponent={PRESS} />
                <feFuncG type="gamma" exponent={PRESS} />
                <feFuncB type="gamma" exponent={PRESS} />
              </feComponentTransfer>
            </filter>
          ))}
        </defs>
        {PAIRS.map(({ name }) => (
          <image key={name} data-ink={name} href="/sample-img/duotone-face.webp" width="100%" height="100%" preserveAspectRatio="xMinYMin slice" filter={`url(#${id}${name})`} />
        ))}
      </svg>
      <div className={css.nav} aria-hidden="true">
        <span>Sonar Nights</span>
        <span className={css.links}>
          {words.nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </div>
      <div className={css.inks} role="group" aria-label={words.inks}>
        {PAIRS.map(({ name }, i) => (
          <button key={name} type="button" data-ink={name} aria-label={words.pairs[i]} aria-pressed={pair === i} onClick={() => setPair(i)} />
        ))}
      </div>
    </>
  );
}
