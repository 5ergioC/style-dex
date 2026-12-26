"use client";

import { useId, useRef, useState } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { planner } from "./words";

/** Seed colours; the tonal roles for each live in sample.module.css (`.root:has([data-seed=…]:checked)`). */
const SEEDS = [
  { id: "purple", hex: "#6750A4" },
  { id: "green", hex: "#386A20" },
  { id: "blue", hex: "#0061A4" },
  { id: "orange", hex: "#9C4323" },
] as const;

const ICONS = [
  <circle key="today" cx="12" cy="12" r="5" fill="currentColor" stroke="none" />,
  <path key="plans" d="M5 7h14M5 12h14M5 17h9" />,
  <path key="saved" d="M12 19S4 14.500 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.500-8 10-8 10Z" />,
];
const CHIPS = ["all", "trips", "notes", "lists"];

/**
 * Material You sample: the trip planner around the four cards. The rail changes the greeting, the chips dim
 * what they filter out (CSS, from the checked radio), and the row under the big shape picks the seed colour,
 * which re-themes every surface at once (dynamic colour).
 */
export function MaterialYouDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(planner, locale);
  const name = useId();
  const rail = useRef<HTMLElement>(null);
  const [place, setPlace] = useState(0);
  const focusField = () => rail.current?.parentElement?.querySelector<HTMLInputElement>('[data-part="input"]')?.focus();

  return (
    <>
      <nav ref={rail} className={css.rail} aria-label={words.places[place].name}>
        <button type="button" className={css.fab} aria-label={words.compose} onClick={focusField}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20l1-4.500L15.500 5 19 8.500 8.500 19Zm12.500-16L18 2.500 21.500 6 20 7.500Z" fill="currentColor" />
          </svg>
        </button>
        {words.places.map((item, i) => (
          <button key={item.name} type="button" className={css.place} aria-current={i === place ? "true" : undefined} onClick={() => setPlace(i)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {ICONS[i]}
              {i === 0 ? <circle cx="12" cy="12" r="8" /> : null}
            </svg>
            {item.name}
          </button>
        ))}
      </nav>
      <div className={css.head}>
        <input className={css.search} type="search" placeholder={words.search} aria-label={words.search} />
        <p className={css.greeting} aria-live="polite">
          {words.places[place].title}
        </p>
        <div className={css.chips} role="radiogroup" aria-label={words.filter}>
          {words.chips.map((chip, i) => (
            <label key={chip}>
              <input type="radio" name={`${name}-chip`} data-chip={CHIPS[i]} defaultChecked={i === 0} />
              <span>{chip}</span>
            </label>
          ))}
        </div>
      </div>
      <aside className={css.soon}>
        <p className={css.soonTitle}>{words.soon}</p>
        {words.events.map((event) => (
          <div key={event.day} className={css.event}>
            <b>{event.day}</b>
            <p>
              {event.what}
              <small>{event.when}</small>
            </p>
          </div>
        ))}
        <i className={css.shape} aria-hidden="true" />
        <div className={css.seeds} role="radiogroup" aria-label={copy.seedColor}>
          {SEEDS.map((seed, i) => (
            <input
              key={seed.id}
              className={css.seed}
              type="radio"
              name={`${name}-seed`}
              value={seed.id}
              data-seed={seed.id}
              aria-label={seed.hex}
              defaultChecked={i === 0}
              style={{ backgroundColor: seed.hex }}
            />
          ))}
        </div>
      </aside>
    </>
  );
}
