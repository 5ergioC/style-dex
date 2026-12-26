"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { approach, type Point } from "./art";
import { page } from "./words";
import css from "./decor.module.css";

/** The photo's drawing space: 1920 units across. Narrow samples show a slice of it, so stripes never get too fine. */
const SPACE = 1920;
const MIN_WIDTH = 720;
/** Half a stripe pair, as a phase of the sine that makes the stripes. */
const STRIPE = 13 * Math.PI;

/**
 * Black and white stripes whose period and phase bulge around `centre` (CSS pixels), the classic op-art swell.
 * The falloffs are products of one-dimensional Gaussians and the edge blend comes from the neighbouring values,
 * so a whole field is cheap enough to redraw while the pointer moves.
 */
function drawSwell(image: ImageData, scale: number, unit: number, centre: Point) {
  const { width, height } = image;
  const pixels = new Uint32Array(image.data.buffer);
  const step = unit / scale;
  const cx = centre.x * unit;
  const cy = centre.y * unit;
  const tight = new Float32Array(width);
  const wide = new Float32Array(width);
  const above = new Float32Array(width);
  for (let x = 0; x < width; x++) {
    const d = ((x * step - cx) / 600) ** 2;
    tight[x] = 2.6 * Math.exp(-2.2 * d);
    wide[x] = 90 * Math.exp(-1.4 * d) * Math.sin((x * step - cx + 1280) / 140);
  }
  for (let y = -1; y < height; y++) {
    const v = y * step;
    const d = ((v - cy) / 600) ** 2;
    const tightY = Math.exp(-2.2 * d);
    const wideY = Math.exp(-1.4 * d);
    let left = 0;
    for (let x = 0; x < width; x++) {
      // One unit of `phase` is one stripe, black or white.
      const phase = (v / (1 + tight[x] * tightY) + wide[x] * wideY) / STRIPE;
      if (y >= 0) {
        const slope = Math.abs(phase - above[x]) + (x ? Math.abs(phase - left) : 0) + 1e-4;
        const stripe = Math.floor(phase);
        const inside = phase - stripe;
        // Distance to the nearest edge, in pixels, softens the last one.
        const cover = Math.min(1, Math.min(inside, 1 - inside) / slope + 0.5);
        const tone = Math.round(255 * (stripe & 1 ? cover : 1 - cover));
        pixels[y * width + x] = 0xff000000 | (tone << 16) | (tone << 8) | tone;
      }
      above[x] = phase;
      left = phase;
    }
  }
}

/**
 * Op art sample: the gallery's wall is the pattern. The swell rests where the photo has it and follows the pointer
 * while it is over the sample. Nothing moves on its own; under reduced motion it is drawn once and stays still.
 */
export function OpArtDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const t = wordsFor(page, locale);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !host || !context) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const unit = () => SPACE / Math.max(canvas.clientWidth, MIN_WIDTH);
    const rest = () => ({ x: canvas.clientWidth * 0.667, y: 560 / unit() });
    let target = rest();
    let centre = target;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      centre = reduce.matches ? target : { x: approach(centre.x, target.x), y: approach(centre.y, target.y) };
      const moving = Math.abs(centre.x - target.x) + Math.abs(centre.y - target.y) > 0.5;
      // Full sharpness once it settles; one pixel per CSS pixel while it moves.
      const scale = moving ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(w * scale);
      const height = Math.round(h * scale);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      const image = context.createImageData(width, height);
      drawSwell(image, scale, unit(), centre);
      context.putImageData(image, 0, 0);
      if (moving) schedule();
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
      target = centre = rest();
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

  return (
    <>
      <canvas ref={canvasRef} className={css.field} aria-hidden="true" />
      <p className={css.nav} aria-hidden="true">
        <span>{t.brand}</span>
        <span>{t.nav}</span>
      </p>
      <p className={css.now}>{t.now}</p>
    </>
  );
}
