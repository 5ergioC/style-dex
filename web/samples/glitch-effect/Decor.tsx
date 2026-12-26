"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page, template } from "./words";

/**
 * Signal Loss's record page: the photo's guitarist ("Guy Man" by Francisco Moreno, StockSnap, CC0) as a corrupted
 * broadcast. Red and cyan copies that do not line up, three bands of the picture torn sideways, scan lines, and a
 * band of the headline printed in the wrong place. At rest it is the photo's frozen frame; with motion allowed it
 * tears in short irregular bursts (each under 300 ms, far under three flashes a second) and once when the pointer
 * enters. Bursts stop off screen; nothing moves under reduced motion.
 */
export function GlitchDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  const ref = useRef<HTMLDivElement>(null);
  const off = useReducedMotion();

  useEffect(() => {
    const block = ref.current;
    const root = block?.parentElement;
    if (!block || !root || off) return;
    const visibility = new IntersectionObserver(([entry]) => {
      block.dataset.run = entry.isIntersecting ? "on" : "";
    });
    visibility.observe(block);

    // One burst on pointer entry, at most once a second, fine pointers only.
    let last = 0;
    let timer = 0;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const enter = () => {
      const now = performance.now();
      if (!fine.matches || now - last < 1000) return;
      last = now;
      block.dataset.burst = "on";
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (block.dataset.burst = ""), 280);
    };
    root.addEventListener("pointerenter", enter);
    return () => {
      visibility.disconnect();
      window.clearTimeout(timer);
      root.removeEventListener("pointerenter", enter);
      block.dataset.run = "";
      block.dataset.burst = "";
    };
  }, [off]);

  return (
    <>
      <div ref={ref} className={css.scene} data-shared-words={copy.heroTitle === wordsFor(template, locale).heroTitle ? undefined : ""} aria-hidden="true">
        <i className={css.picture} />
        <i className={css.channel} data-channel="red" />
        <i className={css.channel} data-channel="cyan" />
        <i className={css.slice} data-slice="1" />
        <i className={css.slice} data-slice="2" />
        <i className={css.slice} data-slice="3" />
        <i className={css.scan} />
      </div>
      <div className={css.nav} aria-hidden="true">
        <span>SIGNAL LOSS</span>
        <span>{words.tour}</span>
      </div>
      <p className={css.cut} aria-hidden="true">
        {copy.heroTitle}
      </p>
      <p className={css.info}>
        <b>{words.record}</b>
        <span>{words.date}</span>
      </p>
    </>
  );
}
