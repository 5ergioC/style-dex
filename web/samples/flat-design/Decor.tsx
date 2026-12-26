"use client";

import { useState, type CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page } from "./words";

/**
 * Flat design sample: Ticktock's navigation bar and its flat phone. The four bars of the phone are shifts;
 * pressing one moves it a slot down and the speech bubble says who was told.
 */
export function FlatDesignDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  /** Slot of each shift, by shift. */
  const [slots, setSlots] = useState([0, 1, 2, 3]);
  const [moved, setMoved] = useState<number | null>(null);

  const moveDown = (shift: number) => {
    setSlots((now) => {
      const next = (now[shift] + 1) % now.length;
      return now.map((slot, i) => (i === shift ? next : slot === next ? now[shift] : slot));
    });
    setMoved(shift);
  };

  return (
    <>
      <header className={css.nav}>
        <b>Ticktock</b>
        <span className={css.menu} aria-hidden="true">
          {words.menu.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </header>
      <div className={css.art}>
        <i className={css.sun} />
        <div className={css.phone}>
          <div className={css.screen}>
            {words.shifts.map((shift, i) => (
              <button
                key={shift}
                type="button"
                className={css.shift}
                style={{ "--slot": slots[i] } as CSSProperties}
                aria-label={`${words.move} ${shift}`}
                onClick={() => moveDown(i)}
              >
                {shift}
              </button>
            ))}
          </div>
        </div>
        <p className={css.bubble} role="status">
          {moved === null ? words.hint : `${words.shifts[moved]} ${words.told}`}
        </p>
      </div>
    </>
  );
}
