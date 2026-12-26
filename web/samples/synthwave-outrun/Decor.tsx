"use client";

import type { SampleCopy } from "../Template";
import { usePauseOffscreen } from "../usePauseOffscreen";
import { wordsFor } from "../words";
import { page, template } from "./words";
import css from "./decor.module.css";

/**
 * Synthwave decor: the sky with its stars, the barred sun and the cyan ridge down to the horizon, then a laser grid
 * that rolls toward the viewer to the bottom of the sample. The script line crosses the sun, so it is left out when
 * the headline is not the band's own and may need more lines (Compare).
 */
export function SynthwaveDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const layer = usePauseOffscreen<HTMLDivElement>();
  const ownTitle = copy.heroTitle === wordsFor(template, locale).heroTitle;
  return (
    <div ref={layer} className={css.layer} data-shared={ownTitle ? undefined : ""} aria-hidden="true">
      <div className={css.sky}>
        <div className={css.sun} />
        <svg className={css.ridge} viewBox="0 0 960 110" preserveAspectRatio="none" focusable="false">
          <path d="M0 110V70L90 30 170 78 260 20 340 74 400 110M560 110L620 60 700 14 780 66 860 32 960 70V110" />
        </svg>
      </div>
      <div className={css.floor}>
        <div className={css.grid} />
      </div>
      <div className={css.bar}>
        <span>Night Drive</span>
        <span>{wordsFor(page, locale).nav}</span>
      </div>
      {ownTitle ? <div className={css.script}>Night Drive</div> : null}
      <div className={css.scan} />
    </div>
  );
}
