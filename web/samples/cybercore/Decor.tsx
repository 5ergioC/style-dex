"use client";

import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { usePauseOffscreen } from "../usePauseOffscreen";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Cybercore decor: the planet.exe window (NASA Blue Marble, public domain) with its orbit, a satellite on it, a
 * tilted badge and sparkles, and the taskbar that closes the desktop. Scenery, hidden from assistive technology.
 */
export function CybercoreDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const planet = usePauseOffscreen<HTMLDivElement>();
  const orbit = (
    <span className={css.orbit}>
      <i />
    </span>
  );
  return (
    <>
      <div ref={planet} className={css.window} aria-hidden="true">
        <div className={css.caption}>
          planet.exe <i>×</i>
        </div>
        <div className={css.view}>
          {/* The orbit is drawn twice: whole behind the planet, then its near half in front of it. */}
          {orbit}
          <span className={css.planet} />
          {orbit}
        </div>
        <span className={css.badge}>{t.badge}</span>
        <i className={css.spark} />
        <i className={css.spark} />
        <i className={css.spark} />
      </div>
      <div className={css.taskbar} aria-hidden="true">
        <span>{t.start}</span>
        <span>04:20</span>
      </div>
    </>
  );
}
