"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { nav } from "./words";

/** How far the lights lean toward the pointer, as a share of the sample's width. */
const LEAN = 0.07;

/**
 * Aurora UI sample: Fernlight's bar and customers, and the four lights of the photo. Each light drifts on its own
 * period and all of them lean slowly toward a mouse. The drift stops off screen; reduced motion shows the still
 * photo. "Start for free" goes to the email field.
 */
export function AuroraLightsDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lights = ref.current;
    const root = lights?.parentElement;
    if (!lights || !root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => lights.toggleAttribute("data-offscreen", !entry.isIntersecting));
    observer.observe(root);

    const lean = (x: number, y: number) => {
      lights.style.setProperty("--x", `${x.toFixed(1)}px`);
      lights.style.setProperty("--y", `${y.toFixed(1)}px`);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reduce.matches) return;
      const box = root.getBoundingClientRect();
      lean(((event.clientX - box.left) / box.width - 0.5) * 2 * LEAN * box.width, ((event.clientY - box.top) / box.height - 0.5) * LEAN * box.width);
    };
    const onLeave = () => lean(0, 0);
    const onClick = (event: MouseEvent) => {
      const button = (event.target as Element).closest('[data-part="button"]');
      if (button && button.getAttribute("data-variant") !== "secondary") root.querySelector<HTMLInputElement>('[data-part="input"]')?.focus();
    };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("click", onClick);
    return () => {
      observer.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <>
      <div ref={ref} className={css.sky} aria-hidden="true">
        <div className={css.lights}>
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <header className={css.nav}>
        <b>Fernlight</b>
        <span aria-hidden="true">
          {wordsFor(nav, locale).map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </header>
      <p className={css.logos} aria-hidden="true">
        <span>HALDEN</span>
        <span>quarry</span>
        <span>Moss&amp;Co</span>
        <span>VERTA</span>
      </p>
    </>
  );
}
