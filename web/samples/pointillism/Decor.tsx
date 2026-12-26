"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** How much closer the loupe brings the canvas, and the size of one dab on screen. */
const ZOOM = 3;
const DAB = 11;

/** Repeatable noise for a dab, so it keeps its place and colour while the loupe moves over it. */
const noise = (i: number, j: number, salt: number) => {
  const n = Math.sin(i * 127.1 + j * 311.7 + salt * 74.7) * 43758.5453;
  return n - Math.floor(n);
};

/** Pushes a colour away from grey, warm or cool at random: the unmixed neighbours that average back to it. */
function unmix(r: number, g: number, b: number, turn: number): string {
  const mean = (r + g + b) / 3;
  const warm = turn < 0.5 ? 26 : -26;
  const pure = (channel: number, shift: number) => Math.round(Math.min(255, Math.max(0, 14 + mean + (channel - mean) * 2.4 + shift)));
  return `rgb(${pure(r, warm)} ${pure(g, 0)} ${pure(b, -warm)})`;
}

/**
 * Pointillism sample: Seurat's Circus Sideshow (The Met 437654, public domain) in its frame. A loupe follows the
 * pointer and redraws that patch as separate dabs of colour sampled from the painting; the hero's main button opens
 * the loupe over the whole canvas and closes it again.
 */
export function PointillismDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const t = wordsFor(page, locale);

  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const button = canvas?.closest("[data-sample]")?.querySelector<HTMLButtonElement>('[data-part="button"][data-variant="primary"]');
    if (!image || !canvas || !context) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let source: ImageData | null = null;
    let at = { x: 0, y: 0 };
    let radius = 0;
    let open = false;
    let over = false;
    let frame = 0;

    /** The painting as laid out (object-fit: cover), one sample per CSS pixel. */
    const sample = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!image.naturalWidth || !w || !h) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const copy = document.createElement("canvas");
      copy.width = w;
      copy.height = h;
      const pen = copy.getContext("2d", { willReadFrequently: true });
      if (!pen) return;
      const fit = Math.max(w / image.naturalWidth, h / image.naturalHeight);
      const [iw, ih] = [image.naturalWidth * fit, image.naturalHeight * fit];
      pen.drawImage(image, (w - iw) / 2, (h - ih) / 2, iw, ih);
      source = pen.getImageData(0, 0, w, h);
      if (!over) at = { x: w / 2, y: h / 2 };
      schedule();
    };

    const draw = () => {
      frame = 0;
      if (!source) return;
      const { width: w, height: h, data } = source;
      const goal = open ? Math.hypot(w, h) : over ? Math.min(w, h) * 0.24 : 0;
      radius = reduce.matches || Math.abs(goal - radius) < 0.5 ? goal : radius + (goal - radius) * 0.16;
      context.clearRect(0, 0, w, h);
      if (radius > 0) {
        context.save();
        context.beginPath();
        context.arc(at.x, at.y, radius, 0, Math.PI * 2);
        context.clip();
        context.fillStyle = "#3d3546";
        context.fillRect(0, 0, w, h);
        const cell = DAB / ZOOM;
        // Only the cells that land inside both the loupe and the painting.
        const from = (centre: number) => Math.floor((centre - Math.min(centre, radius) / ZOOM) / cell) - 1;
        const to = (centre: number, size: number) => Math.ceil((centre + Math.min(size - centre, radius) / ZOOM) / cell) + 1;
        for (let j = from(at.y); j <= to(at.y, h); j++) {
          for (let i = from(at.x); i <= to(at.x, w); i++) {
            const x = (i + noise(i, j, 1)) * cell;
            const y = (j + noise(i, j, 2)) * cell;
            const px = Math.min(w - 1, Math.max(0, Math.round(x)));
            const py = Math.min(h - 1, Math.max(0, Math.round(y)));
            const k = (py * w + px) * 4;
            context.fillStyle = unmix(data[k], data[k + 1], data[k + 2], noise(i, j, 3));
            context.beginPath();
            context.arc(at.x + (x - at.x) * ZOOM, at.y + (y - at.y) * ZOOM, DAB * (0.46 + noise(i, j, 4) * 0.22), 0, Math.PI * 2);
            context.fill();
          }
        }
        context.restore();
        if (!open) {
          context.strokeStyle = "#f5f1e8";
          context.lineWidth = 4;
          context.beginPath();
          context.arc(at.x, at.y, Math.max(0, radius - 2), 0, Math.PI * 2);
          context.stroke();
        }
      }
      if (radius !== goal) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      at = { x: event.clientX - box.left, y: event.clientY - box.top };
      over = true;
      schedule();
    };
    const onLeave = () => {
      over = false;
      schedule();
    };
    const onToggle = () => {
      open = !open;
      button?.setAttribute("aria-pressed", String(open));
      schedule();
    };
    const sizer = new ResizeObserver(sample);

    sizer.observe(canvas);
    image.addEventListener("load", sample);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    button?.addEventListener("click", onToggle);
    return () => {
      sizer.disconnect();
      image.removeEventListener("load", sample);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      button?.removeEventListener("click", onToggle);
      button?.removeAttribute("aria-pressed");
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <p className={css.nav} aria-hidden="true">
        <b>{t.brand}</b>
        {t.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </p>
      <figure className={css.painting}>
        <div className={css.frame}>
          <img ref={imageRef} src="/sample-img/pointillism-sideshow.webp" alt="" loading="lazy" decoding="async" />
          <canvas ref={canvasRef} aria-hidden="true" />
        </div>
        <figcaption>
          <i>{t.caption}</i>
          <span>{t.hint}</span>
        </figcaption>
      </figure>
    </>
  );
}
