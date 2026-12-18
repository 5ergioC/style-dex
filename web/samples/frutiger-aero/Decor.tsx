"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import css from "./decor.module.css";

/** Bubbles: position (percent of the sample), size (rem), float time and phase. */
const BUBBLES = [
  { x: 84, y: 8, size: 6, dur: 9, delay: 0 },
  { x: 76, y: 30, size: 2.75, dur: 7, delay: -2 },
  { x: 93, y: 36, size: 1.5, dur: 6, delay: -4 },
  { x: 66, y: 12, size: 1.25, dur: 8, delay: -1 },
  { x: 4, y: 72, size: 3.25, dur: 10, delay: -3 },
  { x: 58, y: 82, size: 2, dur: 7.5, delay: -5 },
];

/** Lens flare discs along the line from the sun: position (percent), size (rem), tint. */
const FLARES = [
  { x: 80, y: 20, size: 2.5, tint: "rgb(255 255 255 / 0.22)" },
  { x: 72, y: 31, size: 1.25, tint: "rgb(190 255 210 / 0.3)" },
  { x: 63, y: 43, size: 4, tint: "rgb(255 236 190 / 0.16)" },
];

/**
 * Frutiger Aero sample: a sun with a lens flare in the top corner, two soft clouds, and glossy bubbles of
 * several sizes floating over the sky and the grass hill (the hill is the sample's own ::before). Drawn
 * for StyleDex. Clouds drift and bubbles bob slowly; both stop off screen and under reduced motion.
 */
export function FrutigerAeroDecor() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = layer.current;
    const host = element?.parentElement;
    if (!element || !host) return;
    const observer = new IntersectionObserver(([entry]) => element.toggleAttribute("data-offscreen", !entry.isIntersecting));
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={layer} className={css.layer} aria-hidden="true">
      <span className={css.sun} />
      {FLARES.map((flare) => (
        <span
          key={`${flare.x}-${flare.y}`}
          className={css.flare}
          style={{ left: `${flare.x}%`, top: `${flare.y}%`, width: `${flare.size}rem`, "--tint": flare.tint } as CSSProperties}
        />
      ))}
      <Cloud className={css.cloudA} />
      <Cloud className={css.cloudB} />
      {BUBBLES.map((bubble) => (
        <span
          key={`${bubble.x}-${bubble.y}`}
          className={css.bubble}
          style={{ left: `${bubble.x}%`, top: `${bubble.y}%`, width: `${bubble.size}rem`, "--dur": `${bubble.dur}s`, animationDelay: `${bubble.delay}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}

function Cloud({ className }: { className: string }) {
  return (
    <svg className={[css.cloud, className].join(" ")} viewBox="0 0 200 90" aria-hidden="true">
      <path
        d="M30 84C12 84 4 72 8 60s18-16 28-12c2-18 18-30 36-26 8-16 32-22 48-10 10-8 30-6 38 8 18-4 34 10 32 28 8 4 8 36-8 36Z"
        fill="#ffffff"
      />
      <path d="M30 84c40-12 110-12 150 0Z" fill="#d4efff" fillOpacity="0.8" />
    </svg>
  );
}
