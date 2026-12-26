"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page } from "./words";

/** Stickers and goal of the photo: 18 collected, the bar at 68%. Each new sticker is worth 4%. */
const COLLECTED = 18;
const GOAL = 68;
const WORTH = 4;

/** Squash and bounce, as a ball of clay would. */
const bounce = (event: MouseEvent<HTMLButtonElement>) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  event.currentTarget.animate(
    [
      { transform: "none", easing: "ease-out" },
      { transform: "translateY(-70%) scale(0.94, 1.06)", offset: 0.3, easing: "ease-in" },
      { transform: "translateY(10%) scale(1.18, 0.8)", offset: 0.55, easing: "ease-out" },
      { transform: "translateY(-16%) scale(0.98, 1.02)", offset: 0.75, easing: "ease-in" },
      { transform: "none" },
    ],
    { duration: 800 },
  );
};

/**
 * Claymorphism sample: Pebble's bar and the two clay cards beside the hero. Tapping the stickers card earns
 * one more and moves the bar of the goal card (the template's card, through --goal). The ball bounces.
 */
export function ClayPebbleDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  const nav = useRef<HTMLElement>(null);
  const [stickers, setStickers] = useState(COLLECTED);

  useEffect(() => {
    nav.current?.parentElement?.style.setProperty("--goal", `${Math.min(100, GOAL + (stickers - COLLECTED) * WORTH)}%`);
  }, [stickers]);

  return (
    <>
      <header ref={nav} className={css.nav}>
        <b>Pebble</b>
        <span className={css.menu} aria-hidden="true">
          {words.menu}
        </span>
        <span className={css.signUp} aria-hidden="true">
          {words.signUp}
        </span>
      </header>
      <div className={css.board}>
        <p className={css.streak}>
          {words.streak}
          <b>{words.days}</b>
        </p>
        <button type="button" className={css.stickers} onClick={() => setStickers((now) => now + 1)}>
          {words.stickers}
          <span aria-live="polite">
            {stickers} {words.collected}
          </span>
          <svg key={stickers} viewBox="0 0 48 48" data-new={stickers > COLLECTED || undefined} aria-hidden="true">
            <path d="M24 5l5.800 11.800 13 1.900-9.400 9.200 2.200 12.900L24 34.700l-11.600 6.100 2.200-12.900-9.400-9.200 13-1.900Z" fill="#ffd166" stroke="#ffffff" strokeWidth="4" strokeLinejoin="round" />
          </svg>
          <small>{words.add}</small>
        </button>
        <button type="button" className={css.ball} tabIndex={-1} aria-hidden="true" onClick={bounce} />
      </div>
    </>
  );
}
