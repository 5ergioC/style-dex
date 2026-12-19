"use client";

import { useEffect, useRef } from "react";
import css from "./decor.module.css";

/** Centre of the swirl in the 180 x 100 drawing; the SVG keeps its right side in view (xMaxYMid). */
const CX = 138;
const CY = 50;

/** Complementary neighbours (orange and blue, magenta and green), so every band edge vibrates. */
const INKS = ["#ff6b1a", "#2843ff", "#ff2bd6", "#38e54d"];
const RADII = [175, 140, 108, 90, 75, 61, 48, 37, 27, 18, 10];

/** A closed wavy ring: two harmonics with a per-ring phase, so neighbouring bands bulge out of step and melt. */
function ring(radius: number, index: number) {
  const steps = 120;
  const points = Array.from({ length: steps }, (_, i) => {
    const angle = (i / steps) * Math.PI * 2;
    const wobble = Math.sin(angle * 6 + index * 0.9) * (radius / 9) + Math.sin(angle * 11 - index * 1.7) * (radius / 24);
    const r = radius + wobble;
    return `${(CX + Math.cos(angle) * r).toFixed(1)},${(CY + Math.sin(angle) * r).toFixed(1)}`;
  });
  return `M${points.join(" L")}Z`;
}

const RINGS = RADII.map((radius, index) => ({ radius, d: ring(radius, index), fill: INKS[index % INKS.length] }));

/**
 * Psychedelic sample: a full-bleed swirl of wavy bands in vibrating complementary pairs, centred right of the
 * hero. Each band turns slowly (the outer ones slower, so no edge moves fast), alternate bands the other way,
 * so the pattern swims; the whole layer drifts through the hue wheel. Slow, never flashing; stops off screen and under reduced motion. Drawn for StyleDex.
 */
export function PsychedelicDecor() {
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
      <svg className={css.swirl} viewBox="0 0 180 100" preserveAspectRatio="xMaxYMid slice" focusable="false">
        <rect width="180" height="100" fill="#2a0f3d" />
        {RINGS.map(({ radius, d, fill }) => (
          <path key={radius} className={css.band} d={d} fill={fill} style={{ transformOrigin: `${CX}px ${CY}px`, animationDuration: `${Math.round(40 + radius * 1.2)}s` }} />
        ))}
        <circle cx={CX} cy={CY} r="4" fill="#2a0f3d" />
      </svg>
    </div>
  );
}
