"use client";

import { useEffect, useRef } from "react";
import { rampDataUrl, renderScene } from "./art";
import css from "./decor.module.css";

/** Pixel size of the boxed sample, in CSS px (the full-screen demo lets the visitor change it). */
const SAMPLE_PIXEL = 3;

/**
 * Dithering sample decor: the moonlit lake from ./art drawn behind the whole sample in four tones of the two brand colours with
 * an 8x8 Bayer matrix, re-rendered only when the sample box changes size. It also hands the card and the
 * specimen a dithered ramp (error diffusion and ordered) through CSS variables on the sample root.
 * Nothing animates, so reduced motion needs no special case.
 */
export function DitherDecor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = canvas?.parentElement?.parentElement;
    if (!canvas || !root) return;
    root.style.setProperty("--dither-ramp-diffused", `url(${rampDataUrl("atkinson")})`);
    root.style.setProperty("--dither-ramp-ordered", `url(${rampDataUrl("bayer")})`);

    let frame = 0;
    let lastSize = "";
    const draw = () => {
      frame = 0;
      const width = root.clientWidth;
      const height = root.clientHeight;
      const size = `${width}x${height}`;
      if (!width || !height || size === lastSize) return;
      lastSize = size;
      renderScene(canvas, width, height, SAMPLE_PIXEL, { method: "bayer", palette: "four", threshold: 0.5 });
    };
    const observer = new ResizeObserver(() => {
      if (!frame) frame = requestAnimationFrame(draw);
    });
    observer.observe(root);
    draw();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={css.layer} aria-hidden="true">
      <canvas ref={canvasRef} className={css.canvas} />
    </div>
  );
}
