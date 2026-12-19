"use client";

import { useEffect, useRef } from "react";
import css from "./decor.module.css";

/** Cut-out bars across the lower half of the sun, in sky units (viewBox 180 x 64). One period apart. */
const BAR_GAP = 4.5;
const BARS = Array.from({ length: 8 }, (_, i) => 36 + i * BAR_GAP);

function Palm({ x, flip }: { x: number; flip: 1 | -1 }) {
  return (
    <g transform={`translate(${x} 64) scale(${flip} 1)`} fill="#0d0518">
      <path d="M0 0 C 1 -10, 3 -20, 7 -30 L 8.6 -29.4 C 5 -20, 3 -10, 2.4 0 Z" />
      <path d="M7.6 -30 C 0 -34, -8 -32, -12 -26 C -6 -30, 0 -30, 7.6 -29 Z" />
      <path d="M7.6 -30 C 14 -36, 22 -34, 26 -28 C 20 -32, 14 -31, 7.6 -29 Z" />
      <path d="M7.6 -30 C 4 -38, -2 -40, -6 -38 C -1 -37, 3 -35, 7.4 -29.6 Z" />
      <path d="M7.6 -30 C 12 -24, 14 -18, 13 -12 C 12 -18, 10 -23, 7 -29 Z" />
    </g>
  );
}

/**
 * Synthwave / Outrun sample: the sky (striped sun, cyan wireframe mountains, palms, scanlines) ends at a horizon
 * line set by the sample's --horizon, and a magenta laser grid floor runs from that line to the bottom. The
 * sun's bars slide down and the floor rolls toward the viewer, slowly; both stop off screen and under reduced
 * motion. Started from the shared Synthwave emblem drawing; drawn for StyleDex.
 */
export function SynthwaveDecor() {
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
      <svg className={css.sky} viewBox="0 0 180 64" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <linearGradient id="sd-synth-sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#1a0b2e" />
            <stop offset="1" stopColor="#3a1366" />
          </linearGradient>
          <linearGradient id="sd-synth-sun" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#f9c80e" />
            <stop offset="0.5" stopColor="#ff6c11" />
            <stop offset="1" stopColor="#ff2a6d" />
          </linearGradient>
          <clipPath id="sd-synth-lower-sun">
            <rect y="47" width="180" height="17" />
          </clipPath>
          <mask id="sd-synth-sun-bars" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="64">
            <rect width="180" height="64" fill="#fff" />
            <g clipPath="url(#sd-synth-lower-sun)">
              <g className={css.bars}>
                {BARS.map((y) => (
                  <rect key={y} y={y} width="180" height="1.5" fill="#000" />
                ))}
              </g>
            </g>
          </mask>
          <filter id="sd-synth-glow" x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="1.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <pattern id="sd-synth-scan" width="2" height="2" patternUnits="userSpaceOnUse">
            <rect width="2" height="0.8" fill="#000" fillOpacity="0.22" />
          </pattern>
        </defs>
        <rect width="180" height="64" fill="url(#sd-synth-sky)" />
        <circle cx="90" cy="40" r="34" fill="#ff2a6d" fillOpacity="0.12" />
        <path d="M60 64 A30 30 0 0 1 120 64 Z" fill="url(#sd-synth-sun)" mask="url(#sd-synth-sun-bars)" />
        <path
          d="M0 64 L22 44 L38 58 L60 36 L80 64 M100 64 L124 40 L142 56 L160 42 L180 60"
          fill="none"
          stroke="#05d9e8"
          strokeWidth="1.4"
          strokeLinejoin="round"
          filter="url(#sd-synth-glow)"
        />
        <Palm x={18} flip={1} />
        <Palm x={164} flip={-1} />
        <rect width="180" height="64" fill="url(#sd-synth-scan)" />
        <line x1="0" y1="63.4" x2="180" y2="63.4" stroke="#ff2a6d" strokeWidth="1.2" filter="url(#sd-synth-glow)" />
      </svg>
      <div className={css.floor}>
        <div className={css.grid} />
      </div>
    </div>
  );
}
