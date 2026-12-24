"use client";

import { useRef, useState } from "react";
import { RAMPS, useAsciiField, type AsciiSettings, type Focus, type RampName } from "../../ascii-rendering/art";
import type { DemoProps } from "../types";
import css from "./demo.module.css";


/** Torus placement per screen (x, y, size, horizon), so it moves to the side the text leaves free. */
const FOCUS: Focus[] = [
  { x: 0.72, y: 0.4, scale: 0.3, horizon: 0.58 },
  { x: 0.28, y: 0.42, scale: 0.26, horizon: 0.6 },
  { x: 0.72, y: 0.42, scale: 0.28, horizon: 0.55 },
  { x: 0.5, y: 0.36, scale: 0.36, horizon: 0.62 },
  { x: 0.28, y: 0.45, scale: 0.24, horizon: 0.5 },
];
/** On narrow screens the text sits low, so the torus stays in the top part. */
const NARROW = (focus: Focus): Focus => ({ x: 0.5, y: 0.24, scale: Math.min(focus.scale, 0.17), horizon: 0.42 });

const CELL_SIZES = [
  { key: "small", px: 8 },
  { key: "medium", px: 12 },
  { key: "large", px: 18 },
] as const;

/**
 * ASCII rendering, full screen: one live character grid sits behind the whole page (sticky, one screen
 * tall) and renders a lit torus over a contoured terrain, the same scene as the boxed sample. Five screens
 * scroll over it; each frames its text in box-drawing characters drawn into the grid and moves the torus to
 * the free side. Two controls change the ramp and the cell size live; the pointer moves the light.
 * Under reduced motion the scene is drawn once and only redraws for layout (scroll, resize, settings).
 */
export function AsciiDemo({ name, copy }: DemoProps) {
  const t = copy.ascii;
  const pre = useRef<HTMLPreElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [ramp, setRamp] = useState<RampName>("classic");
  const [cell, setCell] = useState<(typeof CELL_SIZES)[number]["key"]>("medium");
  const cellPx = CELL_SIZES.find((size) => size.key === cell)!.px;
  const settings = useRef<AsciiSettings>({ ramp: RAMPS[ramp], fontKey: String(cellPx) });
  settings.current = { ramp: RAMPS[ramp], fontKey: String(cellPx) };

  useAsciiField({
    pre,
    boxSelector: "[data-ascii-box]",
    lineFor: (element) => (element.dataset.asciiBox === "double" ? "double" : "single"),
    pointerScope: "window",
    settings,
    scrollTravel: true,
    focus: (cols) => {
      const screens = root.current?.querySelectorAll<HTMLElement>("[data-screen]") ?? [];
      const middle = window.innerHeight / 2;
      let index = 0;
      screens.forEach((screen, i) => {
        if (screen.getBoundingClientRect().top <= middle) index = i;
      });
      const focus = FOCUS[Math.min(index, FOCUS.length - 1)];
      return cols < 80 ? NARROW(focus) : focus;
    },
  });

  const rampOptions: { key: RampName; label: string }[] = [
    { key: "classic", label: t.rampClassic },
    { key: "blocks", label: t.rampBlocks },
    { key: "letters", label: t.rampLetters },
  ];

  return (
    <div className={css.demo} ref={root}>
      <pre ref={pre} className={css.field} style={{ fontSize: `${cellPx}px` }} aria-hidden="true" />

      <section className={css.screen} data-screen aria-label={name}>
        <div className={`${css.box} ${css.hero}`} data-ascii-box="double">
          <p className={css.eyebrow}>{name}</p>
          <h1 className={css.title}>{t.title}</h1>
          <p className={css.lead}>{t.lead}</p>
        </div>
        <p className={css.cue} aria-hidden="true">
          {copy.scroll} ↓
        </p>
      </section>

      <section className={`${css.screen} ${css.right}`} data-screen>
        <div className={css.box} data-ascii-box="single">
          <h2>{t.rampTitle}</h2>
          <p>{t.rampBody}</p>
          <div className={css.ramp}>
            <span className={css.rampEnd}>{t.dark}</span>
            <span className={css.rampChars} aria-hidden="true">
              {RAMPS[ramp].replace(" ", "·")}
            </span>
            <span className={css.rampEnd}>{t.bright}</span>
          </div>
          <div className={css.controls} role="group" aria-label={t.rampLabel}>
            {rampOptions.map((option) => (
              <button key={option.key} type="button" className={css.toggle} aria-pressed={ramp === option.key} onClick={() => setRamp(option.key)}>
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={css.screen} data-screen>
        <div className={css.box} data-ascii-box="single">
          <h2>{t.cellTitle}</h2>
          <p>{t.cellBody}</p>
          <div className={css.controls} role="group" aria-label={t.cellLabel}>
            {CELL_SIZES.map((size) => (
              <button key={size.key} type="button" className={css.toggle} aria-pressed={cell === size.key} onClick={() => setCell(size.key)}>
                {t[size.key]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={`${css.screen} ${css.low}`} data-screen>
        <div className={`${css.box} ${css.centered}`} data-ascii-box="single">
          <h2>{t.lightTitle}</h2>
          <p>{t.lightBody}</p>
        </div>
      </section>

      <section className={`${css.screen} ${css.right}`} data-screen>
        <div className={css.box} data-ascii-box="double">
          <h2>{t.frameTitle}</h2>
          <p>{t.frameBody}</p>
          <p className={css.reduced}>{t.reducedNote}</p>
        </div>
      </section>
    </div>
  );
}
