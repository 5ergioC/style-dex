"use client";

import { useEffect, useId, useRef } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { guide } from "./words";
import css from "./decor.module.css";

const PHOTO = "/sample-img/parallax-scrolling-fog.webp";

/**
 * Parallax sample: a trail guide whose title hangs between two planes of one photograph. The far plane is the whole
 * picture; the near one is its forested slopes, cut along the ridge. As the page scrolls the title sinks and the
 * forest rises over it. With the sample in the middle of the screen, or under reduced motion, the planes line up
 * exactly as on the photo.
 */
export function CloudForestDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const marker = useRef<HTMLDivElement>(null);
  const off = useReducedMotion();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const t = wordsFor(guide, locale);

  useEffect(() => {
    const root = marker.current?.parentElement;
    const scene = marker.current?.querySelector(`.${css.far}`);
    if (!root || !scene || off) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = root.getBoundingClientRect();
      // 0 in the middle of the screen; a sample taller than the screen counts from where its scene is centred.
      const middle = Math.min(box.height, window.innerHeight) / 2;
      const depth = (box.top + middle - window.innerHeight / 2) / window.innerHeight;
      root.style.setProperty("--depth", Math.max(-1, Math.min(1, depth)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      } else window.removeEventListener("scroll", onScroll);
    });
    observer.observe(scene);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      root.style.removeProperty("--depth");
    };
  }, [off]);

  return (
    <div ref={marker} className={css.guide}>
      <div className={css.far} aria-hidden="true">
        <svg className={css.plane} viewBox="0 0 960 640" preserveAspectRatio="xMidYMid slice" focusable="false">
          <image href={PHOTO} width="960" height="640" />
        </svg>
      </div>
      <div className={css.near} aria-hidden="true">
        <svg className={css.plane} viewBox="0 0 960 640" preserveAspectRatio="xMidYMid slice" focusable="false">
          <defs>
            <filter id={`${id}-feather`}>
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <mask id={`${id}-ridge`}>
              <polygon points="-20,170 120,200 250,248 360,318 430,362 480,368 540,352 620,318 700,290 820,232 900,190 980,150 980,660 -20,660" fill="#fff" filter={`url(#${id}-feather)`} />
            </mask>
          </defs>
          <image href={PHOTO} width="960" height="640" mask={`url(#${id}-ridge)`} />
        </svg>
      </div>
      <div className={css.nav} aria-hidden="true">
        <b>NORTHWARD</b>
        <span>
          {t.nav.map((word) => (
            <i key={word}>{word}</i>
          ))}
        </span>
      </div>
      <p className={css.day}>{t.day}</p>
      <p className={css.hint}>{off ? copy.reduced : copy.parallaxHint}</p>
    </div>
  );
}
