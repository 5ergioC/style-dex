"use client";

import { useEffect, useRef } from "react";
import css from "./decor.module.css";

/**
 * Art Nouveau sample: a climbing vine (whiplash stem, curling tendrils, leaves and small flowers) runs down
 * both edges inside the sample's arched gold frame, mirrored for symmetry, with Mucha's Lorenzaccio poster
 * (Cleveland Museum of Art 1973.1018, CC0) as an arched side panel. All paths are our own drawing.
 * The stems draw themselves in once when the sample first scrolls into view (stroke-dashoffset); without
 * JavaScript, and under reduced motion, the drawing is simply complete.
 */

const TILE = 200;
const TILES = 16;
const WIDTH = 44;

/** One tile of the vine, offset by `y`. The stem is a smooth S whose ends share position and tangent. */
const tile = (y: number) => ({
  stem: `C 44 ${y + 40}, 0 ${y + 60}, 22 ${y + 100} C 44 ${y + 140}, 0 ${y + 160}, 22 ${y + 200}`,
  tendrils: [
    `M28 ${y + 27} C 36 ${y + 22}, 42 ${y + 12}, 37 ${y + 7} C 33 ${y + 3}, 28 ${y + 8}, 32 ${y + 12}`,
    `M16 ${y + 173} C 8 ${y + 168}, 2 ${y + 158}, 7 ${y + 153} C 11 ${y + 149}, 16 ${y + 154}, 12 ${y + 158}`,
  ],
  leaves: [
    `M22 ${y + 50} Q 5 ${y + 46} 3 ${y + 30} Q 19 ${y + 33} 22 ${y + 50} Z`,
    `M22 ${y + 150} Q 39 ${y + 154} 41 ${y + 170} Q 25 ${y + 167} 22 ${y + 150} Z`,
  ],
  flower: y + 100,
});

const TILES_DATA = Array.from({ length: TILES }, (_, i) => tile(i * TILE));
const STEM = `M22 0 ${TILES_DATA.map((t) => t.stem).join(" ")}`;
const PETALS = [0, 72, 144, 216, 288];

function Vine({ side }: { side: "start" | "end" }) {
  return (
    <svg className={css.vine} data-side={side} viewBox={`0 0 ${WIDTH} ${TILE * TILES}`} preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
      <g className={css.leaves}>
        {TILES_DATA.flatMap((t) => t.leaves).map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <path className={css.stem} d={STEM} pathLength={1} />
      {TILES_DATA.flatMap((t) => t.tendrils).map((d, i) => (
        <path key={i} className={css.tendril} d={d} pathLength={1} />
      ))}
      <g className={css.flowers}>
        {TILES_DATA.map((t) => (
          <g key={t.flower} transform={`translate(22 ${t.flower})`}>
            {PETALS.map((angle) => (
              <ellipse key={angle} cx="0" cy="-6" rx="3.6" ry="6.5" transform={`rotate(${angle})`} />
            ))}
            <circle r="2.6" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function ArtNouveauDecor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Hide the lines, then draw them in the first time the sample is on screen.
    layer.dataset.draw = "wait";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      requestAnimationFrame(() => (layer.dataset.draw = "go"));
    });
    observer.observe(layer);
    return () => {
      observer.disconnect();
      delete layer.dataset.draw;
    };
  }, []);

  return (
    <>
      <div ref={ref} className={css.border} aria-hidden="true">
        <Vine side="start" />
        <Vine side="end" />
      </div>
      <div className={css.poster} aria-hidden="true">
        <img src="/sample-img/mucha-lorenzaccio.webp" alt="" loading="lazy" decoding="async" />
      </div>
    </>
  );
}
