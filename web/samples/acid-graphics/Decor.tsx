import type { CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { poster } from "./words";

/** Half hours after 23:00: start, length, name, and whether the set is live or closes the room. */
type Slot = { start: number; length: number; name: string; live?: boolean; close?: boolean };

const BATH: Slot[] = [
  { start: 0, length: 4, name: "Ulla Brine" },
  { start: 4, length: 2, name: "Low Kelvin", live: true },
  { start: 6, length: 5, name: "Ferrous b2b Tallow" },
  { start: 11, length: 5, name: "Marrow Index" },
  { start: 16, length: 4, name: "Ines Korr", close: true },
];

const PRESS: Slot[] = [
  { start: 1, length: 4, name: "Paper Moth" },
  { start: 5, length: 3, name: "Dry Point" },
  { start: 8, length: 2, name: "Halogene", live: true },
  { start: 10, length: 5, name: "Sister Burr" },
  { start: 15, length: 5, name: "Plate Nine", close: true },
];

const HOURS = Array.from({ length: 11 }, (_, i) => String((23 + i) % 24).padStart(2, "0"));
const clock = (slot: number) => `${String((23 + Math.floor(slot / 2)) % 24).padStart(2, "0")}:${slot % 2 ? "30" : "00"}`;

/** Bar widths of the ticket's invented code, in units: bar, gap, bar, gap... */
const CODE = [..."311213112221113121221131112312211321112"].map(Number);

/** One line of the chrome word. Wide pages show the whole word in the first line; phones break it in two. */
function Metal({ part }: { part: "first" | "second" }) {
  return (
    <div className={css.line} data-part-of-word={part}>
      <i className={css.bite} />
      <i className={css.chrome} />
      <i className={css.shine} />
    </div>
  );
}

function Room({ name, slots, live, close }: { name: string; slots: Slot[]; live: string; close: string }) {
  return (
    <div className={css.room}>
      <p className={css.roomName}>{name}</p>
      <ol className={css.slots}>
        {slots.map((slot) => (
          <li
            key={slot.name}
            className={css.slot}
            data-live={slot.live || undefined}
            style={{ "--start": slot.start + 1, "--length": slot.length } as CSSProperties}
          >
            <time>{clock(slot.start)}</time> <b>{slot.name}</b>
            {slot.live ? <span> {live}</span> : null}
            {slot.close ? <span> {close}</span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Barcode() {
  let y = 0;
  return (
    <svg className={css.code} viewBox={`0 0 20 ${CODE.reduce((sum, n) => sum + n, 0)}`} preserveAspectRatio="none" aria-hidden="true">
      {CODE.map((n, i) => {
        y += n;
        return i % 2 ? null : <rect key={i} y={y - n} width="20" height={n} />;
      })}
    </svg>
  );
}

/**
 * Acid graphics decor: the poster of VITRIOL, an invented club night in a former etching works. The chrome word,
 * the sleeve and the drawings come from scripts/art/acid-graphics.mjs and .py. Each piece is an item of the
 * page grid in sample.module.css, next to the template's own parts.
 */
export function AcidGraphicsDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(poster, locale);
  return (
    <>
      <ul className={css.strip}>
        <li>VTR—014</li>
        {words.strip.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className={css.stage} aria-hidden="true">
        <Metal part="first" />
        <Metal part="second" />
        <span className={css.edge} data-side="left">{words.edgeLeft}</span>
        <span className={css.edge} data-side="right">{words.edgeRight}</span>
      </div>

      <div className={css.date}>
        <p className={css.day}>13.02</p>
        <p className={css.when}>
          <b>{words.weekday}</b>
          <span>{words.until}</span>
        </p>
      </div>

      <p className={css.address}>
        {words.address.map((row) => (
          <span key={row}>{row}</span>
        ))}
      </p>

      <div className={css.ticket}>
        <div className={css.stub} aria-hidden="true">
          <span>Nº 0413</span>
          <Barcode />
        </div>
        <i className={css.sigil} aria-hidden="true" />
        <i className={css.hologram} aria-hidden="true" />
        <p className={css.ticketName}>{words.ticket}</p>
        <p className={css.admit}>{words.admit}</p>
        <dl className={css.tiers}>
          {words.tiers.map((tier) => (
            <div key={tier.name} data-gone={tier.gone || undefined}>
              <dt>{tier.name}</dt>
              <dd>{tier.note}</dd>
              <dd>€{tier.price}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={css.times}>
        <ol className={css.hours} aria-hidden="true">
          {HOURS.map((hour) => (
            <li key={hour}>{hour}</li>
          ))}
        </ol>
        <Room name={words.bath} slots={BATH} live={words.live} close={words.close} />
        <Room name={words.press} slots={PRESS} live={words.live} close={words.close} />
      </div>

      <div className={css.release}>
        <i aria-hidden="true" />
        <p>
          <b>{words.release}</b>
          <span>{words.releaseNote}</span>
        </p>
      </div>

      <figure className={css.drawing} aria-hidden="true">
        <i />
        <figcaption>{words.drawing}</figcaption>
      </figure>

      <i className={css.hand} aria-hidden="true" />

      <ul className={css.fine}>
        {words.fine.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <i className={css.band} aria-hidden="true" />
    </>
  );
}
