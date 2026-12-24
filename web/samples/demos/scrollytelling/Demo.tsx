"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { DemoProps } from "../types";
import css from "./demo.module.css";

/**
 * Scrollytelling, full screen: the sample's sticky bar chart and text steps, scaled up. A hero screen opens,
 * then the chart sticks to one half of the screen (the top on phones) while five steps scroll past it.
 * The step crossing the middle of the viewport (IntersectionObserver, no scroll listener) sets the chart's
 * state: all bars, one bar, the peak, a zoom, a new line layer. Only opacity and transform transition;
 * under reduced motion the states swap instantly and every step stays plain text in reading order.
 */

// Bar heights (% of the plot) from the boxed sample, and an illustrative second series for the last step.
const BARS = [34, 52, 40, 68, 46];
const LAYER = [30, 39, 50, 58, 63];
// Bar i is centred at 12% + 18% * i of the plot width (bars are 12% wide).
const centre = (i: number) => 12 + 18 * i;

type ChartState = { on: number[] | "all"; note?: "highlight" | "peak"; zoom?: boolean; layer?: boolean };
const STATES: ChartState[] = [
  { on: "all" },
  { on: [2], note: "highlight" },
  { on: [3], note: "peak" },
  { on: [2, 3], zoom: true },
  { on: [], layer: true },
];


export function ScrollytellingDemo({ name, copy }: DemoProps) {
  // `copy.scrollytelling` is merged into the messages files later; read it loosely until then.
  const t = copy.scrollytelling;
  const story = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const node = story.current;
    if (!node) return;
    // A thin band just below the middle of the viewport: the step inside it is the active one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-55% 0px -44% 0px" },
    );
    node.querySelectorAll("[data-step]").forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const state = STATES[active];
  const isOn = (i: number) => state.on === "all" || state.on.includes(i);
  const steps = [
    { title: t.step1Title, body: t.step1Body },
    { title: t.step2Title, body: t.step2Body },
    { title: t.step3Title, body: t.step3Body },
    { title: t.step4Title, body: t.step4Body },
    { title: t.step5Title, body: t.step5Body },
  ];
  const notes = [
    { key: "highlight", bar: 2, label: t.noteHighlight },
    { key: "peak", bar: 3, label: t.notePeak },
  ];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className={css.demo}>
      <header className={css.hero}>
        <p className={css.eyebrow}>{name}</p>
        <h1 className={css.title}>{t.title}</h1>
        <p className={css.lead}>{t.lead}</p>
        <div className={css.heroBars} aria-hidden="true">
          {BARS.map((height, i) => (
            <span key={i} style={{ height: `${height}%` }} data-on={i === 3 ? "true" : undefined} />
          ))}
        </div>
        <p className={css.cue} aria-hidden="true">
          {copy.scroll} ↓
        </p>
      </header>

      <section className={css.story} ref={story} aria-label={name}>
        <div className={css.graphic} aria-hidden="true">
          <div className={css.chartHead}>
            <span>{t.chartCaption}</span>
            <span className={css.counter}>
              {pad(active + 1)} / {pad(STATES.length)}
            </span>
          </div>
          <div className={css.frame}>
            <div className={css.plot} data-zoom={state.zoom ? "true" : undefined}>
              {BARS.map((height, i) => (
                <span
                  key={i}
                  className={css.bar}
                  style={{ "--x": `${centre(i)}%`, "--h": `${height}%` } as CSSProperties}
                  data-on={isOn(i) ? "true" : undefined}
                />
              ))}
              {notes.map((note) => (
                <span
                  key={note.key}
                  className={css.note}
                  style={{ "--x": `${centre(note.bar)}%`, "--h": `${BARS[note.bar]}%` } as CSSProperties}
                  data-on={state.note === note.key ? "true" : undefined}
                >
                  {note.label}
                </span>
              ))}
              <div className={css.layer} data-on={state.layer ? "true" : undefined}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polyline points={LAYER.map((v, i) => `${centre(i)},${100 - v}`).join(" ")} />
                </svg>
                {LAYER.map((v, i) => (
                  <span
                    key={i}
                    className={css.dot}
                    style={{ "--x": `${centre(i)}%`, "--h": `${v}%`, "--delay": `${i * 70}ms` } as CSSProperties}
                  />
                ))}
                <span
                  className={css.layerLabel}
                  style={{ "--x": `${centre(4)}%`, "--h": `${LAYER[4]}%` } as CSSProperties}
                >
                  {t.noteLayer}
                </span>
              </div>
            </div>
          </div>
          <div className={css.rail}>
            {STATES.map((_, i) => (
              <span key={i} data-on={i <= active ? "true" : undefined} />
            ))}
          </div>
        </div>

        <ol className={css.steps}>
          {steps.map((step, i) => (
            <li key={i} data-step={i} data-active={active === i ? "true" : undefined}>
              <div className={css.card}>
                <span className={css.number} aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <h2>{step.title}</h2>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={css.end}>
        <h2>{t.endTitle}</h2>
        <p>{t.endBody}</p>
        <p className={css.reduced}>{copy.reduced}</p>
      </section>
    </div>
  );
}
