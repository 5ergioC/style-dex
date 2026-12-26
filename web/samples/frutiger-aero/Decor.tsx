"use client";

import { useEffect, useId, useRef, type CSSProperties, type MouseEvent } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { center } from "./words";

/** Bubbles: centre (1/960 of the sample's width), size, float time and phase. The first three are the photo's. */
const BUBBLES = [
  { x: 750, y: 310, size: 140, dur: 9, delay: 0 },
  { x: 855, y: 185, size: 70, dur: 7, delay: -2 },
  { x: 665, y: 445, size: 50, dur: 6, delay: -4 },
  { x: 900, y: 420, size: 32, dur: 8, delay: -1 },
  { x: 640, y: 60, size: 24, dur: 10, delay: -3 },
];

const TINTS = ["sky", "lagoon", "leaf", "dusk"];

/**
 * Frutiger Aero sample: the valley, a lens flare, bubbles that pop when pressed, and the chrome of the Welcome
 * Center around the template's hero. The four glossy tiles tint the glass (CSS, from the checked radio).
 * Bubbles stop off screen and under reduced motion.
 */
export function FrutigerAeroDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(center, locale);
  const name = useId();
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = layer.current;
    const host = element?.parentElement;
    if (!element || !host) return;
    const observer = new IntersectionObserver(([entry]) => element.toggleAttribute("data-offscreen", !entry.isIntersecting));
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  /** Pops the bubble; a new one grows in its place. */
  const pop = (event: MouseEvent<HTMLSpanElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.currentTarget.animate(
      [
        { scale: 1, opacity: 1 },
        { scale: 1.25, opacity: 0, offset: 0.08 },
        { scale: 0, opacity: 0, offset: 0.6 },
        { scale: 1, opacity: 1 },
      ],
      { duration: 2200, easing: "ease-out" },
    );
  };

  return (
    <>
      <div ref={layer} className={css.valley} aria-hidden="true">
        <i className={css.flare} />
        {BUBBLES.map((bubble) => (
          <span
            key={bubble.x}
            className={css.bubble}
            onClick={pop}
            style={{ "--x": bubble.x, "--y": bubble.y, "--size": bubble.size, "--dur": `${bubble.dur}s`, animationDelay: `${bubble.delay}s` } as CSSProperties}
          />
        ))}
      </div>
      <div className={css.titlebar} aria-hidden="true">
        {words.window}
        <span>
          <i />
          <i />
          <i className={css.close} />
        </span>
      </div>
      <div className={css.tints} role="radiogroup" aria-label={words.tint}>
        {TINTS.map((tint, i) => (
          <input key={tint} type="radio" name={name} data-tint={tint} aria-label={words.tints[i]} title={words.tints[i]} defaultChecked={i === 0} />
        ))}
      </div>
    </>
  );
}
