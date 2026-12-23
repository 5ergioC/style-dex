"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Marquee, SplitText } from "../../kinetic-typography/KineticText";
import { applySwell, lettersIn, measureCentres, pauseOffscreen, trackSwell } from "../../kinetic-typography/art";
import { random } from "../../random";
import type { DemoProps } from "../types";
import css from "./demo.module.css";

type KineticCopy = DemoProps["copy"]["kineticType"];

/** Each scattered word lands over this share of the scroll, starting at its own point (`--at`). */
const LAND_SPAN = 0.45;
/** The words start landing this share of a screen before the section pins, so the pin never opens on a still frame. */
const LEAD_IN = 0.35;
/** Every word is in place at this share of the pinned scroll; the rest holds the finished line for reading. */
const SETTLED_AT = 0.55;

/**
 * Kinetic typography, full screen, sharing letters, swell and marquees with the boxed sample
 * (samples/kinetic-typography): a split title that rises and ripples between two marquee rows going opposite ways,
 * a split-text lab with a stagger slider, a stretch lab where letters follow the pointer or a slider, a pinned
 * screen where scattered words assemble with the scroll, and a wall of repeated outlined rows.
 * One passive, rAF-throttled scroll listener writes `--p`; only transforms and opacity move.
 * Under reduced motion everything is still and every word is in place; touch gets the slider instead of the pointer.
 */
export function KineticTypeDemo({ name, copy }: DemoProps) {
  const t: KineticCopy = copy.kineticType;
  const [replays, setReplays] = useState(0);
  const [plays, setPlays] = useState(0);
  const [stagger, setStagger] = useState(60);
  const [focus, setFocus] = useState(50);

  const hero = useRef<HTMLElement>(null);
  const heroTitle = useRef<HTMLDivElement>(null);
  const splitLab = useRef<HTMLElement>(null);
  const stretchArea = useRef<HTMLDivElement>(null);
  const assemble = useRef<HTMLElement>(null);
  const stack = useRef<HTMLElement>(null);
  const focusRef = useRef(focus);

  // Loops stop while their section is off screen.
  useEffect(() => {
    const stops = [hero, splitLab, stack].map((ref) => (ref.current ? pauseOffscreen(ref.current) : () => {}));
    return () => stops.forEach((stop) => stop());
  }, []);

  // Hero: letters swell near the pointer and the title skews with it (--kx on the hero).
  useEffect(() => {
    const heroNode = hero.current;
    const titleNode = heroTitle.current;
    if (!heroNode || !titleNode) return;
    return trackSwell(
      heroNode,
      () => lettersIn(titleNode),
      () => parseFloat(getComputedStyle(titleNode).fontSize) * 1.2,
    );
  }, []);

  // Stretch lab: the slider places the focus point; the pointer takes over while it is on the word.
  const applyFocus = useCallback(() => {
    const area = stretchArea.current;
    if (!area) return;
    // All reads first, then the writes.
    const letters = lettersIn(area);
    const centres = measureCentres(letters);
    const box = area.getBoundingClientRect();
    const reach = parseFloat(getComputedStyle(area).fontSize) * 0.9;
    const point = { x: box.left + window.scrollX + (box.width * focusRef.current) / 100, y: box.top + window.scrollY + box.height / 2 };
    applySwell(letters, centres, point, reach);
  }, []);

  useEffect(() => {
    focusRef.current = focus;
    applyFocus();
  }, [focus, applyFocus]);

  useEffect(() => {
    const area = stretchArea.current;
    if (!area) return;
    const stopSwell = trackSwell(
      area,
      () => lettersIn(area),
      () => parseFloat(getComputedStyle(area).fontSize) * 0.9,
    );
    // Registered after trackSwell's own leave handler, so the slider's focus comes back when the pointer leaves.
    area.addEventListener("pointerleave", applyFocus);
    window.addEventListener("resize", applyFocus);
    return () => {
      stopSwell();
      area.removeEventListener("pointerleave", applyFocus);
      window.removeEventListener("resize", applyFocus);
    };
  }, [applyFocus]);

  // Assemble: progress from just before the pin until the line is settled, 0 to 1, as --p. Without JS or under reduced motion --p is unset,
  // which the CSS reads as 1: every word in place.
  useEffect(() => {
    const node = assemble.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduce.matches) {
        node.style.removeProperty("--p");
        return;
      }
      const box = node.getBoundingClientRect();
      const travel = Math.max(box.height - window.innerHeight, 1);
      const lead = window.innerHeight * LEAD_IN;
      const progress = Math.min(Math.max((lead - box.top) / (lead + travel * SETTLED_AT), 0), 1);
      node.style.setProperty("--p", progress.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduce.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduce.removeEventListener("change", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Deterministic scatter (same on server and client): where each word starts, and when it starts to land.
  const words = t.assembleLine.split(/\s+/).filter(Boolean);
  const draw = random(7);
  const scatter = words.map((_, i) => ({
    "--dx": `${((draw() * 2 - 1) * 38).toFixed(1)}vw`,
    // Scattered words start below the line only, so they never pass over the explanation above it.
    "--dy": `${((draw() * 0.8 + 0.2) * 28).toFixed(1)}svh`,
    "--r": `${((draw() * 2 - 1) * 50).toFixed(0)}deg`,
    "--at": ((i / words.length) * (1 - LAND_SPAN - 0.05)).toFixed(3),
  }));

  return (
    <div className={css.demo}>
      <section className={css.hero} ref={hero} aria-label={name}>
        <div className={css.ghostRow}>
          <Marquee text={t.marqueeA} direction="left" seconds={42} repeat={3} outline className={css.ghost} />
        </div>

        <div className={css.copy}>
          <p className={css.eyebrow}>{name}</p>
          <div ref={heroTitle} className={css.titleBox}>
            <SplitText key={replays} as="h1" text={t.title} className={css.title} />
          </div>
          <p className={css.lead}>{t.lead}</p>
          <div className={css.actions}>
            <button type="button" className={`${css.pill} ${css.motionOnly}`} onClick={() => setReplays((n) => n + 1)}>
              {t.replay}
            </button>
            <p className={css.reduced}>{t.reduced}</p>
          </div>
        </div>

        <p className={css.cue} aria-hidden="true">
          {copy.scroll} ↓
        </p>
        <Marquee text={t.marqueeB} direction="right" seconds={26} repeat={4} className={css.band} />
      </section>

      <section className={css.lab} ref={splitLab}>
        <div className={css.text}>
          <h2>{t.splitTitle}</h2>
          <p>{t.splitBody}</p>
          <p>{t.splitA11y}</p>
        </div>
        <div className={css.bench}>
          <SplitText
            key={`${plays}-${stagger}`}
            as="p"
            text={t.splitWord}
            className={css.splitWord}
            charClassName={css.indexed}
            style={{ "--stagger": `${stagger}ms` } as CSSProperties}
          />
          <code className={css.code}>animation-delay: calc(var(--i) * {stagger}ms);</code>
          <div className={css.controls}>
            <label className={css.slider}>
              <span>
                {t.stagger} <output>{stagger} ms</output>
              </span>
              <input type="range" min={0} max={150} step={10} value={stagger} onChange={(event) => setStagger(Number(event.target.value))} />
            </label>
            <button type="button" className={`${css.pill} ${css.primary} ${css.motionOnly}`} onClick={() => setPlays((n) => n + 1)}>
              {t.play}
            </button>
          </div>
        </div>
      </section>

      <section className={css.lab} data-flip="">
        <div className={css.text}>
          <h2>{t.stretchTitle}</h2>
          <p>{t.stretchBody}</p>
          <p className={css.note}>{t.stretchNote}</p>
        </div>
        <div className={css.bench}>
          <div ref={stretchArea} className={css.stretchArea}>
            <SplitText as="p" text={t.stretchWord} rise={false} className={css.stretchWord} />
          </div>
          <label className={css.slider}>
            <span>
              {t.focus} <output>{focus}%</output>
            </span>
            <input type="range" min={0} max={100} step={1} value={focus} onChange={(event) => setFocus(Number(event.target.value))} />
          </label>
        </div>
      </section>

      <section className={css.assemble} ref={assemble} style={{ "--span": LAND_SPAN } as CSSProperties}>
        <div className={css.assembleStage}>
          <div className={css.text}>
            <h2>{t.assembleTitle}</h2>
            <p>{t.assembleBody}</p>
          </div>
          <p className={css.assembleLine}>
            {words.map((word, i) => (
              <span key={i}>
                {i > 0 ? " " : null}
                <span className={css.landing} style={scatter[i] as CSSProperties}>
                  {word}
                </span>
              </span>
            ))}
          </p>
          <div className={css.meter} aria-hidden="true">
            <span />
          </div>
        </div>
      </section>

      <section className={css.stack} ref={stack}>
        <div className={css.text}>
          <h2>{t.stackTitle}</h2>
          <p>{t.stackBody}</p>
        </div>
        <div className={css.wall}>
          <Marquee text={t.stackWord} direction="left" seconds={30} repeat={6} outline />
          <Marquee text={t.stackWord} direction="right" seconds={24} repeat={6} className={css.wallAccent} />
          <Marquee text={t.stackWord} direction="left" seconds={36} repeat={6} outline />
          <Marquee text={t.stackWord} direction="right" seconds={20} repeat={6} className={css.wallInk} />
        </div>
        <div className={css.outro}>
          <p className={css.end}>{t.end}</p>
          <p className={css.reduced}>{t.reduced}</p>
        </div>
      </section>
    </div>
  );
}
