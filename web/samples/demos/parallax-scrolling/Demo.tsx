"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { RIDGE_VIEWBOX, RIDGES } from "../../parallax-art";
import type { DemoProps } from "../types";
import css from "./demo.module.css";

/**
 * Parallax scrolling, full screen: a dusk landscape cut into five ridges on a sticky stage. Scrolling
 * through the tall first section slides each ridge up at its own rate (far ridges slow, near ones fast),
 * then a second section shows three planes as cards drifting at different rates as they pass.
 * One rAF-throttled scroll listener writes CSS variables; only transforms move. Still under reduced motion.
 */


export function ParallaxDemo({ name, copy }: DemoProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const drifters = [...node.querySelectorAll<HTMLElement>("[data-drift]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      if (reduce.matches) {
        // Reduced motion (also when switched on mid-visit): everything back to its resting place.
        node.style.removeProperty("--p");
        for (const element of drifters) element.style.transform = "";
        return;
      }
      const stage = node.firstElementChild as HTMLElement;
      const box = stage.getBoundingClientRect();
      // 0 at the top of the scene, 1 when its sticky stage is about to leave.
      const progress = Math.min(Math.max(-box.top / (box.height - window.innerHeight), 0), 1);
      node.style.setProperty("--p", progress.toFixed(4));
      // One column on narrow screens: drifting cards would slide over each other there.
      const stacked = window.innerWidth < 640;
      for (const element of drifters) {
        if (stacked) {
          element.style.transform = "";
          continue;
        }
        const rect = element.parentElement!.getBoundingClientRect();
        const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
        element.style.transform = `translate3d(0, ${(-offset * Number(element.dataset.drift)).toFixed(1)}px, 0)`;
      }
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

  const planes = [
    { label: copy.parallax.far, drift: 0.05 },
    { label: copy.parallax.middle, drift: 0.18 },
    { label: copy.parallax.near, drift: 0.36 },
  ];

  return (
    <div className={css.demo} ref={root}>
      <section className={css.scene} aria-label={name}>
        <div className={css.stage}>
          <div className={css.sky} />
          <div className={css.sun} style={{ "--speed": 0.04 } as CSSProperties} />
          <div className={css.copy} style={{ "--speed": 0.25 } as CSSProperties}>
            <p className={css.eyebrow}>{name}</p>
            <h1 className={css.title}>{copy.parallax.title}</h1>
            <p className={css.lead}>{copy.parallax.lead}</p>
          </div>
          {RIDGES.map((layer, i) => (
            <svg
              key={layer.fill}
              className={css.ridge}
              style={{ "--speed": layer.speed, zIndex: i + 2 } as CSSProperties}
              viewBox={RIDGE_VIEWBOX}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d={layer.d} fill={layer.fill} />
            </svg>
          ))}
          <p className={css.cue} aria-hidden="true">
            {copy.scroll} ↓
          </p>
        </div>
      </section>

      <section className={css.planes}>
        <div className={css.planesIntro}>
          <h2>{copy.parallax.sectionTitle}</h2>
          <p>{copy.parallax.sectionBody}</p>
        </div>
        <div className={css.planeRow}>
          {planes.map((plane, i) => (
            <div key={plane.label} className={css.planeSlot}>
              <div className={css.plane} data-drift={plane.drift} data-depth={i}>
                <span>{plane.label}</span>
              </div>
            </div>
          ))}
        </div>
        <p className={css.end}>{copy.parallax.end}</p>
        <p className={css.reduced}>{copy.reduced}</p>
      </section>
    </div>
  );
}
