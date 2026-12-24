"use client";

import { useEffect, useRef } from "react";
import { approach, drawChecker, drawRings, drawStripes, fitCanvas, type Lens, type Point } from "../../op-art/art";
import type { DemoProps } from "../types";
import css from "./demo.module.css";

/**
 * Op art, full screen: the page is the optical field. A sticky canvas fills the viewport while four screens
 * of text scroll over it on flat strips. Screens 1 and 2 show the bulging checkerboard (the boxed sample's
 * field, from the same ./op-art/art.ts), screen 3 ripple stripes whose wave scroll moves, screen 4 ring
 * moiré. Fields change with a circular wipe from the lens; every field is half ink, half paper, so a fast
 * scroll never flashes. The lens slowly follows the pointer while it is over the scene (not the closing text
 * below it) and drifts back to rest when it leaves. Nothing moves on its own. Under reduced motion
 * the lens stays put, the wave is fixed and the fields swap with a plain cut.
 */

const smooth = (t: number) => {
  const x = Math.min(Math.max(t, 0), 1);
  return x * x * (3 - 2 * x);
};

type Field = "checker" | "stripes" | "rings";
/** Field shown at scroll position f (0 = intro screen, 3 = last step), and the wipe boundaries between them. */
const FIELDS: Field[] = ["checker", "stripes", "rings"];
const BOUNDS = [1.5, 2.5];
const WIPE = 0.35;

export function OpArtDemo({ name, copy }: DemoProps) {
  // `copy.opArt` is merged into the messages files later; read it loosely until then.
  const t = copy.opArt;
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = root.current;
    const canvas = canvasRef.current;
    if (!node || !canvas) return;
    const scene = node.firstElementChild as HTMLElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointer: Point | null = null;
    let lens: Point | null = null;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const surface = fitCanvas(canvas);
      if (!surface) return;
      const { ctx, w, h } = surface;
      const still = reduce.matches;
      const box = scene.getBoundingClientRect();
      const progress = Math.min(Math.max(-box.top / Math.max(box.height - window.innerHeight, 1), 0), 1);
      const f = progress * 3;

      const rest = { x: w * (w < 640 ? 0.6 : 0.68), y: h * 0.45 };
      // Only a pointer over the visible part of the scene steers the lens; past its end the lens drifts home.
      const target = !still && pointer && pointer.y < box.bottom ? pointer : rest;
      lens = !lens || still ? target : { x: approach(lens.x, target.x, 0.07), y: approach(lens.y, target.y, 0.07) };
      const bulge: Lens = { ...lens, radius: Math.min(w, h) * 0.4, strength: still ? 0.9 : 0.55 + 0.4 * smooth(f) };
      const phase = still ? 0 : f * Math.PI * 1.5;
      const ringCentre = { x: w * 0.42 - (still ? 0 : (f - 3) * w * 0.08), y: h * 0.5 };
      const paint = (field: Field) => {
        if (field === "checker") drawChecker(ctx, w, h, bulge);
        else if (field === "stripes") drawStripes(ctx, w, h, { ...bulge, strength: 0.35 }, phase);
        else drawRings(ctx, w, h, ringCentre, lens!);
      };

      const index = BOUNDS.filter((b) => f >= b).length;
      const near = BOUNDS.findIndex((b) => Math.abs(f - b) < WIPE);
      if (still || near < 0) {
        paint(FIELDS[index]);
      } else {
        // Wipe: the next field opens as a growing circle centred on the lens.
        const reveal = smooth((f - (BOUNDS[near] - WIPE)) / (WIPE * 2));
        paint(FIELDS[near]);
        ctx.save();
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, reveal * Math.hypot(w, h), 0, Math.PI * 2);
        ctx.clip();
        paint(FIELDS[near + 1]);
        ctx.restore();
      }
      if (Math.abs(lens.x - target.x) + Math.abs(lens.y - target.y) > 0.5) frame = requestAnimationFrame(draw);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onPointer = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };

    draw();
    const sizer = new ResizeObserver(schedule);
    sizer.observe(canvas);
    window.addEventListener("scroll", schedule, { passive: true });
    scene.addEventListener("pointermove", onPointer);
    scene.addEventListener("pointerdown", onPointer);
    scene.addEventListener("pointerleave", onLeave);
    reduce.addEventListener("change", schedule);
    return () => {
      sizer.disconnect();
      window.removeEventListener("scroll", schedule);
      scene.removeEventListener("pointermove", onPointer);
      scene.removeEventListener("pointerdown", onPointer);
      scene.removeEventListener("pointerleave", onLeave);
      reduce.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  const steps = [
    { title: t.step1Title, body: t.step1Body },
    { title: t.step2Title, body: t.step2Body },
    { title: t.step3Title, body: t.step3Body },
  ];

  return (
    <div className={css.demo} ref={root}>
      <section className={css.scene} aria-label={name}>
        <div className={css.stage}>
          <canvas ref={canvasRef} className={css.canvas} aria-hidden="true" />
        </div>
        <header className={css.screen}>
          <div className={css.copy}>
            <p className={css.eyebrow}>{name}</p>
            <h1 className={css.title}>{t.title}</h1>
            <p className={css.body}>{t.lead}</p>
            <p className={css.hint}>{t.hint}</p>
          </div>
          <p className={css.cue} aria-hidden="true">
            {copy.scroll} ↓
          </p>
        </header>
        {steps.map((step, i) => (
          <article key={step.title} className={css.screen} data-side={i % 2 ? "end" : "start"}>
            <div className={css.copy}>
              <p className={css.count} aria-hidden="true">
                0{i + 1}
              </p>
              <h2 className={css.heading}>{step.title}</h2>
              <p className={css.body}>{step.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section className={css.end}>
        <h2 className={css.endTitle}>{t.endTitle}</h2>
        <p className={css.endBody}>{t.endBody}</p>
        <p className={css.reduced}>{copy.reduced}</p>
      </section>
    </div>
  );
}
