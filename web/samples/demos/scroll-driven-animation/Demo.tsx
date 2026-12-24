"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { DemoProps } from "../types";
import css from "./demo.module.css";

/**
 * Scroll-driven animation, full screen, in the sample's palette (cool off-white, ink, one blue accent, white
 * cards). Four screens: a hero whose cards fan out as it exits, four cards whose meters fill over the four
 * view-timeline ranges, a pinned stage whose track is scrubbed sideways, and an ending that asks to scroll back.
 *
 * Where the browser supports `animation-timeline: view()`, the motion is pure CSS (scroll() and view()
 * timelines, so it can run off the main thread). Otherwise one passive, rAF-throttled scroll listener writes
 * each subject's progress to `--p`, and the same keyframes play paused at `animation-delay: -p s`.
 * Under reduced motion neither runs: the page is a static, complete layout.
 */

/** Progress of a subject on a range of its trip through the viewport, as the CSS ranges define it. */
type Range = "page" | "reveal" | "entry" | "exit" | "cover" | "contain";

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

function progress(range: Range, subject: Element): number {
  if (range === "page") {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    return scrollable > 0 ? clamp01(window.scrollY / scrollable) : 0;
  }
  const viewport = window.innerHeight;
  const { top, height } = subject.getBoundingClientRect();
  // Distance the subject has travelled since its top edge crossed the bottom of the viewport.
  const travelled = viewport - top;
  const short = Math.min(height, viewport);
  const long = Math.max(height, viewport);
  const span = (from: number, to: number) => (to > from ? clamp01((travelled - from) / (to - from)) : travelled >= to ? 1 : 0);
  switch (range) {
    case "reveal": // entry 0% to cover 30%
      return span(0, 0.3 * (viewport + height));
    case "entry":
      return span(0, short);
    case "exit":
      return span(long, viewport + height);
    case "cover":
      return span(0, viewport + height);
    case "contain":
      return span(short, long);
  }
}

const RANGES = ["entry", "exit", "cover", "contain"] as const;

export function ScrollDrivenDemo({ name, copy }: DemoProps) {
  const t = copy.scrollDriven;
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const native = typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");
    let frame = 0;

    const scrubbed = [...node.querySelectorAll<HTMLElement>("[data-range]")].map((element) => ({
      element,
      range: element.dataset.range as Range,
      subject: element.closest("[data-subject]") ?? element,
    }));
    const update = () => {
      frame = 0;
      for (const { element, range, subject } of scrubbed) {
        element.style.setProperty("--p", progress(range, subject).toFixed(4));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const apply = () => {
      stop();
      if (reduce.matches) {
        delete node.dataset.motion;
        return;
      }
      node.dataset.motion = native ? "native" : "fallback";
      if (native) return;
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    };

    apply();
    reduce.addEventListener("change", apply);
    return () => {
      reduce.removeEventListener("change", apply);
      stop();
    };
  }, []);

  const steps = [
    { n: 1, title: t.step1, body: t.step1Body, code: t.step1Code },
    { n: 2, title: t.step2, body: t.step2Body, code: t.step2Code },
    { n: 3, title: t.step3, body: t.step3Body, code: t.step3Code },
    { n: 4, title: t.step4, body: t.step4Body, code: t.step4Code },
  ];

  return (
    <div className={css.demo} ref={root}>
      <div className={css.progressTrack} aria-hidden="true">
        <span className={css.progress} data-range="page" />
      </div>

      {/* 1. Hero: the copy settles back and the cards fan out over the hero's exit range. */}
      <section className={css.hero} data-range="exit" data-subject aria-label={name}>
        <div className={css.heroCopy}>
          <p className={css.eyebrow}>{name}</p>
          <h1 className={css.title}>{t.title}</h1>
          <p className={css.lead}>{t.lead}</p>
        </div>
        <div className={css.stack} aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className={css.shard} data-shard={i}>
              <span className={css.bar} />
              <span className={css.line} />
              <span className={css.line} />
              <span className={css.lineShort} />
            </div>
          ))}
        </div>
        <p className={css.cue} aria-hidden="true">
          {copy.scroll} ↓
        </p>
      </section>

      {/* 2. Ranges: each card reveals on entry, and its meter fills over the range it names. */}
      <section className={css.ranges}>
        <div className={css.intro}>
          <h2>{t.rangesTitle}</h2>
          <p>{t.rangesBody}</p>
        </div>
        <div className={css.grid}>
          {RANGES.map((range) => (
            <article key={range} className={css.card} data-range="reveal" data-subject>
              <code className={css.rangeName}>{t[range]}</code>
              <p>{t[`${range}Body`]}</p>
              <div className={css.meter} aria-hidden="true">
                <span className={css.fill} data-range={range} data-fill={range} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Pinned stage: the section's contain range drives the track and the step marker. */}
      <section className={css.pin} data-range="contain" data-subject>
        <div className={css.stage}>
          <div className={css.intro}>
            <h2>{t.pinTitle}</h2>
            <p>{t.pinBody}</p>
          </div>
          <div className={css.rail} aria-hidden="true">
            <span className={css.marker} />
            {steps.map((step) => (
              <span key={step.n}>{String(step.n).padStart(2, "0")}</span>
            ))}
          </div>
          <ol className={css.track}>
            {steps.map((step) => (
              <li key={step.n} className={css.panel} style={{ "--i": step.n - 1 } as CSSProperties}>
                <span className={css.number}>{String(step.n).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <code className={css.code}>{step.code}</code>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Ending. */}
      <section className={css.end}>
        <h2 className={css.endTitle}>{t.endTitle}</h2>
        <p>{t.endBody}</p>
        <p className={css.reduced}>{t.reduced}</p>
      </section>
    </div>
  );
}
