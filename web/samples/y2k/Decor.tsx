"use client";

import { useEffect, useRef } from "react";
import css from "./decor.module.css";

/** Four-point sparkle centred on 0,0, reaching 10 units out. */
const SPARKLE = "M0-10C1-2 2-1 10 0 2 1 1 2 0 10-1 2-2 1-10 0-2-1-1-2 0-10Z";
/** Five-point star centred on 0,0. */
const STAR = "M0-24 6.5-8.5 23-7.5 10.5 3.5 14.5 20 0 11-14.5 20-10.5 3.5-23-7.5-6.5-8.5Z";

const SPARKLES = [
  { x: 176, y: 34, scale: 1.5, fill: "#ffffff", delay: "0s" },
  { x: 158, y: 178, scale: 1, fill: "#ff69b4", delay: "-1.1s" },
  { x: 22, y: 150, scale: 1.1, fill: "#8fe3ff", delay: "-2.2s" },
  { x: 92, y: 20, scale: 0.7, fill: "#b4ff39", delay: "-0.6s" },
];

/**
 * Y2K sample: a cluster of chrome and gloss objects top right (a puffy chrome star, a translucent orb with
 * an orbit line, twinkling four-point sparkles), and a strip of stickers that slides between the hero and
 * the cards. All drawn for StyleDex. Loops stop off screen and under reduced motion.
 */
export function Y2kDecor() {
  const group = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = group.current;
    const host = element?.parentElement;
    if (!element || !host) return;
    const observer = new IntersectionObserver(([entry]) => element.toggleAttribute("data-offscreen", !entry.isIntersecting));
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={group} className={css.group}>
      <svg className={css.cluster} viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id="y2k-orb" cx="0.36" cy="0.3" r="0.75">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="0.3" stopColor="#ffd4ec" stopOpacity="0.7" />
            <stop offset="0.7" stopColor="#8fe3ff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#9400d3" stopOpacity="0.45" />
          </radialGradient>
          <linearGradient id="y2k-chrome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.38" stopColor="#c9d6ff" />
            <stop offset="0.5" stopColor="#5d6fa8" />
            <stop offset="0.54" stopColor="#ffffff" />
            <stop offset="0.8" stopColor="#8fe3ff" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
        </defs>

        <ellipse className={css.orbit} cx="118" cy="108" rx="78" ry="22" transform="rotate(-18 118 108)" />
        <circle cx="118" cy="108" r="50" fill="url(#y2k-orb)" stroke="#ffffff" strokeOpacity="0.9" strokeWidth="1.5" />
        <ellipse cx="100" cy="84" rx="22" ry="11" fill="#ffffff" fillOpacity="0.75" transform="rotate(-30 100 84)" />
        <path className={css.orbitFront} d="M43.8 132.1A78 22-18 0 0 192.2 83.9" />

        <g transform="translate(54 62) rotate(-12)">
          <path d={STAR} fill="none" stroke="#1a3a9e" strokeWidth="11" strokeLinejoin="round" />
          <path d={STAR} fill="url(#y2k-chrome)" stroke="url(#y2k-chrome)" strokeWidth="8" strokeLinejoin="round" />
          <ellipse cx="-5" cy="-8" rx="6" ry="3" fill="#ffffff" transform="rotate(-30 -5 -8)" />
        </g>

        {SPARKLES.map((sparkle) => (
          <g key={`${sparkle.x}-${sparkle.y}`} transform={`translate(${sparkle.x} ${sparkle.y}) scale(${sparkle.scale})`}>
            <path className={css.sparkle} d={SPARKLE} fill={sparkle.fill} stroke="#1a3a9e" strokeWidth="0.8" style={{ animationDelay: sparkle.delay }} />
          </g>
        ))}
      </svg>

      <div className={css.strip} aria-hidden="true">
        <span className={css.stickers} />
      </div>
    </div>
  );
}
