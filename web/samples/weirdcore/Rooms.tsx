"use client";

import { useState } from "react";
import css from "./decor.module.css";
import { ROOMS, type Room } from "./words";

type PlanProps = {
  plan: { title: string; note: string; here: string; look: string };
  rooms: Record<Room, { name: string; photo: string; note: string }>;
};

/** No such days, or not for this building. */
const TAKEN: Record<Room, string> = {
  waiting: "98 2 30",
  pool: "98 6 31",
  classroom: "87 9 14",
  stairs: "98 2 30",
  bedroom: "00 0 00",
  corridor: "98 2 30",
  carpark: "11 11 31",
};

const photoOf = (room: Room) => `/sample-img/weirdcore-${room}.webp`;

/** The floor plan: every room is a small photograph and a button; the chosen one is shown large beside it. */
export function Rooms({ plan, rooms }: PlanProps) {
  const [room, setRoom] = useState<Room>("carpark");
  return (
    <>
      <section className={css.plan} aria-label={plan.title}>
        <p className={css.planTitle}>{plan.title}</p>
        <div className={css.walls} role="group" aria-label={plan.look}>
          {ROOMS.map((id, i) => (
            <button key={id} type="button" className={css.room} data-room={id} aria-pressed={id === room} onClick={() => setRoom(id)}>
              <span className={css.view} style={{ backgroundImage: `url(${photoOf(id)})` }} aria-hidden="true" />
              <span className={css.number}>
                {201 + i}
                <span className={css.roomName}> {rooms[id].name}</span>
              </span>
              {id === "waiting" || id === "bedroom" ? (
                <span className={css.here} aria-hidden="true">
                  {plan.here}
                </span>
              ) : null}
            </button>
          ))}
        </div>
        <p className={css.planNote}>{plan.note}</p>
      </section>
      <figure className={css.look} aria-live="polite">
        <span className={css.photo}>
          <img src={photoOf(room)} alt={rooms[room].photo} width={380} height={285} />
          <span className={css.stamp} aria-hidden="true">
            {TAKEN[room]}
          </span>
        </span>
        <figcaption>
          <b>
            {201 + ROOMS.indexOf(room)}. {rooms[room].name}
          </b>
          {rooms[room].note}
        </figcaption>
      </figure>
    </>
  );
}

type StillProps = { title: string; ask: string; yes: string; notYet: string; answers: [string, string] };

/** A system message with two choices and no way to be finished with it. */
export function StillThere({ title, ask, yes, notYet, answers }: StillProps) {
  const [answer, setAnswer] = useState<string | null>(null);
  return (
    <section className={css.still} aria-label={title}>
      <p className={css.bar}>{title}</p>
      <p className={css.ask} aria-live="polite">
        {answer ?? ask}
      </p>
      <div className={css.choices}>
        <button type="button" onClick={() => setAnswer(answers[0])}>
          {yes}
        </button>
        <button type="button" onClick={() => setAnswer(answers[1])}>
          {notYet}
        </button>
      </div>
    </section>
  );
}
