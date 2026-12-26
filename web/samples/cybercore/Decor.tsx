"use client";

import { useEffect, useRef } from "react";
import { Sprite, type SpritePalette } from "../pixel-art-ui/sprites";
import css from "./decor.module.css";

const CYBER: SpritePalette = { K: "#0a0f2c", W: "#ffffff", C: "#00e5ff", B: "#1f3cff", P: "#ffb3d9" };

const STAR = ["...C...", "...W...", "..WWW..", "CWWWWWC", "..WWW..", "...W...", "...C..."];

const BUTTERFLY = [
  "...K.K...",
  "PP..K..PP",
  "PWP.K.PWP",
  "PPPPKPPPP",
  ".PPBKBPP.",
  "..PPKPP..",
  ".PPBKBPP.",
  "PPP.K.PPP",
  "PP.....PP",
];

const CURSOR = [
  "K.........",
  "KK........",
  "KWK.......",
  "KWWK......",
  "KWWWK.....",
  "KWWWWK....",
  "KWWWWWK...",
  "KWWWWWWK..",
  "KWWWWWWWK.",
  "KWWWWKKKKK",
  "KWWKWK....",
  "KWK.KWK...",
  "KK..KWK...",
  "K....KWK..",
  ".....KWK..",
  "......KK..",
];

/** Star sprites, placed in % of the sample so they stay clear of the text column. */
const STARS = [
  { left: "58%", top: "6%", size: 21, delay: "0s" },
  { left: "71%", top: "36%", size: 14, delay: "-1.2s" },
  { left: "95%", top: "40%", size: 21, delay: "-2.1s" },
  { left: "64%", top: "48%", size: 14, delay: "-0.6s" },
  { left: "88%", top: "3%", size: 14, delay: "-1.7s" },
];

/**
 * Cybercore sample: a planet with its orbit, a chrome ring sweeping behind the hero, twinkling pixel stars, a pixel butterfly near the
 * planet and an old arrow cursor. All drawn for StyleDex. Loops stop off screen and under reduced motion.
 */
export function CybercoreDecor() {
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
    <div ref={group} className={css.group} aria-hidden="true">
      <span className={css.orbit} />
      <span className={css.planet} />
      <span className={css.orbit} />

      <svg className={css.ring} viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="cybercore-chrome" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.25" stopColor="#c0c7d1" />
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="0.62" stopColor="#7d8794" />
            <stop offset="0.85" stopColor="#e6eaf0" />
            <stop offset="1" stopColor="#00e5ff" />
          </linearGradient>
        </defs>
        <ellipse cx="200" cy="60" rx="196" ry="56" fill="none" stroke="url(#cybercore-chrome)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>

      {STARS.map((star) => (
        <span key={`${star.left}-${star.top}`} className={css.star} style={{ left: star.left, top: star.top, width: star.size, animationDelay: star.delay }}>
          <Sprite rows={STAR} palette={CYBER} />
        </span>
      ))}

      <span className={css.butterfly}>
        <Sprite rows={BUTTERFLY} palette={CYBER} />
      </span>
      <span className={css.cursor}>
        <Sprite rows={CURSOR} palette={CYBER} />
      </span>
    </div>
  );
}
