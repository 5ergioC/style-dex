"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import { lettersIn, pauseOffscreen, splitInto, trackSwell } from "./art";
import { Marquee } from "./KineticText";
import css from "./decor.module.css";

/**
 * Kinetic typography sample decor, the same motion as the full-screen demo (shared code in ./art and ./KineticText):
 * the template's title is split into letters that rise in with a stagger and then ripple; letters swell near a
 * mouse or pen pointer and the title skews with it; two marquee rows of the title slide in opposite directions
 * (a big outlined one behind the hero, a solid band between the hero and the cards).
 * Under reduced motion everything is still; on touch the pointer swell is off. The loops pause off screen.
 */
export function KineticTypeDecor({ copy }: { copy: SampleCopy }) {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = layer.current?.parentElement;
    const hero = root?.querySelector<HTMLElement>('[data-part="hero"]');
    const title = hero?.querySelector<HTMLElement>('[data-part="title"]');
    if (!root || !hero || !title) return;
    const restore = splitInto(title, copy.heroTitle);
    const stopSwell = trackSwell(
      hero,
      () => lettersIn(title),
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
    <>
      <div className={css.layer} ref={layer} aria-hidden="true">
        <Marquee text={copy.heroTitle} direction="left" seconds={40} repeat={3} outline className={css.ghost} />
      </div>
      <Marquee text={copy.heroTitle} direction="right" seconds={28} repeat={3} className={css.band} />
    </>
  );
}
