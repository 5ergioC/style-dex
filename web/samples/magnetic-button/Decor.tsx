"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Magnetic button sample: a designer's page whose big round button leans toward the pointer. With a fine pointer
 * every magnet moves 0.4 of its offset (data token --magnet-strength) and its label 0.6 (--magnet-label-strength),
 * a parallax against the shell; the pull fades over the field around it instead of cutting off, and CSS springs
 * it back on leaving. The black dot is the pointer: it follows the real one while that is over the sample. At rest,
 * on touch and under reduced motion the page holds the pose of the photo.
 */

/** Reach of a small magnet's field beyond its edge, in px; the big button's grows with it (--magnet-radius: 80px). */
const REACH = 80;

/** 1 inside the button, easing to 0 at `reach` px beyond its edge (smoothstep), so the pull never jumps. */
const falloff = (dx: number, dy: number, halfW: number, halfH: number, reach: number) => {
  const outside = Math.hypot(Math.max(Math.abs(dx) - halfW, 0), Math.max(Math.abs(dy) - halfH, 0));
  const t = Math.min(outside / reach, 1);
  return 1 - t * t * (3 - 2 * t);
};

type Magnet = { element: HTMLElement; x: number; y: number; halfW: number; halfH: number; reach: number };

export function MagneticDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const layer = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const off = useReducedMotion();
  const t = wordsFor(page, locale);

  useEffect(() => {
    const root = layer.current?.parentElement;
    if (!root || off || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let magnets: Magnet[] = [];
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;

    // Home positions relative to the sample. Offsets ignore transforms, so a moving button measures the same.
    const measure = () => {
      magnets = [...root.querySelectorAll<HTMLElement>('[data-part="button"], [data-magnet]')].map((element) => {
        let x = element.offsetWidth / 2;
        let y = element.offsetHeight / 2;
        for (let node: HTMLElement | null = element; node && node !== root; node = node.offsetParent as HTMLElement | null) {
          x += node.offsetLeft;
          y += node.offsetTop;
        }
        const halfW = element.offsetWidth / 2;
        return { element, x, y, halfW, halfH: element.offsetHeight / 2, reach: Math.max(REACH * (halfW > 60 ? 1 : 0.4), halfW * 0.5) };
      });
    };
    const apply = () => {
      frame = 0;
      if (!pointer) return;
      const box = root.getBoundingClientRect();
      const px = pointer.x - box.left - root.clientLeft;
      const py = pointer.y - box.top - root.clientTop;
      dot.current?.style.setProperty("transform", `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`);
      for (const { element, x, y, halfW, halfH, reach } of magnets) {
        const pull = falloff(px - x, py - y, halfW, halfH, reach);
        const on = pull > 0.001;
        element.style.setProperty("--mx", `${on ? ((px - x) * pull).toFixed(1) : 0}px`);
        element.style.setProperty("--my", `${on ? ((py - y) * pull).toFixed(1) : 0}px`);
        element.dataset.pulled = on ? "on" : "";
      }
    };
    const enter = () => {
      measure();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (!magnets.length) measure();
      pointer = { x: event.clientX, y: event.clientY };
      root.dataset.live = "on";
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      delete root.dataset.live;
      dot.current?.style.removeProperty("transform");
      for (const { element } of magnets) {
        element.style.removeProperty("--mx");
        element.style.removeProperty("--my");
        delete element.dataset.pulled;
      }
    };
    root.addEventListener("pointerenter", enter);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", reset);
    window.addEventListener("resize", measure);
    return () => {
      reset();
      root.removeEventListener("pointerenter", enter);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", measure);
    };
  }, [off]);

  return (
    <div ref={layer} className={css.page}>
      <div className={css.nav} aria-hidden="true">
        <span className={css.brand}>{t.brand}</span>
        <span className={css.links}>
          {t.nav.map((word) => (
            <i key={word} className={css.pill} data-magnet="">
              <b>{word}</b>
            </i>
          ))}
        </span>
      </div>
      <i className={css.zone} aria-hidden="true" />
      <div className={css.socials} aria-hidden="true">
        {["Dr", "In", "Gh"].map((word) => (
          <i key={word} className={css.round} data-magnet="">
            <b>{word}</b>
          </i>
        ))}
      </div>
      <p className={css.hint}>{off ? copy.reduced : copy.magnetHint}</p>
      <span ref={dot} className={css.dot} aria-hidden="true" />
    </div>
  );
}
