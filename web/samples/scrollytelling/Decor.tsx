"use client";

import { useEffect, useRef, useState } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { story } from "./words";
import css from "./decor.module.css";

/** Water level of each year, in chart units (the photo's bars). */
const LEVELS = [260, 248, 266, 240, 180, 130, 94, 70, 88, 106];
const GROUND = 320;

/**
 * Scrollytelling sample: "The Long Drought". Text steps scroll past with the page while the chart stays pinned, and
 * the step closest to the reading line decides what the chart shows: the full years, the dry decade, or the
 * church coming out of the water. Pressing a step shows it too. It starts on the photo's step, so without JS the
 * chart is still the right one; under reduced motion the states swap without transitions.
 */
export function LongDroughtDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const steps = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(1);
  const t = wordsFor(story, locale);

  useEffect(() => {
    const list = steps.current;
    if (!list) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // On a narrow sample the pinned chart takes the upper half, so the reading line sits lower.
      const narrow = getComputedStyle(list).getPropertyValue("--narrow").trim() === "1";
      const line = window.innerHeight * (narrow ? 0.7 : 0.5);
      let best = 0;
      let nearest = Infinity;
      [...list.children].forEach((step, i) => {
        const box = step.getBoundingClientRect();
        const distance = Math.abs(box.top + box.height / 2 - line);
        if (distance < nearest) [nearest, best] = [distance, i];
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("scroll", onScroll, { passive: true });
      else window.removeEventListener("scroll", onScroll);
    });
    observer.observe(list);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className={css.story} data-step={active}>
      <div className={css.header} aria-hidden="true">
        <span>{t.title}</span>
        <span>{t.kind}</span>
        <i />
      </div>
      <ol ref={steps} className={css.steps}>
        {t.steps.map((text, i) => (
          <li key={text}>
            <button type="button" className={css.step} aria-current={active === i ? "step" : undefined} onClick={() => setActive(i)}>
              {text.split("*").map((part, p) => (p % 2 ? <b key={p}>{part}</b> : part))}
            </button>
          </li>
        ))}
      </ol>
      <div className={css.pin}>
        <svg className={css.chart} viewBox="0 0 500 346" aria-hidden="true" focusable="false">
          {LEVELS.map((level, i) => (
            <rect key={i} x={10 + i * 48} y={GROUND - level} width="36" height={level} data-years={i < 4 ? "full" : i < 8 ? "dry" : "last"} data-low={level < 100 || undefined} style={{ transitionDelay: `${(i % 4) * 60}ms` }} />
          ))}
          <path className={css.ground} d={`M0 ${GROUND} H490`} />
          <g className={css.decade}>
            <path d="M200 120 V40 H384 V230" />
            <text x="292" y="30" textAnchor="middle">
              {t.decade}
            </text>
          </g>
          <g className={css.church}>
            <path d="M0 220 H490" />
            <text x="490" y="208" textAnchor="end">
              {t.church}
            </text>
          </g>
          <g className={css.years}>
            {[1, 5, 8, 10].map((year) => (
              <text key={year} x={28 + (year - 1) * 48} y="340" textAnchor="middle">
                {t.year}
                {year}
              </text>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
