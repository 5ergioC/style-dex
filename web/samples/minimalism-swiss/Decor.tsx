import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Swiss decor: the museum's header, the exhibition number, the red square, the three dates and the foot of the page. */
export function SwissDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <div className={css.header}>
        <b>Grafik Sammlung</b>
        {t.links.map((link) => (
          <span key={link}>{link}</span>
        ))}
      </div>
      <span className={css.number} aria-hidden="true">
        07
      </span>
      <i className={css.square} aria-hidden="true" />
      <ul className={css.events}>
        {t.events.map((event) => (
          <li key={event.date}>
            <b>{event.date}</b>
            {event.name}
          </li>
        ))}
      </ul>
      <div className={css.footer}>
        <span>12.03.–30.06.</span>
        <span>{t.open}</span>
        <b>{t.tickets}</b>
      </div>
    </>
  );
}
