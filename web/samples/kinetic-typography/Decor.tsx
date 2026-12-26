"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { lettersIn, pauseOffscreen, splitInto, trackSwell } from "./art";
import { Marquee } from "./KineticText";
import { poster } from "./words";
import kinetic from "./kinetic.module.css";
import css from "./decor.module.css";

/**
 * Kinetic typography sample: the poster of a type festival, its lines set on top of each other and all moving. Two
 * outlined lines slide in opposite directions, one word leaps letter by letter, the template's title rises in and
 * ripples, and a band runs along the bottom. Every letter swells near a mouse or pen pointer and the title skews
 * with it. The splitting, swell and marquees are the full-screen demo's own (./art, ./KineticText).
 * Under reduced motion it is the still poster of the photo; on touch the swell is off. Loops pause off screen.
 */
export function KineticTypeDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const marker = useRef<HTMLDivElement>(null);
  const t = wordsFor(poster, locale);

  useEffect(() => {
    const root = marker.current?.parentElement;
    const title = root?.querySelector<HTMLElement>('[data-part="title"]');
    if (!root || !title) return;
    const restore = splitInto(title, copy.heroTitle);
    const stopSwell = trackSwell(
      root,
      () => lettersIn(root),
      () => parseFloat(getComputedStyle(title).fontSize) * 1.1,
    );
    const stopPause = pauseOffscreen(root);
    return () => {
      stopPause();
      stopSwell();
      restore();
    };
  }, [copy.heroTitle]);

  return (
    <div ref={marker} className={css.poster} aria-hidden="true">
      <div className={css.nav}>
        <span>{t.brand}</span>
        <span>{t.nav}</span>
      </div>
      <Marquee text={t.outline} separator="" direction="right" seconds={26} repeat={3} outline className={`${css.line} ${css.first}`} />
      <p className={css.leap}>
        {Array.from(t.leap).map((char, i) => (
          <span key={i} className={`${css.step} ${kinetic.leaper}`} style={{ "--n": i } as CSSProperties}>
            <span className={kinetic.char}>{char}</span>
          </span>
        ))}
      </p>
      <Marquee text={t.outline} separator="" direction="left" seconds={20} repeat={3} outline className={`${css.line} ${css.third}`} />
      <Marquee text={t.band.join(" ✶ ")} separator=" ✶" direction="left" seconds={24} repeat={3} className={css.band} />
    </div>
  );
}
