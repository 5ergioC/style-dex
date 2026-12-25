import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { Rooms, StillThere } from "./Rooms";
import { decor } from "./words";

/**
 * Weirdcore decor: a corridor whose floor is a lawn and whose ceiling is the sky, somebody's front door standing
 * in it, and the page of the lost property office laid out on the grass. The pictures are real photographs, edited
 * and spoiled by scripts/art/weirdcore.py; the pink line is rendered with the photograph's own camera.
 */
export function WeirdcoreDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(decor, locale);
  const line = locale === "es" ? "es" : "en";
  return (
    <>
      <div className={css.place} aria-hidden="true">
        <i className={css.corridor} />
        <img className={css.shout} src={`/sample-img/weirdcore-word-${line}.webp`} alt="" />
        <img className={css.eye} src="/sample-img/weirdcore-eye.webp" alt="" />
        <span className={css.tag}>0417</span>
        <span className={css.sceneStamp}>98 2 30</span>
      </div>
      <header className={css.head}>
        <b>{words.office}</b>
        <span>{words.floor}</span>
        <span className={css.menu} aria-hidden="true">
          {words.menu.map((item, i) => (
            <u key={i}>{item}</u>
          ))}
        </span>
      </header>
      <StillThere {...words.still} />
      <Rooms plan={words.plan} rooms={words.rooms} />
      <table className={css.log}>
        <caption>{words.log.title}</caption>
        <thead>
          <tr>
            {words.log.head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {words.log.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, k) => (
                <td key={k}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3}>{words.log.foot}</td>
          </tr>
        </tfoot>
      </table>
      <section className={css.way}>
        <p>{words.way.title}</p>
        <ol>
          {words.way.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <figure className={css.house}>
        <img src="/sample-img/weirdcore-house.webp" alt="" width={380} height={285} />
        <figcaption>{words.house}</figcaption>
      </figure>
      <p className={css.leave}>
        <a href={`/${locale}/`}>{words.leave}</a> <span>{words.leaveNote}</span>
      </p>
    </>
  );
}
