"use client";

import { useEffect, useRef, useState, type Ref } from "react";
import type { DemoProps } from "../types";
import css from "./demo.module.css";

/**
 * Smooth scroll, full screen. The page really scrolls (window scroll, no transformed wrapper): wheel input
 * sets a target and a rAF loop eases the scroll position toward it with a lerp of 0.1, so the scrollbar,
 * keyboard, anchors, find-in-page and touch stay native. A switch turns the easing off for comparison, a
 * rail on the right plots target against position, and a second section puts a native and a smoothed
 * scroll box side by side. Under reduced motion nothing is eased.
 */

const LERP = 0.1;
const DECAY_FRAMES = Array.from({ length: 24 }, (_, frame) => (1 - LERP) ** (frame + 1));
const BOX_MARKS = Array.from({ length: 12 }, (_, i) => i + 1);

type Scroller = {
  events: EventTarget;
  get: () => number;
  set: (y: number) => void;
  max: () => number;
  page: () => number;
};

const windowScroller = (): Scroller => ({
  events: window,
  get: () => window.scrollY,
  set: (y) => window.scrollTo({ top: y, behavior: "instant" }),
  max: () => document.documentElement.scrollHeight - window.innerHeight,
  page: () => window.innerHeight,
});

const elementScroller = (element: HTMLElement): Scroller => ({
  events: element,
  get: () => element.scrollTop,
  set: (y) => (element.scrollTop = y),
  max: () => element.scrollHeight - element.clientHeight,
  page: () => element.clientHeight,
});

/**
 * Eases wheel input on one scroller. The scroll distance never changes; any move the engine did not make
 * itself (scrollbar drag, keys, anchor jump, find-in-page) cancels the easing and becomes the new start.
 * At either end the wheel is left alone so it can chain to the page. Returns a cleanup.
 */
function smoothWheel(
  scroller: Scroller,
  options: { skip?: (event: WheelEvent) => boolean; onFrame?: (target: number, position: number) => void } = {},
) {
  let target = scroller.get();
  let position = target;
  let lastSet = target;
  let frame = 0;

  const step = () => {
    position += (target - position) * LERP;
    if (Math.abs(target - position) < 0.5) {
      position = target;
      frame = 0;
    } else {
      frame = requestAnimationFrame(step);
    }
    scroller.set(position);
    lastSet = scroller.get();
    options.onFrame?.(target, position);
  };

  const wheel = (event: Event) => {
    const wheelEvent = event as WheelEvent;
    if (wheelEvent.ctrlKey || Math.abs(wheelEvent.deltaX) > Math.abs(wheelEvent.deltaY) || options.skip?.(wheelEvent)) return;
    if (!frame) target = position = lastSet = scroller.get();
    const delta =
      wheelEvent.deltaMode === 1 ? wheelEvent.deltaY * 16 : wheelEvent.deltaMode === 2 ? wheelEvent.deltaY * scroller.page() : wheelEvent.deltaY;
    const next = Math.max(0, Math.min(scroller.max(), target + delta));
    if (next === target) return; // at an end: let the wheel chain on
    wheelEvent.preventDefault();
    target = next;
    if (!frame) frame = requestAnimationFrame(step);
  };

  const scroll = () => {
    const now = scroller.get();
    if (frame && Math.abs(now - lastSet) <= 1.5) return; // our own write
    cancelAnimationFrame(frame);
    frame = 0;
    target = position = lastSet = now;
    options.onFrame?.(target, position);
  };

  scroller.events.addEventListener("wheel", wheel, { passive: false });
  scroller.events.addEventListener("scroll", scroll, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    scroller.events.removeEventListener("wheel", wheel);
    scroller.events.removeEventListener("scroll", scroll);
  };
}

export function SmoothScrollDemo({ name, copy }: DemoProps) {
  const t = copy.smoothScroll;
  const root = useRef<HTMLDivElement>(null);
  const smoothBox = useRef<HTMLDivElement>(null);
  const positionMark = useRef<HTMLSpanElement>(null);
  const targetMark = useRef<HTMLSpanElement>(null);
  const lagReadout = useRef<HTMLSpanElement>(null);
  const [smooth, setSmooth] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // The rail: where the page is headed (ring) and where it is (dot), across this demo's scroll range.
  useEffect(() => {
    const node = root.current;
    const rail = positionMark.current?.parentElement;
    if (!node || !rail) return;
    let start = 0;
    let range = 1;
    let track = 0;
    const measure = () => {
      start = node.getBoundingClientRect().top + window.scrollY;
      range = Math.max(1, node.offsetHeight - window.innerHeight);
      track = rail.clientHeight - (positionMark.current?.offsetHeight ?? 0);
    };
    const place = (target: number, position: number) => {
      const at = (y: number) => (Math.min(Math.max((y - start) / range, 0), 1) * track).toFixed(1);
      positionMark.current!.style.transform = `translate3d(-50%, ${at(position)}px, 0)`;
      targetMark.current!.style.transform = `translate3d(-50%, ${at(target)}px, 0)`;
      lagReadout.current!.textContent = `${Math.round(Math.abs(target - position))} px`;
    };
    const resize = () => {
      measure();
      place(window.scrollY, window.scrollY);
    };
    resize();

    let stop: () => void;
    if (smooth && !reduced) {
      stop = smoothWheel(windowScroller(), {
        skip: (event) => event.target instanceof Element && event.target.closest("[data-box]") !== null,
        onFrame: place,
      });
    } else {
      let frame = 0;
      const scroll = () => {
        if (!frame) frame = requestAnimationFrame(() => ((frame = 0), place(window.scrollY, window.scrollY)));
      };
      window.addEventListener("scroll", scroll, { passive: true });
      stop = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", scroll);
      };
    }
    window.addEventListener("resize", resize);
    return () => {
      stop();
      window.removeEventListener("resize", resize);
    };
  }, [smooth, reduced]);

  // The smoothed box of the comparison always eases (whatever the page switch says); the native box never does.
  useEffect(() => {
    const box = smoothBox.current;
    if (!box || reduced) return;
    return smoothWheel(elementScroller(box));
  }, [reduced]);

  const boxPage = (label: string, ref?: Ref<HTMLDivElement>) => (
    <figure className={css.boxFrame}>
      <figcaption className={css.boxLabel}>{label}</figcaption>
      <div className={css.box} ref={ref} data-box tabIndex={0} role="region" aria-label={label}>
        <p className={css.boxTitle}>{t.title}</p>
        {BOX_MARKS.map((mark) => (
          <div key={mark} className={css.boxRow} aria-hidden="true">
            <span className={css.boxNumber}>{mark}</span>
            <span className={css.boxLines} />
          </div>
        ))}
      </div>
    </figure>
  );

  return (
    <div className={css.demo} ref={root} data-smooth={smooth && !reduced ? "on" : "off"}>
      <div className={css.railWrap} aria-hidden="true">
        <div className={css.rail}>
          <span className={css.targetMark} ref={targetMark} />
          <span className={css.positionMark} ref={positionMark} />
        </div>
      </div>

      <section id="smooth-scroll-top" className={css.hero} aria-label={name}>
        <p className={css.eyebrow}>{name}</p>
        <h1 className={css.title}>{t.title}</h1>
        <p className={css.lead}>{t.lead}</p>
        <p className={css.hint}>{reduced ? t.reducedNote : t.try}</p>
        <p className={css.cue} aria-hidden="true">
          {copy.scroll} ↓
        </p>
      </section>

      <section className={css.section}>
        <div className={css.text}>
          <h2 className={css.heading}>{t.lerpTitle}</h2>
          <p className={css.body}>{t.lerpBody}</p>
        </div>
        <figure className={css.decay}>
          <div className={css.decayBars} aria-hidden="true">
            {DECAY_FRAMES.map((gap, frame) => (
              <span key={frame} className={css.decayBar} style={{ transform: `scaleY(${gap.toFixed(3)})` }} />
            ))}
          </div>
          <figcaption className={css.caption}>{t.lerpCaption}</figcaption>
        </figure>
      </section>

      <section className={css.section}>
        <div className={css.text}>
          <h2 className={css.heading}>{t.compareTitle}</h2>
          <p className={css.body}>{t.compareBody}</p>
        </div>
        <div className={css.compare}>
          {boxPage(t.native)}
          {boxPage(t.smoothed, smoothBox)}
        </div>
      </section>

      <section className={css.section}>
        <h2 className={css.heading}>{t.keepTitle}</h2>
        <ol className={css.keep}>
          <li>{t.keepScrollbar}</li>
          <li>{t.keepKeys}</li>
          <li>
            {t.keepAnchors}{" "}
            <a className={css.anchor} href="#smooth-scroll-top">
              {t.keepAnchorLink} ↑
            </a>
          </li>
          <li>{t.keepFind}</li>
          <li>{t.keepTouch}</li>
        </ol>
      </section>

      <section className={`${css.section} ${css.end}`}>
        <h2 className={css.endTitle}>{t.endTitle}</h2>
        <p className={css.body}>{t.endBody}</p>
      </section>

      <div className={css.dock}>
        <button
          type="button"
          role="switch"
          aria-checked={smooth && !reduced}
          disabled={reduced}
          className={css.switch}
          onClick={() => setSmooth((value) => !value)}
        >
          <span className={css.switchLabel}>{t.switchLabel}</span>
          <span className={css.switchTrack} aria-hidden="true">
            <span className={css.switchThumb} />
          </span>
          <span className={css.switchState}>{smooth && !reduced ? t.on : t.off}</span>
        </button>
        <span className={css.legend} aria-hidden="true">
          <span className={css.legendDot} /> {t.position}
          <span className={css.legendRing} /> {t.target}
          <span className={css.lagLabel}>
            {t.lag} <span ref={lagReadout}>0 px</span>
          </span>
        </span>
      </div>
    </div>
  );
}
