import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Brutalism decor: the lead with its highlighted date and link (the template's plain one stays for assistive tech), and the archive table. */
export function BrutalismDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <p className={css.lead} aria-hidden="true">
        {copy.heroLead.split(new RegExp(`(${t.date}|${t.link})`)).map((part, i) =>
          part === t.date ? <mark key={i}>{part}</mark> : part === t.link ? <u key={i}>{part}</u> : part,
        )}
      </p>
      <table className={css.table}>
        <tbody>
          {t.rows.map((row) => (
            <tr key={row.name}>
              <td>{row.year}</td>
              <td>
                <u data-seen={row.seen ? "" : undefined}>{row.name}</u>
              </td>
              <td>{row.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
