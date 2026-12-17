"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { DemoProps } from "../types";
import css from "./demo.module.css";

/**
 * Parallax scrolling, full screen: a dusk landscape cut into five ridges on a sticky stage. Scrolling
 * through the tall first section slides each ridge up at its own rate (far ridges slow, near ones fast),
 * then a second section shows three planes as cards drifting at different rates as they pass.
 * One rAF-throttled scroll listener writes CSS variables; only transforms move. Still under reduced motion.
 */

/**
 * A ridge as an SVG path across a 1600x1000 box: smooth hills from a fixed seed in the top 400 units, so
 * every visit matches, then solid fill far below, so a ridge never shows sky under it as it rises.
 */
function ridge(seed: number, base: number, amplitude: number): string {
  const points: string[] = [];
  for (let x = 0; x <= 1600; x += 40) {
    const y = base - amplitude * (0.55 * Math.sin(x / 210 + seed) + 0.3 * Math.sin(x / 97 + seed * 2.3) + 0.15 * Math.sin(x / 41 + seed * 4.1));
    points.push(`${x},${y.toFixed(1)}`);
  }
  return `M0,1000 L${points.join(" L")} L1600,1000 Z`;
}

// Back to front: colour, how far the ridge rises on screen per viewport of scroll, and its shape.
const RIDGES = [
  { fill: "#c98aa0", speed: 0.08, d: ridge(1.2, 190, 70) },
  { fill: "#9c5f8c", speed: 0.18, d: ridge(2.7, 230, 80) },
  { fill: "#6d3f79", speed: 0.32, d: ridge(4.1, 270, 90) },
  { fill: "#46285e", speed: 0.5, d: ridge(5.9, 310, 70) },
  { fill: "#2a1b36", speed: 0.75, d: ridge(7.3, 350, 50) },
];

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
      if (reduce.matches) return;
      const stage = node.firstElementChild as HTMLElement;
      const box = stage.getBoundingClientRect();
      // 0 at the top of the scene, 1 when its sticky stage is about to leave.
      const progress = Math.min(Math.max(-box.top / (box.height - window.innerHeight), 0), 1);
      node.style.setProperty("--p", progress.toFixed(4));
      for (const element of drifters) {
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
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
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
              viewBox="0 0 1600 1000"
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
