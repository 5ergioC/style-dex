"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import css from "./decor.module.css";

/**
 * Glitch sample: a corrupted video still beside the headline. The photo ("Model Pose" by Daria Shevtsova,
 * StockSnap, CC0) is split into a red and a cyan channel that never quite line up, three horizontal slices
 * of it sit shifted sideways, and scan lines and noise run over it. At rest it is a frozen glitch frame;
 * with motion allowed the slices and channels jump in short irregular bursts (a few per 5 to 7 s, each
 * under 300 ms, far under three flashes per second), one burst also fires when the pointer enters the
 * sample, and the scan band rolls slowly. Loops pause off screen; nothing moves under reduced motion.
 */
export function GlitchDecor() {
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
    <div ref={ref} className={css.block} aria-hidden="true">
      <div className={css.picture}>
        <i className={css.channel} data-channel="red" />
        <i className={css.channel} data-channel="cyan" />
        <i className={css.slice} data-slice="1" />
        <i className={css.slice} data-slice="2" />
        <i className={css.slice} data-slice="3" />
      </div>
      <svg className={css.noise} focusable="false">
        <filter id="sd-glitch-noise" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85 0.6" numOctaves="1" seed="3" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.6 0 0 0 -0.7" />
        </filter>
        <rect width="100%" height="100%" filter="url(#sd-glitch-noise)" />
      </svg>
      <i className={css.scan} />
    </div>
  );
}
