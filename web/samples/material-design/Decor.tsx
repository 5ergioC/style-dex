"use client";

import { useEffect, useRef } from "react";
import css from "./decor.module.css";

/** Surfaces that answer a press with an ink ripple, as in the 2014 spec: buttons and the cards. */
const PRESSABLE = '[data-part="button"], [data-part="card"], [data-part="specimen"], [data-part="field"]';

/**
 * Material Design sample: touch ripples. A press anywhere on a button or card grows a circle of ink
 * from the exact touch point until it covers the surface, then fades. Under reduced motion no ripple
 * is drawn; the sample's CSS still shows a flat pressed state layer.
 */
export function MaterialRippleDecor() {
  const probeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = probeRef.current?.parentElement;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onPointerDown = (event: PointerEvent) => {
      if (reduce.matches || event.button !== 0) return;
      const target = (event.target as Element | null)?.closest<HTMLElement>(PRESSABLE);
      if (!target || !root.contains(target)) return;
      // Clicks inside the text field focus it; the field card keeps its ripple for the label and helper.
      if ((event.target as Element).closest('[data-part="input"]')) return;

      const box = target.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      // Radius to the farthest corner, so the ink always ends covering the whole surface.
      const radius = Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));

      const ink = document.createElement("span");
      ink.className = css.ripple;
      ink.setAttribute("aria-hidden", "true");
      ink.style.left = `${x - radius}px`;
      ink.style.top = `${y - radius}px`;
      ink.style.width = ink.style.height = `${radius * 2}px`;
      ink.addEventListener("animationend", () => ink.remove(), { once: true });
      target.append(ink);
    };

    root.addEventListener("pointerdown", onPointerDown);
    return () => {
      root.removeEventListener("pointerdown", onPointerDown);
      root.querySelectorAll(`.${css.ripple}`).forEach((ink) => ink.remove());
    };
  }, []);

  return <span ref={probeRef} className={css.probe} aria-hidden="true" />;
}
