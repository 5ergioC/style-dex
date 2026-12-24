"use client";

import { useEffect, useRef } from "react";
import { approach, drawChecker, fitCanvas, type Lens } from "./art";
import css from "./decor.module.css";

/**
 * Op art sample: the whole sample surface is a bulging checkerboard (the demo's first field). The bulge
 * rests top right, away from the hero text, and slowly follows the pointer while it is over the sample.
 * Nothing moves on its own; under reduced motion it is drawn once and stays still.
 */
export function OpArtDecor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rest = () => ({ x: canvas.clientWidth * 0.8, y: canvas.clientHeight * 0.28 });
    let target = rest();
    let lens: Lens = { ...target, radius: 1, strength: 0.9 };
    let frame = 0;

    const draw = () => {
      frame = 0;
      const surface = fitCanvas(canvas);
      if (!surface) return;
      const { ctx, w, h } = surface;
      lens.radius = Math.min(w, h) * 0.38;
      const settle = reduce.matches;
      lens = { ...lens, x: settle ? target.x : approach(lens.x, target.x), y: settle ? target.y : approach(lens.y, target.y) };
      drawChecker(ctx, w, h, lens);
      if (Math.abs(lens.x - target.x) + Math.abs(lens.y - target.y) > 0.5) frame = requestAnimationFrame(draw);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (event: PointerEvent) => {
      if (reduce.matches) return;
      const box = canvas.getBoundingClientRect();
      target = { x: event.clientX - box.left, y: event.clientY - box.top };
      schedule();
    };
    const onLeave = () => {
      target = rest();
      schedule();
    };
    const sizer = new ResizeObserver(() => {
      target = rest();
      lens = { ...lens, ...target };
      schedule();
    });

    sizer.observe(canvas);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      sizer.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className={css.field} aria-hidden="true" />;
}
