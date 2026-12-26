"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { radio } from "./words";

/** The dial: 98.6 sits at twelve o'clock, as in the photo. */
const DIAL = { min: 88, max: 109.2, step: 0.2 };
/** How close, in MHz, the needle has to be to hear a station. */
const NEAR = 0.3;
const BARS = 10;

/** Turn of a knob in degrees, from its position on a 270-degree scale. */
const turn = (value: number, min: number, max: number) => ((value - min) / (max - min) - 0.5) * 270;

/**
 * Skeuomorphism sample: the Model 7 radio. The display's text is the template's hero; once a knob, the switch
 * or a push-button is used, the same display shows the live reading instead. Knobs are range inputs, so they
 * also work from the keyboard. It never plays sound.
 */
export function SkeuomorphismRadioDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(radio, locale);
  const { stations } = words;
  const device = useRef<HTMLDivElement>(null);
  const [touched, setTouched] = useState(false);
  const [on, setOn] = useState(true);
  const [volume, setVolume] = useState(50);
  const [frequency, setFrequency] = useState(stations[0].at);
  const [memory, setMemory] = useState(stations[0].at);
  const station = stations.find(({ at }) => Math.abs(at - frequency) < NEAR);

  // The template's texts are hidden, not replaced: they belong to the server markup.
  useEffect(() => {
    device.current?.parentElement?.toggleAttribute("data-live", touched);
  }, [touched]);

  useEffect(() => {
    const root = device.current?.parentElement;
    if (!root) return;
    const onClick = (event: MouseEvent) => {
      const button = (event.target as Element).closest<HTMLElement>('[data-part="button"]');
      if (!button || !on) return;
      setTouched(true);
      if (button.dataset.variant === "primary") {
        // Up the dial to the next station, then around again from the bottom.
        const dial = stations.map(({ at }) => at).sort((a, b) => a - b);
        setFrequency(dial.find((at) => at > frequency + NEAR) ?? dial[0]);
      } else {
        // Memory swaps the stored station with the one that is playing.
        setMemory(frequency);
        setFrequency(memory);
      }
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, [on, frequency, memory, stations]);

  const knob = (className: string, label: string, value: number, range: { min: number; max: number; step: number }, set: (value: number) => void) => (
    <label className={`${css.control} ${className}`}>
      <span className={css.knob} style={{ "--turn": `${turn(value, range.min, range.max)}deg` } as CSSProperties}>
        <input
          type="range"
          {...range}
          value={value}
          onChange={(event) => {
            setTouched(true);
            set(Number(event.target.value));
          }}
        />
      </span>
      {label}
    </label>
  );

  return (
    <>
      <div ref={device} className={css.device} aria-hidden="true">
        <i className={css.screw} />
        <i className={css.screw} />
        <i className={css.screw} />
        <i className={css.screw} />
      </div>
      <div className={css.grille} aria-hidden="true" />
      <div className={css.lcd} data-off={!on || undefined}>
        <span className={css.bars} aria-hidden="true" data-nocheck="">
          {Array.from({ length: BARS }, (_, i) => (
            <i key={i} data-lit={i < Math.round((volume / 100) * BARS) || undefined} />
          ))}
        </span>
        {touched ? (
          <p className={css.reading} role="status">
            {on ? words.band : words.off}
            {on ? (
              <>
                <b>{frequency.toFixed(1)} MHz</b>
                {station ? `${station.name} · 22:14` : words.static}
              </>
            ) : null}
          </p>
        ) : null}
      </div>
      {knob(css.volume, words.volume, volume, { min: 0, max: 100, step: 1 }, setVolume)}
      {knob(css.tuning, words.tuning, frequency, DIAL, setFrequency)}
      <label className={`${css.control} ${css.power}`}>
        <span className={css.switch}>
          <input
            type="checkbox"
            role="switch"
            checked={on}
            onChange={(event) => {
              setTouched(true);
              setOn(event.target.checked);
            }}
          />
          <i className={css.led} />
        </span>
        {words.power}
      </label>
      <p className={css.tag}>{words.tag}</p>
    </>
  );
}
