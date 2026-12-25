"use client";

import { useState, type ReactNode } from "react";
import { wordsFor } from "../words";
import { words, type FlatId } from "./words";
import css from "./decor.module.css";

type RoomWords = (typeof words)["en"]["room"];
type RoomProps = { r: RoomWords; who: string; uid: string; lights: string; say: (line: string) => void };

/** Which piano keys have a black key to their right: C D _ F G A _ C D _ */
const SHARPS = [0, 1, 3, 4, 5, 7, 8];

/** How the guests stand at the party: x and y in percent, front row last. */
const GUESTS = [
  [6, 4], [30, 0], [55, 6], [81, 1],
  [17, 34], [43, 30], [67, 36], [92, 28],
  [30, 62], [76, 64],
] as const;

function Piano({ r, who, say }: RoomProps) {
  return (
    <span className={css.piano} role="group" aria-label={who}>
      {r.notes.map((note, i) => (
        <button key={i} type="button" className={css.key} data-sharp={SHARPS.includes(i) || undefined} onClick={() => say(`(${note})`)}>
          {note}
        </button>
      ))}
    </span>
  );
}

function Telephone({ r }: RoomProps) {
  const [calls, setCalls] = useState(0);
  return (
    <span className={css.phone} aria-live="polite">
      <span aria-hidden="true">555 0142</span>
      <button type="button" className={css.link} data-visited={calls > 0 || undefined} onClick={() => setCalls(calls + 1)}>
        {calls ? r.stillBusy : r.busy}
      </button>
      <span aria-hidden="true">{".".repeat(calls % 12)}</span>
    </span>
  );
}

function Owner({ r, lights }: RoomProps) {
  const [paid, setPaid] = useState(0);
  return (
    <span className={css.owner} aria-live="polite">
      <span>{paid ? r.paid : `${lights}.`}</span>
      <button type="button" className={css.button} onClick={() => setPaid(paid + 1)}>
        {r.rent} {400 + paid * 20}
      </button>
    </span>
  );
}

/** What each neighbour is made of. Every room is one kind of thing a 1998 browser could show. */
const ROOMS: Record<FlatId, (props: RoomProps) => ReactNode> = {
  "6A": ({ r }) => (
    <label className={css.one}>
      {r.one}
      <input className={css.input} size={1} maxLength={1} defaultValue="i" />
    </label>
  ),
  "6B": ({ r, who, uid }) => (
    <span className={css.list} role="radiogroup" aria-label={who}>
      {r.asleep.map((word, i) => (
        <label key={i}>
          <input type="radio" className={css.radio} name={`${uid}-asleep`} defaultChecked={i === 2} /> {word}
        </label>
      ))}
    </span>
  ),
  "6C": ({ r, who }) => <textarea className={css.input} aria-label={who} defaultValue={r.novel} spellCheck={false} />,
  "5A": ({ r, who }) => (
    <span className={css.days} role="group" aria-label={who}>
      {r.days.map((day, i) => (
        <label key={i}>
          {day}
          <input type="checkbox" className={css.check} defaultChecked={i < 3} />
        </label>
      ))}
    </span>
  ),
  "5B": () => <code className={css.hidden}>{'<input type="hidden">'}</code>,
  "5C": ({ r, who }) => (
    <select className={css.select} aria-label={who} defaultValue={r.dinner[3]}>
      {r.dinner.map((dish) => (
        <option key={dish}>{dish}</option>
      ))}
    </select>
  ),
  "5D": ({ r }) => (
    <span className={css.missing}>
      <b>{r.notFound}</b>
      <span>{r.notFoundWhy}</span>
    </span>
  ),
  "4A": ({ r }) => (
    <span className={css.frames}>
      <span>{r.she}</span>
      <span>{r.he}</span>
    </span>
  ),
  // Two radio buttons of one group: only one eye can be filled, so choosing the other makes the cat wink.
  "4B": ({ who, uid }) => (
    <span className={css.cat} role="radiogroup" aria-label={who}>
      <input type="radio" className={css.radio} name={`${uid}-cat`} aria-label="<" defaultChecked />
      <input type="radio" className={css.radio} name={`${uid}-cat`} aria-label=">" />
    </span>
  ),
  "4C": ({ r }) => (
    <label className={css.secret}>
      {r.secret}
      <input type="text" className={css.input} defaultValue="********" maxLength={8} autoComplete="off" />
    </label>
  ),
  "3A": () => (
    <span className={css.tank} aria-hidden="true">
      <span className={css.fish}>
        <span>{"<><"}</span>
        <span>{"><>"}</span>
      </span>
      <span className={css.gravel} />
    </span>
  ),
  "3B": Piano,
  "3C": ({ r, who }) => (
    <span className={css.complaint}>
      <textarea className={css.input} aria-label={who} defaultValue={r.complaint} spellCheck={false} />
      <button type="button" className={css.button} disabled>
        {r.send}
      </button>
    </span>
  ),
  "3D": Telephone,
  "2A": ({ who }) => (
    <span className={css.noughts} role="group" aria-label={who}>
      {Array.from({ length: 9 }, (_, i) => (
        <input key={i} type="checkbox" className={css.check} aria-label={`${i + 1}`} defaultChecked={[0, 1, 4, 5, 6].includes(i)} />
      ))}
    </span>
  ),
  "2B": ({ r, who, uid, say }) => (
    <span className={css.party} role="radiogroup" aria-label={who}>
      {GUESTS.map(([left, top], i) => (
        <label key={i} style={{ left: `${left}%`, top: `${top}%` }}>
          <input type="radio" className={css.radio} name={`${uid}-party`} aria-label={r.guests[i]} defaultChecked={i === 5} onChange={() => say(`2B: ${r.guests[i]}.`)} />
        </label>
      ))}
    </span>
  ),
  "2C": ({ r, who }) => (
    <span className={css.cups}>
      <input className={css.input} aria-label={who} defaultValue={r.goodNight} />
      <input className={css.input} aria-label={r.otherCup} />
    </span>
  ),
  "1A": Owner,
  "1B": ({ r }) => (
    <span className={css.broken}>
      <span className={css.brokenIcon} aria-hidden="true" />
      {r.picture}
    </span>
  ),
  "1C": ({ r }) => <span className={css.television}>{r.television}</span>,
};

type Props = { id: FlatId; locale: string } & Pick<RoomProps, "uid" | "lights" | "say">;

export function Room({ id, locale, ...rest }: Props) {
  const w = wordsFor(words, locale);
  const Content = ROOMS[id];
  return <Content r={w.room} who={w.flats[id].who} {...rest} />;
}
