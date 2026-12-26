"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { bank } from "./words";

/** Most the card leans toward the pointer, in degrees. */
const LEAN = 9;
/** Not a real number: it fails the check digit on purpose. */
const HIDDEN = "4821 •••• •••• 0937";
const SHOWN = "4821 0000 0000 0937";

/**
 * Glassmorphism sample: lumen's bar, the three orbs behind the glass and the debit card. The card leans toward
 * the pointer, so the frosted colours slide under it, and a press shows or hides its number. The orbs drift
 * slowly and stop off screen and under reduced motion.
 */
export function GlassBankDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(bank, locale);
  const orbs = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const element = orbs.current;
    const host = element?.parentElement;
    if (!element || !host) return;
    const observer = new IntersectionObserver(([entry]) => element.toggleAttribute("data-offscreen", !entry.isIntersecting));
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  const lean = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.style.transform = `perspective(60rem) rotateX(${(-y * LEAN).toFixed(1)}deg) rotateY(${(x * LEAN).toFixed(1)}deg)`;
  };

  return (
    <>
      <div ref={orbs} className={css.orbs} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <header className={css.nav}>
        <b>lumen</b>
        <span aria-hidden="true">{words.menu}</span>
      </header>
      <button
        type="button"
        className={css.debit}
        onPointerMove={lean}
        onPointerLeave={(event) => event.currentTarget.style.removeProperty("transform")}
        onClick={() => setOpen((now) => !now)}
      >
        <span className="visually-hidden">{open ? words.hide : words.show}</span>
        <span className={css.brand}>
          {words.card}
          <i className={css.chip} />
        </span>
        <span className={css.number}>{open ? SHOWN : HIDDEN}</span>
        <span className={css.holder}>
          <span>
            {words.holder}
            <b>Inés Arroyo</b>
          </span>
          <span>
            {words.expires}
            <b>09/28</b>
          </span>
        </span>
      </button>
      <b className={css.paid}>{words.paid}</b>
    </>
  );
}
