"use client";

import { useEffect, useRef } from "react";
import css from "./decor.module.css";

/** Surfaces that catch the Reveal light: the panels and the buttons (an input cannot draw a pseudo-element). */
const LIT = '[data-part="hero"], [data-part="card"], [data-part="specimen"], [data-part="field"], [data-part="button"]';

/**
 * Fluent Design sample: Reveal highlight. One light follows a fine pointer over the sample; every
 * panel and button reads its own position from it (--rx/--ry, in px from its own corner), so their
 * borders light up where the pointer is near and a soft glow sits under the pointer. With no pointer
 * over the sample, on touch screens and under reduced motion, the light parks between the hero and the
 * first card, so the still sample shows lit edges too.
 */
export function FluentRevealDecor() {
  const probeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = probeRef.current?.parentElement;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;

    /** Parked light: just above the first card, below the primary button (viewport coordinates). */
    const parked = () => {
      const anchor = root.querySelector('[data-part="card"]') ?? root;
      const box = anchor.getBoundingClientRect();
      return { x: box.left + box.width * 0.35, y: box.top - 6 };
    };

    const paint = () => {
      frame = 0;
      const light = pointer ?? parked();
      root.querySelectorAll<HTMLElement>(LIT).forEach((node) => {
        const box = node.getBoundingClientRect();
        node.style.setProperty("--rx", `${Math.round(light.x - box.left)}px`);
        node.style.setProperty("--ry", `${Math.round(light.y - box.top)}px`);
      });
      if (pointer) root.dataset.reveal = "on";
      else delete root.dataset.reveal;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (event: PointerEvent) => {
      if (reduce.matches || !fine.matches || event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };
    // The light is held in viewport coordinates, so a scroll under a still pointer must repaint.
    const onScroll = () => {
      if (pointer) schedule();
    };

    // Layout changes (resize, font load) move the parked light with the card.
    const sizer = new ResizeObserver(schedule);
    sizer.observe(root);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    reduce.addEventListener("change", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    schedule();

    return () => {
      sizer.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      reduce.removeEventListener("change", onLeave);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      delete root.dataset.reveal;
      root.querySelectorAll<HTMLElement>(LIT).forEach((node) => {
        node.style.removeProperty("--rx");
        node.style.removeProperty("--ry");
      });
    };
  }, []);

  return <span ref={probeRef} className={css.probe} aria-hidden="true" />;
}
