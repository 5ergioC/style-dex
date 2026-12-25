import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { Cells, columns } from "./Cells";
import { MOON } from "./chart";
import css from "./decor.module.css";
import { Watch } from "./Watch";
import { watch } from "./words";

/** Due time, direction, boat (null is the ferry), port, berth, and whether it is late. */
const BOATS: [string, "→" | "←", string | null, string, string, boolean?][] = [
  ["14:40", "←", "Petrel II", "Tarrow", "B3"],
  ["14:55", "→", null, "Corrow", "A1"],
  ["15:10", "→", "Marrowfat", "Mewstane", "C2", true],
  ["15:30", "←", "Ida May", "Ardle", "B1"],
  ["15:45", "→", "Gudrun", "Old Slip", "C4"],
  ["16:05", "→", "Bramble", "Sallow", "B3"],
  ["16:20", "←", null, "Corrow", "A1"],
  ["17:00", "→", "Tern", "Gannet", "C1"],
  ["17:35", "→", "Slow Hilda", "Kelpie", "B2", true],
];

/** Wind for the next 24 hours, in knots. */
const WIND = [14, 14, 13, 13, 12, 11, 12, 13, 14, 16, 17, 19, 20, 22, 24, 25, 27, 27, 26, 24, 22, 21, 19, 18];
const STRONG = 22;
const WIND_BARS = columns(WIND.map((knots) => knots / 30), 4);
const pick = (strong: boolean) => WIND_BARS.map((row) => [...row].map((cell, i) => (WIND[i] >= STRONG === strong ? cell : " ")).join(""));

const SCROLL = [..."░░░░░░░██"];
/** Two short lights every ten seconds, one cell to the second or so. */
const FLASHES = ["█ █       █ █       █ █ "];
const DARK = ["╌".repeat(24)];
const RULER = "1...5....10...15...20...25...30.";
const TEST_STRIP = ["▁▂▃▄▅▆▇█▇▆▅▄▃▂▁ ⠁⠃⠇⡇⣇⣧⣷⣿⣷⣧⣇⡇⠇⠃⠁"];

/**
 * Terminal UI decor: Kittiwake, the harbour watch of an invented sound, as people would open it over ssh. One
 * size of type on a grid of 1ch by one --row; every pane, chart and block fills whole cells. The template's
 * hero is the dialog over the chart, its card a notice, its specimen the label printer and its field the prompt.
 */
export function TerminalDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(watch, locale);
  const [due, boat, port, berth] = t.boatColumns;
  return (
    <>
      <div className={css.bar} aria-hidden="true">
        <b>kittiwake</b>
        <span className={css.wideOnly}>{t.place}</span>
        <span className={css.channel}>
          <i className={css.lamp} />
          {t.channel}
        </span>
        <b>{t.today}</b>
      </div>

      <Watch locale={locale}>
        <section className={`${css.pane} ${css.boats}`} aria-label={t.boats}>
          <span className={css.title}>{t.boats}</span>
          <div className={css.head} aria-hidden="true">
            {`${due.padEnd(8)}${boat.padEnd(13)}${port.padEnd(8)}${berth.padStart(6)}`}
          </div>
          <ul>
            {BOATS.map(([time, way, name, place, slot, late]) => (
              <li key={time}>
                <span className={late ? css.alert : undefined}>{time}</span> <i className={css.glyph}>{way}</i> <b>{(name ?? t.ferry).padEnd(13)}</b>
                {place.padEnd(8)}
                {late ? <span className={css.alert}>{t.late.padStart(6)}</span> : slot.padStart(6)}
              </li>
            ))}
          </ul>
          <span className={css.note} aria-hidden="true">
            {t.boatsNote}
          </span>
        </section>
        <section className={`${css.pane} ${css.weather}`} aria-label={t.weather}>
          <span className={css.title}>{t.weather}</span>
          <div className={css.sky} aria-hidden="true">
            <span className={css.quiet}>{t.wind}</span>
            <span className={css.quiet}>{t.moon}</span>
            <div className={css.layers}>
              <Cells rows={pick(false)} className={css.water} />
              <Cells rows={pick(true)} className={css.alert} />
            </div>
            <Cells rows={MOON} className={css.land} />
            <span className={css.quiet}>{"15    21    03    09"}</span>
          </div>
          {t.weatherLines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </section>
      </Watch>

      <section className={`${css.pane} ${css.radio}`} aria-label={t.radio}>
        <span className={css.title}>
          {t.radio} <span className={css.quiet}>12</span>
        </span>
        <ol>
          {t.calls.map(([time, who, text], i) => (
            <li key={i}>
              <span className={css.quiet}>{time}</span>
              <b className={who ? undefined : css.land}>{who || t.watch}</b>
              <span>{text}</span>
            </li>
          ))}
        </ol>
        <Cells rows={SCROLL} className={css.scroll} />
        <span className={css.note} aria-hidden="true">
          {t.radioNote}
        </span>
      </section>

      <span className={css.noticeTag} aria-hidden="true">
        {t.notice}
      </span>
      <span className={css.printerTag} aria-hidden="true">
        {t.labels}
      </span>
      <div className={css.strip} aria-hidden="true">
        <span className={css.quiet}>{RULER}</span>
        <Cells rows={TEST_STRIP} />
      </div>
      <div className={css.rhythm} aria-hidden="true">
        <span className={css.quiet}>{t.charted}</span>
        <Cells rows={FLASHES} className={css.land} />
        <span className={css.quiet}>{t.tonight}</span>
        <Cells rows={DARK} className={css.alert} />
      </div>

      <div className={css.foot} aria-hidden="true">
        {t.keys.map(([key, does]) => (
          <span key={key}>
            <b>{key}</b> {does}
          </span>
        ))}
        <span className={css.host}>ssh watch@kittiwake</span>
      </div>
    </>
  );
}
