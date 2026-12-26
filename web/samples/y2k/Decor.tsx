"use client";

import { useState } from "react";
import type { SampleCopy } from "../Template";
import { usePauseOffscreen } from "../usePauseOffscreen";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

const TRACKS = 9;
/** Resting heights of the equalizer bars, in % of the row. */
const BARS = [45, 70, 90, 60, 100, 75, 50, 85, 40, 65, 30];

/**
 * Y2K decor: the label's top bar, and a translucent player whose wheel skips to the next track, with orbit lines and
 * sparkles around it. The wheel is a real button; the rest is scenery.
 */
export function Y2kDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const [track, setTrack] = useState(1);
  const player = usePauseOffscreen<HTMLDivElement>();
  return (
    <>
      <div className={css.bar} aria-hidden="true">
        <span>★ ZAP Records</span>
        <span>{t.nav}</span>
      </div>
      <div ref={player} className={css.player}>
        <i className={css.orbit} aria-hidden="true" />
        <i className={css.orbit} aria-hidden="true" />
        <div className={css.shell}>
          <div className={css.screen}>
            <span aria-live="polite">
              {t.track} {String(track).padStart(2, "0")}
            </span>
            <span key={track} className={css.equalizer} aria-hidden="true">
              {BARS.map((height, i) => (
                <i key={i} style={{ height: `${height}%`, animationDelay: `${((i * 5) % 7) * -0.17}s` }} />
              ))}
            </span>
          </div>
          <button type="button" className={css.wheel} aria-label={t.next} onClick={() => setTrack((now) => (now % TRACKS) + 1)} />
        </div>
        <i className={css.spark} aria-hidden="true" />
        <i className={css.spark} aria-hidden="true" />
        <i className={css.spark} aria-hidden="true" />
      </div>
    </>
  );
}
