"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { desktop } from "./words";

/** Surfaces that catch the Reveal light (an input cannot draw a pseudo-element). */
const LIT = '[data-part="card"], [data-part="specimen"], [data-part="field"], [data-part="button"], [data-lit]';

/** Accents that could come from this wallpaper: the lake, the sunset, the forest, the stones. All carry white text. */
const ACCENTS = ["#0f6cbd", "#a4405c", "#3b6e4a", "#5b6068"];

/** Quick settings that are on in the photo, and the two radios that airplane mode turns off. */
const TILES_ON = [0, 1, 4];
const AIRPLANE = 2;
const RADIOS = [0, 1];

/**
 * Reveal highlight: one light follows a fine pointer over the sample, and every lit surface reads its own
 * position from it (--rx/--ry, in px from its own corner). No light on touch screens or under reduced motion.
 */
function useReveal(anchor: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = anchor.current?.parentElement;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let light = { x: 0, y: 0 };

    const paint = () => {
      frame = 0;
      root.querySelectorAll<HTMLElement>(LIT).forEach((node) => {
        const box = node.getBoundingClientRect();
        node.style.setProperty("--rx", `${Math.round(light.x - box.left)}px`);
        node.style.setProperty("--ry", `${Math.round(light.y - box.top)}px`);
      });
      root.dataset.reveal = "on";
    };
    const onMove = (event: PointerEvent) => {
      if (reduce.matches || event.pointerType !== "mouse") return;
      light = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      delete root.dataset.reveal;
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      onLeave();
    };
  }, [anchor]);
}

/**
 * Fluent Design sample: a desktop with its settings window and quick settings. The switches act on the sample
 * itself: transparency makes the materials solid, dark mode changes the theme, the template's two buttons
 * change and reset the accent, and brightness dims the wallpaper.
 */
export function FluentDesktopDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(desktop, locale);
  const wall = useRef<HTMLDivElement>(null);
  const [clear, setClear] = useState(true);
  const [dark, setDark] = useState(false);
  const [accent, setAccent] = useState(0);
  const [on, setOn] = useState(TILES_ON);
  const [brightness, setBrightness] = useState(64);
  const [volume, setVolume] = useState(64);
  useReveal(wall);

  // The template's own nodes belong to the server markup, so the desktop's state reaches them through the root.
  useEffect(() => {
    const root = wall.current?.parentElement;
    if (!root) return;
    root.toggleAttribute("data-solid", !clear);
    root.toggleAttribute("data-dark", dark);
    root.style.setProperty("--accent", ACCENTS[accent]);
  }, [clear, dark, accent]);

  useEffect(() => {
    const root = wall.current?.parentElement;
    if (!root) return;
    const onClick = (event: MouseEvent) => {
      const button = (event.target as Element).closest<HTMLElement>('[data-part="button"]');
      if (button) setAccent((now) => (button.dataset.variant === "primary" ? (now + 1) % ACCENTS.length : 0));
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, []);

  const press = (tile: number) =>
    setOn((now) => {
      if (now.includes(tile)) return now.filter((id) => id !== tile);
      if (tile === AIRPLANE) return [...now.filter((id) => !RADIOS.includes(id)), tile];
      return [...now.filter((id) => !(RADIOS.includes(tile) && id === AIRPLANE)), tile];
    });

  const row = (className: string, [name, note]: [string, string], checked: boolean, set: (value: boolean) => void) => (
    <label className={`${css.row} ${className}`} data-lit="">
      <span>
        {name}
        <small>{note}</small>
      </span>
      <input type="checkbox" role="switch" className={css.toggle} checked={checked} onChange={(event) => set(event.target.checked)} />
    </label>
  );
  const slider = (name: string, value: number, set: (value: number) => void) => (
    <label className={css.level}>
      {name}
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        style={{ "--level": `${value}%` } as CSSProperties}
        onChange={(event) => set(Number(event.target.value))}
      />
    </label>
  );

  return (
    <>
      <div ref={wall} className={css.wall} style={{ filter: `brightness(${0.45 + (0.55 * brightness) / 64})` }} aria-hidden="true" />
      <div className={css.window} aria-hidden="true">
        <div className={css.titlebar}>
          {words.app}
          <svg viewBox="0 0 138 32" fill="none" stroke="currentColor">
            <path d="M18 16.500h10M64.500 11.500h9v9h-9ZM110 11l10 10M120 11l-10 10" />
          </svg>
        </div>
        <div className={css.nav}>
          {words.nav.map((item, i) => (
            <span key={item} data-on={i === 1 || undefined}>
              {item}
            </span>
          ))}
        </div>
        <div className={css.pane} />
      </div>
      {row(css.first, words.clear, clear, setClear)}
      <div className={`${css.row} ${css.second}`} data-lit="" aria-hidden="true" />
      {row(css.third, words.dark, dark, setDark)}
      <section className={css.flyout} aria-label={words.quick}>
        <div className={css.tiles}>
          {words.tiles.map((tile, i) => (
            <button key={tile} type="button" data-lit="" aria-pressed={on.includes(i)} onClick={() => press(i)}>
              {tile}
            </button>
          ))}
        </div>
        {slider(words.brightness, brightness, setBrightness)}
        {slider(words.volume, volume, setVolume)}
      </section>
    </>
  );
}
