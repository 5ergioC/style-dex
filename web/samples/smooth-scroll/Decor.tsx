"use client";

import { useEffect, useId, useRef } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { page } from "./words";
import css from "./decor.module.css";

/** Degrees of lean per pixel scrolled in a frame, and the most it may lean. */
const LEAN = 0.16;
const LEAN_MAX = 7;

/**
 * Smooth scroll sample: a photographer's portfolio in its own scroll box. Wheel input is eased toward its target
 * (lerp 0.1), and the page leans and smears with the speed of the scroll, then settles into the pose of the photo.
 * The distance never changes; the scrollbar, keys and touch stay native, and at either end the wheel goes on to
 * the site. Under reduced motion the scroll is native and nothing leans further.
 */
export function SmoothScrollPageDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const marker = useRef<HTMLDivElement>(null);
  const off = useReducedMotion();
  const blur = `smear-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const t = wordsFor(page, locale);

  useEffect(() => {
    const root = marker.current?.parentElement;
    if (!root || off) return;
    let target = root.scrollTop;
    let last = root.scrollTop;
    let lean = 0;
    let easing = false;
    let frame = 0;
    const max = () => root.scrollHeight - root.clientHeight;

    const step = () => {
      if (easing) {
        const rest = target - root.scrollTop;
        if (Math.abs(rest) < 1) {
          root.scrollTop = target;
          easing = false;
        } else {
          // Chrome rounds scrollTop, so a step under half a pixel would never arrive.
          root.scrollTop += Math.sign(rest) * Math.max(Math.abs(rest) * 0.1, 0.6);
        }
      }
      const speed = root.scrollTop - last;
      last = root.scrollTop;
      const wanted = Math.max(-LEAN_MAX, Math.min(LEAN_MAX, speed * LEAN));
      lean += (wanted - lean) * 0.18;
      const settled = !easing && speed === 0 && Math.abs(lean) < 0.02;
      if (settled) lean = 0;
      root.style.setProperty("--lean", (-lean).toFixed(2));
      root.style.setProperty("--speed", Math.abs(lean).toFixed(2));
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const run = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * root.clientHeight : event.deltaY;
      const from = easing ? target : root.scrollTop;
      const next = Math.max(0, Math.min(max(), from + delta));
      if (Math.abs(next - from) < 1) return; // at an end: let the page scroll
      event.preventDefault();
      target = next;
      easing = true;
      run();
    };
    // The scrollbar, keys and touch move it on their own; it only leans along.
    const halt = () => {
      easing = false;
    };
    root.addEventListener("wheel", wheel, { passive: false });
    root.addEventListener("scroll", run, { passive: true });
    root.addEventListener("pointerdown", halt);
    root.addEventListener("keydown", halt);
    return () => {
      cancelAnimationFrame(frame);
      root.style.removeProperty("--lean");
      root.style.removeProperty("--speed");
      root.removeEventListener("wheel", wheel);
      root.removeEventListener("scroll", run);
      root.removeEventListener("pointerdown", halt);
      root.removeEventListener("keydown", halt);
    };
  }, [off]);

  return (
    <div ref={marker} className={css.page}>
      <svg width="0" height="0" className={css.defs} aria-hidden="true">
        <filter id={blur} x="-5%" y="-20%" width="110%" height="150%">
          <feGaussianBlur stdDeviation="0 6" />
        </filter>
      </svg>
      <div className={css.nav} aria-hidden="true">
        <span>Mara Lindqvist</span>
        <span>
          {t.nav.map((word) => (
            <i key={word}>{word}</i>
          ))}
        </span>
      </div>
      <p className={css.trail} style={{ filter: `url(#${blur})` }} aria-hidden="true">
        {copy.heroTitle}
      </p>
      <figure className={css.a} aria-hidden="true">
        <i className={css.photo} data-photo="skylight" />
        <figcaption>
          <span>{t.courtyard}</span>
          <span>2024</span>
        </figcaption>
      </figure>
      <i className={css.b} aria-hidden="true" />
      <p className={css.label} aria-hidden="true">
        {t.brick}
        <br />
        2023
      </p>
      <p className={css.hint}>{off ? copy.reduced : copy.scrollHint}</p>
      <figure className={css.c} aria-hidden="true">
        <i className={css.photo} data-photo="site" />
        <figcaption>
          <span>{t.site}</span>
          <span>2022</span>
        </figcaption>
      </figure>
    </div>
  );
}
