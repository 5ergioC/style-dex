import { useId } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { consoleWords } from "./words";

/**
 * Silicon dreams decor: the main menu of an invented CD-ROM, "Orbis Somni". The plates are radio buttons that
 * change the picture in the viewport, and the drive's keys are their labels plus two checkboxes (motion, wire
 * view), so the console works from the keyboard without client code. The rooms, the frames, the keys and the
 * disc are renders made by scripts/art/silicon-dreams.py; pictures of rooms nobody opens are never loaded.
 */
export function SiliconDreamsDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(consoleWords, locale);
  const id = useId();
  const rooms = words.list.map((room, i) => ({ ...room, number: i + 1, input: `${id}room${i + 1}`, title: `${id}name${i + 1}`, about: `${id}about${i + 1}` }));
  const neighbour = (index: number, step: number) => rooms[(index + step + rooms.length) % rooms.length].input;

  return (
    <div className={css.console}>
      <header className={css.top}>
        <i className={css.mark} aria-hidden="true" />
        <p className={css.studio}>{words.studio}</p>
        <p className={css.reel}>{words.reel}</p>
        <ul className={css.lamps} aria-hidden="true">
          {words.lamps.map((lamp) => (
            <li key={lamp}>{lamp}</li>
          ))}
        </ul>
      </header>

      <div className={css.view}>
        <div className={css.screen} aria-hidden="true">
          {rooms.map((room) => (
            <i key={room.number} className={css.room} data-room={room.number} />
          ))}
          <i className={css.wires} />
        </div>
        <i className={css.serpent} aria-hidden="true" />
        <div className={css.status} aria-live="polite">
          <span aria-hidden="true">
            {rooms.map((room) => (
              <b key={room.number} data-room={room.number}>
                {room.number}/{rooms.length}
              </b>
            ))}
          </span>
          {rooms.map((room) => (
            <p key={room.number} id={room.about} data-room={room.number}>
              {room.caption}
            </p>
          ))}
        </div>
      </div>

      <div className={css.drive}>
        <p className={css.engraved} aria-hidden="true">
          {words.drive}
        </p>
        <div className={css.disc} aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <defs>
              <path id={`${id}ring`} d="M100 100m-57 0a57 57 0 1 1 114 0a57 57 0 1 1-114 0" />
            </defs>
            <circle cx="100" cy="100" r="51" fill="none" stroke="#1f2fb8" strokeWidth="34" />
            <circle cx="100" cy="100" r="39.5" fill="none" stroke="#fff" strokeWidth="9" />
            <circle cx="100" cy="100" r="39.5" fill="none" stroke="#0b0b12" strokeWidth="9" strokeDasharray="10.34 10.34" />
            <text fill="#fff" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="9.5">
              <textPath href={`#${id}ring`} textLength="352">
                {words.discRing}
              </textPath>
            </text>
          </svg>
          <i />
        </div>
        <div className={css.keys}>
          <span aria-hidden="true">
            {rooms.map((room, i) => (
              <label key={room.number} data-room={room.number} htmlFor={neighbour(i, -1)} />
            ))}
          </span>
          <label className={css.play}>
            <input type="checkbox" defaultChecked aria-label={words.motion} />
          </label>
          <span className={css.next} aria-hidden="true">
            {rooms.map((room, i) => (
              <label key={room.number} data-room={room.number} htmlFor={neighbour(i, 1)} />
            ))}
          </span>
        </div>
        <label className={css.wire}>
          <input type="checkbox" />
          <span>{words.wire}</span>
        </label>
        <div className={css.grille} aria-hidden="true" />
        <div className={css.volume} aria-hidden="true">
          <i />
          <span>{words.volume}</span>
        </div>
      </div>

      <fieldset className={css.plates}>
        <legend>{words.rooms}</legend>
        {rooms.map((room) => (
          <label key={room.number} className={css.plate} htmlFor={room.input}>
            <input type="radio" name={`${id}room`} id={room.input} value={room.number} defaultChecked={room.number === 1} aria-labelledby={room.title} aria-describedby={room.about} />
            <i aria-hidden="true" />
            <span className={css.plateText}>
              <span className={css.number}>
                {words.room} {room.number}
              </span>
              <strong id={room.title}>{room.name}</strong>
              <span className={css.traced}>
                <span className={css.tracedIn}>{words.traced} </span>
                {room.traced}
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className={css.monitor}>
        <div className={css.tube} aria-hidden="true">
          <i />
          <b>{words.model}</b>
        </div>
        <p>{words.modelSize}</p>
      </div>

      <p className={css.page} aria-hidden="true">
        {words.bookletPage}
      </p>

      <p className={css.address} aria-hidden="true">
        <span>{words.studio}</span>
        <span>{words.mailRoom}</span>
        <i />
      </p>

      <footer className={css.foot}>
        <p>{words.legal}</p>
        <p>{words.eject}</p>
      </footer>
    </div>
  );
}
