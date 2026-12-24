"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import css from "./decor.module.css";


const COUNTER = "0004217";
const MARQUEE_REPEATS = 4;

/**
 * GeoCities sample: a marquee strip over the hero, an "under construction" banner with a blinking label,
 * and a footer with a seven-digit hit counter and a webring. The pieces sit in the sample's own grid
 * (ordered by sample.module.css). Loops stop while the sample is off screen and under reduced motion.
 */
export function GeocitiesDecor({ copy }: { copy: SampleCopy }) {
  const words = copy;
  const group = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = group.current;
    const host = element?.parentElement;
    if (!element || !host) return;
    const observer = new IntersectionObserver(([entry]) => element.toggleAttribute("data-offscreen", !entry.isIntersecting));
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  const run = Array.from({ length: MARQUEE_REPEATS }, (_, i) => (
    <span key={i}>
      ★ {copy.heroTitle} ★ {copy.primary}&nbsp;
    </span>
  ));

  return (
    <div ref={group} className={css.group}>
      <div className={css.marquee} aria-hidden="true">
        <span className={css.track}>
          <span className={css.half}>{run}</span>
          <span className={css.half}>{run}</span>
        </span>
      </div>

      <div className={css.construction} aria-hidden="true">
        <WarningSign />
        {words.geoConstruction ? <span className={css.blink}>{words.geoConstruction}</span> : null}
        <WarningSign />
      </div>

      <div className={css.footer} aria-hidden="true">
        <span className={css.counter}>
          {words.geoVisitors ? <span>{words.geoVisitors}:</span> : null}
          <span className={css.digits}>
            {COUNTER.split("").map((digit, i) => (
              <span key={i}>{digit}</span>
            ))}
          </span>
        </span>
        <span className={css.webring}>
          <span className={css.link}>[&lt;&lt;]</span>
          {words.geoWebring ? <span className={css.ring}>{words.geoWebring}</span> : null}
          <span className={css.link}>[&gt;&gt;]</span>
        </span>
      </div>
    </div>
  );
}

/** A yellow road-works triangle drawn for StyleDex. */
function WarningSign() {
  return (
    <svg className={css.sign} viewBox="0 0 32 28" aria-hidden="true">
      <path d="M16 2 30 26H2Z" fill="#ffff00" stroke="#000" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M14.6 10h2.8l-.6 8.5h-1.6Z" fill="#000" />
      <circle cx="16" cy="21.8" r="1.6" fill="#000" />
    </svg>
  );
}
