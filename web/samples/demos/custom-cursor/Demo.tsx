"use client";

import { flushSync } from "react-dom";
import { useCallback, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CursorLayer, CursorStill, DEFAULT_EASE, useCustomCursor } from "../../custom-cursor/cursor";
import type { DemoProps } from "../types";
import css from "./demo.module.css";

type CursorCopy = DemoProps["copy"]["customCursor"];

const STRIP_ITEMS = 8;
const PICTURES = ["sun", "lines", "rings"] as const;
type Picture = (typeof PICTURES)[number];
/** Arrow-key step for the spotlight and the reveal, in percent of the zone (Shift moves further). */
const KEY_STEP = 6;
const KEY_STEP_BIG = 18;
const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
const clampPercent = (value: number) => Math.min(100, Math.max(0, value));

/**
 * Custom cursor, full screen: a playground of zones where the same drawn cursor as the boxed sample
 * (samples/custom-cursor/cursor.tsx) changes its job: a headline it reveals, a label ring over pictures
 * that a click enlarges and over a draggable strip, a trail of fading dots, a spotlight that shows an inverted layer through a
 * mask, and a magnetic button. Below, a live easing slider and a blend-mode switch explain how it works.
 * The native cursor is hidden only inside zones and only on fine pointers; on touch screens and under
 * reduced motion every zone shows a still picture of its state, and the cursor never runs.
 */
export function CustomCursorDemo({ name, copy }: DemoProps) {
  const t: CursorCopy = copy.customCursor;
  const off = useReducedMotion();
  const easeId = useId();

  const root = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; scroll: number } | null>(null);

  const pictures = useRef<Partial<Record<Picture, HTMLButtonElement | null>>>({});

  const [enlarged, setEnlarged] = useState<Picture | null>(null);
  const [ease, setEase] = useState(DEFAULT_EASE);
  const [magnet, setMagnet] = useState(true);
  const [blend, setBlend] = useState<"difference" | "normal">("difference");
  // The cursor loop reads these refs every frame; the state only drives what React renders.
  const easeRef = useRef(ease);
  const magnetRef = useRef(magnet);
  const getEase = useCallback(() => easeRef.current, []);
  const getMagnet = useCallback(() => magnetRef.current, []);

  useCustomCursor(layer, !off, { ease: getEase, magnet: getMagnet }, root);

  /** Keyboard path for the spotlight and the reveal: arrow keys move the circle across the zone. */
  const nudge = (event: KeyboardEvent<HTMLElement>) => {
    const arrow = ARROWS[event.key];
    if (!arrow) return;
    event.preventDefault();
    const zone = event.currentTarget;
    const step = event.shiftKey ? KEY_STEP_BIG : KEY_STEP;
    const x = clampPercent(Number(zone.dataset.kx) + arrow[0] * step);
    const y = clampPercent(Number(zone.dataset.ky) + arrow[1] * step);
    zone.dataset.kx = String(x);
    zone.dataset.ky = String(y);
    zone.style.setProperty("--cx", `${x}%`);
    zone.style.setProperty("--cy", `${y}%`);
  };

  const pictureNames: Record<Picture, string> = { sun: t.viewSun, lines: t.viewLines, rings: t.viewRings };
  /** Closes the enlarged picture and gives focus back to the one it came from. */
  const closePicture = () => {
    if (!enlarged) return;
    // The gallery is inert until React commits, and an inert button cannot take focus.
    flushSync(() => setEnlarged(null));
    pictures.current[enlarged]?.focus({ preventScroll: true });
  };

  // The strip scrolls natively (touch, trackpad, keyboard); a mouse can also drag it.
  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0 || !strip.current) return;
    drag.current = { x: event.clientX, scroll: strip.current.scrollLeft };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || !strip.current) return;
    strip.current.scrollLeft = drag.current.scroll - (event.clientX - drag.current.x);
  };
  const endDrag = () => {
    drag.current = null;
  };

  const caption = (number: string, title: string, tip: string, extra?: string) => (
    <p className={css.caption}>
      <span className={css.number} aria-hidden="true">
        {number}
      </span>
      <strong>{title}</strong> {tip}
      {extra ? <span className={css.keys}> {extra}</span> : null}
    </p>
  );

  return (
    <div className={css.demo} ref={root}>
      <section className={css.hero} aria-label={name}>
        <div className={css.intro}>
          <p className={css.eyebrow}>{name}</p>
          <h1 className={css.title}>{t.title}</h1>
          <p className={css.lead}>{t.lead}</p>
          <p className={css.stillNote}>{t.still}</p>
        </div>

        <ul className={css.zones} aria-label={t.zones}>
          <li
            className={`${css.zone} ${css.reveal}`}
            data-cursor="reveal"
            data-kx="30"
            data-ky="55"
            tabIndex={0}
            role="group"
            aria-label={`${t.revealName}: ${t.headline}`}
            onKeyDown={nudge}
          >
            <p className={css.headline} aria-hidden="true">
              {t.headline}
            </p>
            <p className={`${css.headline} ${css.headlineFill}`} aria-hidden="true">
              {t.headline}
            </p>
            {caption("01", t.revealName, t.revealTip, t.keys)}
          </li>

          <li className={`${css.zone} ${css.view}`} data-cursor="label" data-cursor-label={t.viewLabel}>
            <div className={css.gallery} inert={enlarged !== null}>
              {PICTURES.map((picture) => (
                <button
                  key={picture}
                  ref={(node) => {
                    pictures.current[picture] = node;
                  }}
                  type="button"
                  className={css.tile}
                  data-art={picture}
                  aria-label={`${t.viewLabel}: ${pictureNames[picture]}`}
                  onClick={() => setEnlarged(picture)}
                />
              ))}
            </div>
            {enlarged ? (
              <button
                type="button"
                autoFocus
                className={`${css.tile} ${css.enlarged}`}
                data-art={enlarged}
                data-cursor="label"
                data-cursor-label={t.viewClose}
                aria-label={`${t.viewClose}: ${pictureNames[enlarged]}`}
                onClick={closePicture}
                onKeyDown={(event) => {
                  if (event.key === "Escape") closePicture();
                }}
              />
            ) : null}
            <CursorStill label={t.viewLabel} dots={0} className={css.zoneStill} />
            {caption("02", t.viewName, t.viewTip)}
          </li>

          <li className={`${css.zone} ${css.drag}`} data-cursor="label" data-cursor-label={t.dragLabel}>
            <div
              ref={strip}
              className={css.strip}
              tabIndex={0}
              role="group"
              aria-label={t.dragName}
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
            >
              {Array.from({ length: STRIP_ITEMS }, (_, i) => (
                <span key={i} className={css.card} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
              ))}
            </div>
            <CursorStill label={t.dragLabel} dots={0} className={css.zoneStill} />
            {caption("03", t.dragName, t.dragTip)}
          </li>

          <li
            className={`${css.zone} ${css.spot}`}
            data-cursor="spotlight"
            data-kx="62"
            data-ky="42"
            tabIndex={0}
            role="group"
            aria-label={`${t.spotName}: ${t.spotBase}, ${t.spotLayer}`}
            onKeyDown={nudge}
          >
            <div className={css.spotBase} aria-hidden="true">
              <span className={css.spotWord}>{t.spotBase}</span>
            </div>
            <div className={css.spotLayer} aria-hidden="true">
              <span className={css.spotWord}>{t.spotLayer}</span>
            </div>
            <span className={css.spotRing} aria-hidden="true" />
            {caption("04", t.spotName, t.spotTip, t.keys)}
          </li>

          <li className={`${css.zone} ${css.trail}`} data-cursor="trail">
            <CursorStill dots={9} className={css.trailStill} />
            {caption("05", t.trailName, t.trailTip)}
          </li>

          <li className={`${css.zone} ${css.magnet}`} data-cursor="magnet">
            <div className={css.magnetField}>
              <span className={css.magnetHalo} data-off={magnet ? undefined : ""} aria-hidden="true" />
              <button type="button" className={css.magnetButton} data-magnet aria-pressed={magnet} onClick={() => {
                  magnetRef.current = !magnet;
                  setMagnet(!magnet);
                }}>
                {magnet ? t.magnetOn : t.magnetOff}
              </button>
            </div>
            {caption("06", t.magnetName, t.magnetTip)}
          </li>
        </ul>
      </section>

      <section className={css.section}>
        <div className={css.text}>
          <h2>{t.followTitle}</h2>
          <p>{t.followBody}</p>
          <p className={css.formula} aria-hidden="true">
            <code>x += (pointerX − x) × {ease.toFixed(2)}</code>
          </p>
          <p>{t.followTech}</p>
          <label className={css.slider} htmlFor={easeId}>
            <span>
              {t.ease} <output htmlFor={easeId}>{ease.toFixed(2)}</output>
            </span>
            <input id={easeId} type="range" min={0.05} max={1} step={0.05} value={ease} onChange={(event) => {
                const value = Number(event.target.value);
                easeRef.current = value;
                setEase(value);
              }} />
            <small>{t.easeHint}</small>
          </label>
        </div>
        <div className={`${css.zone} ${css.lab}`} data-cursor="default">
          <CursorStill dots={5} className={css.labStill} />
          <p className={css.caption}>{t.followTry}</p>
        </div>
      </section>

      <section className={css.section}>
        <div className={css.text}>
          <h2>{t.blendTitle}</h2>
          <p>{t.blendBody}</p>
          <div className={css.switch} role="group" aria-label={t.blendLabel}>
            {(["difference", "normal"] as const).map((option) => (
              <button key={option} type="button" aria-pressed={blend === option} onClick={() => setBlend(option)}>
                <code>{option}</code>
              </button>
            ))}
          </div>
        </div>
        <div className={`${css.zone} ${css.stripes}`} data-cursor="invert" data-blend={blend}>
          <span className={css.blendStill} aria-hidden="true" />
          <p className={css.caption}>{t.blendTry}</p>
        </div>
      </section>

      <section className={`${css.section} ${css.care}`}>
        <h2>{t.careTitle}</h2>
        <ol className={css.rules}>
          {[t.care1, t.care2, t.care3, t.care4].map((rule, i) => (
            <li key={i}>{rule}</li>
          ))}
        </ol>
        <p className={css.end}>{t.end}</p>
      </section>

      <CursorLayer ref={layer} blend={blend} />
    </div>
  );
}
