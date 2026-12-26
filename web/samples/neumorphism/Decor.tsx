"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { home } from "./words";

const SPEAKERS = 0;
const LAMP = 1;
const HEATING = 3;
/** Speakers and lamp are on in the photo. */
const AT_REST = [true, true, false, false];

/**
 * Neumorphism sample: the player and the room's switches. The speakers follow the player, the template's two
 * buttons play and turn everything off, and the search field dims what does not match. The song only moves on
 * while the sample is on screen and motion is allowed. Nothing makes a sound.
 */
export function NeumorphismHomeDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(home, locale);
  const player = useRef<HTMLElement>(null);
  const [devices, setDevices] = useState(AT_REST);
  const [track, setTrack] = useState(0);
  const [position, setPosition] = useState(58);
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState("");
  const playing = devices[SPEAKERS];
  const live = devices.some((on, i) => on !== AT_REST[i]);

  const set = (device: number, on: boolean) => setDevices((now) => now.map((value, i) => (i === device ? on : value)));
  const skip = (by: number) => {
    setTrack((now) => (now + by + words.tracks.length) % words.tracks.length);
    setPosition(0);
  };

  useEffect(() => {
    const root = player.current?.parentElement;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root);
    const onClick = (event: MouseEvent) => {
      const button = (event.target as Element).closest<HTMLElement>('[data-part="button"]');
      if (button?.dataset.variant === "primary") set(SPEAKERS, true);
      else if (button) setDevices((now) => now.map(() => false));
    };
    root.addEventListener("click", onClick);
    return () => {
      observer.disconnect();
      root.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setPosition((now) => (now >= 100 ? 0 : now + 0.5)), 1000);
    return () => clearInterval(timer);
  }, [playing, visible]);

  // The template's lead counts what is on; once that changes, the live count takes its place.
  useEffect(() => {
    player.current?.parentElement?.toggleAttribute("data-live", live);
  }, [live]);

  const round = (label: string, path: string, press?: () => void) => (
    <button type="button" className={css.round} aria-label={label} onClick={press}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );

  return (
    <>
      <section ref={player} className={css.player} aria-label={words.tracks[track].name} data-playing={(playing && visible) || undefined}>
        <div className={css.top}>
          {round(words.previous, "M14 7l-5 5 5 5", () => skip(-1))}
          <span>{playing ? words.playing : words.paused}</span>
          {round(words.next, "M7 8h10M7 12h10M7 16h10", () => skip(1))}
        </div>
        <div className={css.art} aria-hidden="true">
          <i />
        </div>
        <p className={css.song}>
          <b>{words.tracks[track].name}</b>
          {words.tracks[track].by}
        </p>
        <input
          type="range"
          className={css.track}
          min={0}
          max={100}
          step={0.5}
          value={position}
          aria-label={words.position}
          style={{ "--at": `${position}%` } as CSSProperties}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
        <div className={css.keys}>
          {round(words.previous, "M11 8l-5 4 5 4ZM18 8l-5 4 5 4Z", () => skip(-1))}
          <button type="button" className={css.main} aria-label={playing ? words.pause : words.play} data-down={playing || undefined} onClick={() => set(SPEAKERS, !playing)}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={playing ? "M6 5h4.500v14H6zM13.500 5H18v14h-4.500z" : "M8 5l11 7-11 7z"} />
            </svg>
          </button>
          {round(words.next, "M13 8l5 4-5 4ZM6 8l5 4-5 4Z", () => skip(1))}
        </div>
      </section>
      <p className={css.count} role="status">
        {live ? words.count(playing ? 3 : 0, devices[LAMP] ? 1 : 0) : null}
      </p>
      <div className={css.room}>
        <input
          type="search"
          className={css.search}
          placeholder={words.search}
          aria-label={words.search}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className={css.tiles}>
          {words.devices.map((device, i) => (
            <label
              key={device.name}
              className={css.tile}
              data-sunk={(i === HEATING && !devices[i]) || undefined}
              data-dim={!device.name.toLowerCase().includes(query.trim().toLowerCase()) || undefined}
            >
              <b>{device.name}</b>
              <small>{devices[i] ? device.on : device.off}</small>
              <input type="checkbox" role="switch" checked={devices[i]} onChange={(event) => set(i, event.target.checked)} />
            </label>
          ))}
        </div>
      </div>
    </>
  );
}
