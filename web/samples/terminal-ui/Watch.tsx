"use client";

import { useId, useState, type ReactNode } from "react";
import { wordsFor } from "../words";
import { bigTime, block, Cells } from "./Cells";
import { COURSE, LAND, WATER } from "./chart";
import css from "./decor.module.css";
import { clock, DAY, height, highest, NOW, PORTS, rising, type Port } from "./tides";
import { watch } from "./words";

const metres = (value: number, locale: string) => (locale === "es" ? value.toFixed(1).replace(".", ",") : value.toFixed(1));

const TOP = 5;
const TIDE_ROWS = 10;
const PER_ROW = TOP / TIDE_ROWS;

/** One day of water as solid columns: past bright, still to come dim, above the quay in the warning colour. */
function TideChart({ port, day, cols, className, quayLabel, locale }: { port: Port; day: number; cols: number; className: string; quayLabel: string; locale: string }) {
  const step = DAY / cols;
  const nowCol = Math.floor(NOW / step);
  const quayRow = Math.floor((TOP - port.quay) / PER_ROW);
  const levels = Array.from({ length: cols }, (_, c) => Math.round((height(port, day * DAY + (c + 0.5) * step) / PER_ROW) * 8));
  const cell = (c: number, r: number) => block(levels[c] - (TIDE_ROWS - 1 - r) * 8);
  const layer = (keep: (c: number, r: number, char: string) => string) => Array.from({ length: TIDE_ROWS }, (_, r) => levels.map((_, c) => keep(c, r, cell(c, r))).join(""));
  const past = (c: number) => day === 0 && c <= nowCol;
  const flood = (r: number) => quayRow >= 0 && r < quayRow;

  const hourEvery = cols >= 48 ? 3 : 6;
  const hours = Array.from({ length: 24 / hourEvery }, (_, i) => i * hourEvery);
  const nowLeft = nowCol - 2;
  return (
    <div className={`${css.plot} ${className}`} aria-hidden="true">
      <div className={css.axis}>
        {[5, 4, 3, 2, 1].map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div className={css.layers} style={{ width: `${cols}ch` }}>
        <Cells rows={layer((c, r, char) => (char === " " && day === 0 && c === nowCol ? "│" : " "))} className={css.dim} />
        <Cells rows={layer((c, r, char) => (past(c) && !flood(r) ? char : " "))} className={css.water} />
        <Cells rows={layer((c, r, char) => (!past(c) && !flood(r) ? char : " "))} className={css.waterLater} />
        <Cells rows={layer((c, r, char) => (flood(r) ? char : r === quayRow && char === " " && !(past(c) && c === nowCol) ? "╌" : " "))} className={css.alert} />
      </div>
      <div className={css.quayMark} style={{ left: `${cols + 3}ch`, top: `calc(var(--row) * ${Math.max(0, quayRow)})` }}>
        {quayRow >= 0 && metres(port.quay, locale)}
        <i>{quayRow >= 0 && cols >= 48 && quayLabel}</i>
      </div>
      <div className={css.hours}>
        {hours.map((h) => {
          const left = (h * 60) / step;
          return day === 0 && left > nowLeft - 3 && left < nowLeft + 6 ? null : (
            <span key={h} style={{ left: `${left}ch` }}>
              {String(h).padStart(2, "0")}
            </span>
          );
        })}
        {day === 0 && (
          <b className={css.inverse} style={{ left: `${nowLeft}ch` }}>
            {clock(NOW)}
          </b>
        )}
      </div>
    </div>
  );
}

const BAR = 19;
const bar = (value: number) => ["█".repeat(Math.max(1, Math.round((value / 5.4) * BAR)))];

/**
 * The live half of the station: the list of ports is a native radio group, so arrow keys, click and touch all
 * work without key handlers, and the chart, the tide and the big clock follow it. `children` are the panes
 * that share the left column with the list.
 */
export function Watch({ locale, children }: { locale: string; children: ReactNode }) {
  const t = wordsFor(watch, locale);
  const [selected, setSelected] = useState(0);
  const [day, setDay] = useState(0);
  const id = useId();
  const port = PORTS[selected];
  const wait = port.high - NOW;
  const flooding = highest(port) > port.quay;
  const gauges: [string, number, string][] = [
    [t.high, highest(port), flooding ? css.alert : css.water],
    [t.quay, port.quay, css.dim],
    [t.now, height(port, NOW), css.water],
  ];

  return (
    <>
      <div className={css.left}>
        <fieldset className={`${css.pane} ${css.ports}`}>
          <legend className={css.title}>{t.ports}</legend>
          <div className={css.head} aria-hidden="true">
            {` ${t.portColumns[0].padEnd(13)}${t.portColumns[1].padStart(5)}   ${t.portColumns[2].padStart(11)}`}
          </div>
          {PORTS.map((p, i) => {
            const over = highest(p) > p.quay;
            return (
              <label key={p.name} className={css.port}>
                <input type="radio" name={`${id}port`} checked={i === selected} onChange={() => setSelected(i)} />
                <span>
                  {` ${p.name.padEnd(13)}${metres(height(p, NOW), locale).padStart(5)} `}
                  <i className={css.glyph}>{rising(p) ? "↑" : "↓"}</i>
                  {`  ${clock(p.high)}  ${metres(highest(p), locale)} `}
                  {over ? <b className={css.flag}>!</b> : " "}
                  {over && <em className={css.hidden}>{t.flooded}</em>}
                </span>
              </label>
            );
          })}
          <div className={css.legend} aria-hidden="true">
            <b className={css.alert}>!</b> {t.flooded}
          </div>
          <span className={css.note} aria-hidden="true">
            {selected + 1}/{PORTS.length}
          </span>
        </fieldset>
        {children}
      </div>

      <div
        className={`${css.pane} ${css.chart}`}
        aria-hidden="true"
        style={{ "--pan-x": Math.min(54, Math.max(0, port.at[0] - 17)), "--pan-y": Math.min(9, Math.max(0, port.at[1] - 6)) } as React.CSSProperties}
      >
        <span className={css.title}>{t.chart}</span>
        <div className={css.window}>
          <div className={css.sheet}>
            <Cells rows={WATER} className={css.depth} />
            <Cells rows={LAND} className={css.land} />
            <Cells rows={COURSE} className={css.alert} />
            {PORTS.map((p, i) => (
              <span
                key={p.name}
                className={i === selected ? css.here : css.place}
                style={{ left: `${p.at[0] + p.label[0]}ch`, top: `calc(var(--row) * ${p.at[1] + p.label[1]})` }}
              >
                {p.name}
              </span>
            ))}
            {PORTS.map((p, i) => (
              <i key={p.name} className={i === selected ? css.markHere : css.mark} style={{ left: `${p.at[0]}ch`, top: `calc(var(--row) * ${p.at[1]})` }} />
            ))}
          </div>
        </div>
        <span className={css.key}>
          <b className={css.alert}>- -</b> {t.chartNote}
        </span>
      </div>

      <section className={`${css.pane} ${css.tide}`} aria-label={`${t.tide}, ${port.name}`}>
        <span className={css.title}>
          {t.tide} <span className={css.quiet}>{t.metres}</span>
        </span>
        <div className={css.days} role="radiogroup" aria-label={t.dayPicker}>
          {t.days.map((name, i) => (
            <label key={name}>
              <input type="radio" name={`${id}day`} checked={i === day} onChange={() => setDay(i)} />
              <span>{name}</span>
            </label>
          ))}
        </div>
        <TideChart port={port} day={day} cols={48} className={css.forWide} quayLabel={t.quay} locale={locale} />
        <TideChart port={port} day={day} cols={32} className={css.forNarrow} quayLabel={t.quay} locale={locale} />
      </section>

      <section className={`${css.pane} ${css.detail}`} aria-live="polite">
        <span className={css.title}>{port.name}</span>
        <p>{t.nextHigh}</p>
        <span className={css.hidden}>{clock(port.high)}</span>
        <Cells rows={bigTime(clock(port.high))} className={css.big} />
        <p className={css.quiet}>{t.waiting(Math.floor(wait / 60), wait % 60)}</p>
        <dl className={css.gauges}>
          {gauges.map(([name, value, tone]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                {metres(value, locale)} m
                <Cells rows={bar(value)} className={tone} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
