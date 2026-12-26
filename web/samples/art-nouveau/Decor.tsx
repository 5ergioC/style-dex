"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Art Nouveau sample: the gold border, the museum's menu, two whiplash vines and Mucha's Lorenzaccio poster
 * (Cleveland Museum of Art 1973.1018, CC0) under a tall arch. The vines are our own drawing, in the photo's
 * 960 x 600 units. Their stems draw themselves in once when the sample first scrolls into view (stroke-dashoffset);
 * without JavaScript, and under reduced motion, the drawing is simply complete.
 */
export function ArtNouveauDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const t = wordsFor(page, locale);

  useEffect(() => {
    const vines = ref.current;
    if (!vines || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Hide the lines, then draw them in the first time the sample is on screen.
    vines.dataset.draw = "wait";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      requestAnimationFrame(() => (vines.dataset.draw = "go"));
    });
    observer.observe(vines);
    return () => {
      observer.disconnect();
      delete vines.dataset.draw;
    };
  }, []);

  return (
    <>
      <div className={css.border} aria-hidden="true" />
      <svg ref={ref} className={css.vines} viewBox="0 0 960 600" aria-hidden="true" focusable="false">
        <path className={css.edge} d="M32 560C54 500 24 440 44 380S54 280 34 230" pathLength={1} />
        <path className={css.stem} d="M470 600 C430 510 510 450 470 380 S420 300 490 250 S520 160 470 110" pathLength={1} />
        <g className={css.buds}>
          <path d="M470 380c18-8 30-24 26-44c-16 6-26 22-26 44z" />
          <path d="M490 250c-20-4-34-18-36-38c18 2 32 16 36 38z" />
          <circle cx="470" cy="104" r="9" />
        </g>
      </svg>
      <p className={css.nav} aria-hidden="true">
        {t.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </p>
      <div className={css.arch} aria-hidden="true">
        <img src="/sample-img/mucha-lorenzaccio.webp" alt="" loading="lazy" decoding="async" />
      </div>
    </>
  );
}
