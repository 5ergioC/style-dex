"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { random } from "../random";
import { wordsFor } from "../words";
import { Room } from "./Rooms";
import { words, type FlatId } from "./words";
import css from "./decor.module.css";

/** Where each flat is on the facade: floor row, first column and width. Column 9 is the lift shaft. */
const FLATS: [id: FlatId, row: number, column: number, span: number][] = [
  ["6A", 1, 1, 2], ["6B", 1, 3, 3], ["6C", 1, 6, 3],
  ["5A", 2, 1, 5], ["5B", 2, 6, 3], ["5C", 2, 10, 3], ["5D", 2, 13, 3],
  ["4A", 3, 1, 6], ["4B", 3, 7, 2], ["4C", 3, 10, 4],
  ["3A", 4, 1, 3], ["3B", 4, 4, 5], ["3C", 4, 10, 3], ["3D", 4, 13, 3],
  ["2A", 5, 1, 2], ["2B", 5, 3, 6], ["2C", 5, 10, 4],
  ["1A", 6, 1, 4], ["1B", 6, 5, 4], ["1C", 6, 10, 6],
];
const IDS = FLATS.map(([id]) => id);

/** Who is still awake at 23:00, 00:00 … 04:00. */
const AWAKE: FlatId[][] = [
  IDS.filter((id) => id !== "5B" && id !== "4B"),
  ["6A", "6B", "6C", "5C", "4A", "4C", "3A", "3B", "3C", "3D", "2B", "2C", "1C"],
  ["6B", "6C", "4C", "3A", "3B", "3D", "2B", "1C"],
  ["6B", "3A", "3D", "2B", "1C"],
  ["6B"],
  [],
];
const CLOCK = ["23:00", "00:00", "01:00", "02:00", "03:00", "04:00"];

/** Share of lit windows in the blocks far away, by hour. */
const FAR_LIT = [0.62, 0.45, 0.28, 0.14, 0.06, 0.02];
const FAR_BLOCKS = [
  { columns: 6, rows: 5 },
  { columns: 4, rows: 8 },
  { columns: 9, rows: 4 },
];

/** Stars in percent of the sky; the first is the moon. */
const STARS = [
  [82, 4], [4, 3], [22, 7], [45, 2], [64, 5], [96, 33], [95, 78], [73, 87], [84, 97], [61, 95],
] as const;

const FLOORS = 6;

/**
 * Net art decor: the house across the street, whose windows are form controls. Each window has a light
 * switch; the window switched twice in a row becomes "you", the door opens and the street has two people in
 * it. The template's two buttons work inside the piece: the narrator's own light, and waiting one hour.
 * Nothing navigates, opens windows, sounds or touches the history.
 */
export function NetArtDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const w = wordsFor(words, locale);
  const uid = useId();
  const anchor = useRef<HTMLDivElement>(null);
  const [hour, setHour] = useState(0);
  const [switched, setSwitched] = useState<Partial<Record<FlatId, boolean>>>({});
  const [asked, setAsked] = useState<FlatId | null>(null);
  const [you, setYou] = useState<FlatId | null>(null);
  const [myLight, setMyLight] = useState(false);
  const [floor, setFloor] = useState(3);
  // The open file of the cellar; -1 is the parent directory.
  const [file, setFile] = useState(0);
  const [letter, setLetter] = useState(0);
  const [line, setLine] = useState(w.start);

  // The two template buttons are drawn by the shared template, so they are wired from here.
  useEffect(() => {
    const frame = anchor.current?.closest("[data-sample]");
    const lamp = frame?.querySelector('[data-variant="primary"]');
    const wait = frame?.querySelector('[data-variant="secondary"]');
    if (!lamp || !wait) return;
    const flip = () => setMyLight((on) => !on);
    const pass = () => {
      setHour((h) => (h + 1) % CLOCK.length);
      setSwitched({});
      setAsked(null);
      setYou(null);
      setLine(w.start);
    };
    lamp.addEventListener("click", flip);
    wait.addEventListener("click", pass);
    return () => {
      lamp.removeEventListener("click", flip);
      wait.removeEventListener("click", pass);
    };
  }, [w]);

  useEffect(() => {
    anchor.current?.closest("[data-sample]")?.querySelector('[data-variant="primary"]')?.setAttribute("aria-pressed", String(myLight));
  }, [myLight]);

  // Once "you" is known the whole house puts its lights on to look.
  const isLit = (id: FlatId) => you !== null || (switched[id] ?? AWAKE[hour].includes(id));
  const lit = IDS.filter(isLit).length;

  const flick = (id: FlatId) => {
    const found = asked === id && you === null;
    setSwitched((s) => ({ ...s, [id]: !isLit(id) }));
    setAsked(found ? null : id);
    setYou(found ? id : null);
    setLine(found ? `${id}. ${w.flats[id].you}` : `${id}. ${w.once}`);
  };

  const look = (id: FlatId) => {
    if (!you && asked !== id) setLine(`${id}. ${w.flats[id].who}`);
  };

  const moveLift = (step: number) => {
    const next = Math.min(FLOORS, Math.max(1, floor + step));
    setFloor(next);
    setLine(`${w.liftAt} ${next}.`);
  };

  const walkPast = () => anchor.current?.closest("[data-sample]")?.querySelector<HTMLInputElement>('[data-part="input"]')?.focus();

  return (
    <>
      <div ref={anchor} className={css.sky} role="radiogroup" aria-label={w.sky} data-my-light={myLight || undefined}>
        {STARS.map(([left, top], i) => (
          <input
            key={i}
            type="radio"
            name={`${uid}-star`}
            className={css.star}
            data-moon={i === 0 || undefined}
            style={{ left: `${left}%`, top: `${top}%` }}
            aria-label={i ? `${w.star} ${i}` : w.moon}
            onChange={() => setLine(w.wish)}
          />
        ))}
      </div>

      <div className={css.night}>
        <p className={css.hour} aria-live="polite">
          <b>{CLOCK[hour]}</b> {w.hours[hour]}{" "}
          <span className={css.count}>
            ({lit} {w.lights[lit === 1 ? 0 : 1]})
          </span>
        </p>
        {you ? (
          <p className={css.answer} aria-live="polite">
            <b>{you}.</b> {w.flats[you].you}
          </p>
        ) : (
          <div className={css.inbox}>
            <p>
              {w.inbox}
            </p>
            <ul>
              {w.letters.map((item, i) => (
                <li key={item.subject}>
                  <span>{item.time}</span>
                  <button type="button" className={css.link} aria-expanded={letter === i} onClick={() => setLetter(i)}>
                    {item.subject}
                  </button>
                  {letter === i ? <q>{item.text}</q> : null}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className={css.house} role="group" aria-label={w.house}>
        <button type="button" className={css.skip} onClick={walkPast}>
          {w.skip}
        </button>
        <span className={css.wingLeft} aria-hidden="true" />
        <span className={css.wingRight} aria-hidden="true" />
        <span className={css.antenna} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div className={css.terrace} aria-hidden="true">
          <span className={css.pigeon}>
            <span className={css.brokenIcon} />
            {w.pigeon}
          </span>
          <span className={css.laundry}>
            {w.laundry.map((piece) => (
              <span key={piece}>{piece}</span>
            ))}
          </span>
        </div>

        {FLATS.map(([id, row, column, span]) => {
          const on = isLit(id);
          return (
            <div
              key={id}
              className={css.window}
              data-flat={id}
              data-lit={on || undefined}
              data-you={you === id || undefined}
              style={{ "--row": row, "--column": column, "--span": span } as CSSProperties}
              onPointerEnter={() => look(id)}
              onFocus={() => look(id)}
            >
              <label className={css.switch}>
                <input type="checkbox" className={css.check} checked={on} onChange={() => flick(id)} aria-label={`${id}, ${w.light}. ${w.flats[id].who}`} />
                <span aria-hidden="true">{id}</span>
                {asked === id ? <em aria-hidden="true">{w.onceMore}</em> : null}
              </label>
              {/* Stays mounted, so whatever was typed or chosen in a room is still there when its light comes back. */}
              <div className={css.room} hidden={you === id || (id === "4B" || id === "5B" ? on : !on)}>
                <Room id={id} locale={locale} uid={uid} lights={`${lit} ${w.lights[lit === 1 ? 0 : 1]}`} say={setLine} />
              </div>
              {id === "4B" && on && you !== id ? <div className={css.room}>{w.room.cushion}</div> : null}
              {you === id ? <strong className={css.you}>{w.you}</strong> : null}
            </div>
          );
        })}
        <span className={css.bathroom} style={{ "--row": 3 } as CSSProperties} aria-hidden="true" />
        <span className={css.bathroom} style={{ "--row": 5 } as CSSProperties} aria-hidden="true" />

        <div className={css.lift} role="group" aria-label={w.lift} style={{ "--floor": floor } as CSSProperties}>
          <button type="button" className={css.liftButton} aria-label={w.up} onClick={() => moveLift(1)} />
          <span className={css.shaft} aria-hidden="true">
            <span>{floor}</span>
          </span>
          <button type="button" className={css.liftButton} data-down aria-label={w.down} onClick={() => moveLift(-1)} />
        </div>
      </div>

      <div className={css.ground}>
        <button type="button" className={css.door} data-open={you ? true : undefined} onClick={() => setLine(you ? w.doorOpen : w.doorLocked)}>
          <span className={css.number} aria-hidden="true">
            14
          </span>
          <span>{w.door}</span>
          <span>{you ? w.open : w.locked}</span>
        </button>
        <label className={css.bells}>
          <span>{w.bells}</span>
          <select size={5} className={css.bellList} onChange={(event) => setLine(`${event.target.value}. ${w.flats[event.target.value as FlatId].who}`)}>
            {IDS.map((id) => (
              <option key={id} value={id}>
                {id} {w.flats[id].bell}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={css.far} aria-hidden="true">
        {FAR_BLOCKS.map(({ columns, rows }, block) => {
          const next = random(block * 31 + 5);
          return (
            <span key={`${block}-${hour}`} style={{ "--columns": columns } as CSSProperties}>
              {Array.from({ length: columns * rows }, (_, i) => (
                <input key={i} type="checkbox" className={css.check} tabIndex={-1} defaultChecked={next() < FAR_LIT[hour]} />
              ))}
            </span>
          );
        })}
      </div>
      <span className={css.shop} aria-hidden="true" />

      <div className={css.street}>
        <span className={css.bus}>
          <select className={css.select} aria-label={w.bus} defaultValue={w.stops[2]}>
            {w.stops.map((stop) => (
              <option key={stop}>{stop}</option>
            ))}
          </select>
          <span className={css.wheels} aria-hidden="true">
            <i />
            <i />
          </span>
        </span>
        <span className={css.people} data-together={you ? true : undefined}>
          {you ? <u>{w.you}</u> : null}
          <u>{w.me}</u>
        </span>
      </div>

      <div className={css.cellar}>
        <p className={css.path}>{w.cellar}</p>
        <table className={css.files}>
          <thead>
            <tr>
              {w.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <button type="button" className={css.link} data-visited={file === -1 || undefined} onClick={() => setFile(-1)}>
                  {w.parent}
                </button>
              </td>
              <td />
              <td>-</td>
              <td aria-live="polite">{file === -1 ? w.parentNote : null}</td>
            </tr>
            {w.files.map((item, i) => (
              <tr key={item.name}>
                <td>
                  <button type="button" className={css.link} data-visited={file === i || undefined} onClick={() => setFile(i)}>
                    {item.name}
                  </button>
                </td>
                <td>{item.date}</td>
                <td>{item.size}</td>
                <td aria-live="polite">{file === i ? item.note : null}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={css.signed}>{w.signed}</p>
      </div>

      <p className={css.status} role="status" data-live={line !== w.start || undefined}>
        {line}
      </p>
    </>
  );
}
