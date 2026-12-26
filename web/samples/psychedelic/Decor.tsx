"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Orange, blue, magenta, green: neighbours that vibrate against each other. */
const INKS = [
  [255, 107, 26],
  [41, 66, 255],
  [255, 43, 214],
  [56, 230, 77],
];
/** Colour table resolution, and how many of its entries blend one band into the next (about a pixel). */
const TABLE = 1024;
const BLEND = 7;
/** Milliseconds for the bands to flow through all four colours once: slow enough never to flash. */
const CYCLE = 26000;

/** Colour of every phase of the bands, as canvas pixels. */
function inkTable() {
  const table = new Uint32Array(TABLE);
  const band = TABLE / INKS.length;
  for (let i = 0; i < TABLE; i++) {
    const ink = Math.floor(i / band);
    const mix = Math.max(0, 1 - (i % band) / BLEND);
    const [r, g, b] = INKS[ink].map((channel, c) => Math.round(channel + (INKS[(ink + INKS.length - 1) % INKS.length][c] - channel) * mix));
    table[i] = 0xff000000 | (b << 16) | (g << 8) | r;
  }
  return table;
}

/**
 * The marbled swirl: a polar twist plus domain warping, stored as one band phase per pixel. The field is worked out
 * once; moving it is only a walk along the colour table. `unit` is the poster's height in pixels, its centre (cx, cy).
 */
function swirlPhases(width: number, height: number, unit: number, cx: number, cy: number) {
  const phases = new Uint16Array(width * height);
  for (let y = 0; y < height; y++) {
    const v = (cy - y) / unit;
    for (let x = 0; x < width; x++) {
      const u = (x - cx) / unit;
      const r = Math.hypot(u, v);
      const angle = Math.atan2(v, u) + 3.2 * Math.exp(-r * 1.6);
      let px = Math.cos(angle) * r;
      let py = Math.sin(angle) * r;
      for (let f = 1; f < 4; f++) {
        const [qx, qy] = [px, py];
        px += (0.18 / f) * Math.sin(f * 3.1 * qy + 1.3);
        py += (0.18 / f) * Math.cos(f * 2.7 * qx + 0.7);
      }
      const band = Math.hypot(px, py) * 5 + 0.25 * Math.sin(angle * 6);
      phases[y * width + x] = (band - Math.floor(band)) * TABLE;
    }
  }
  return phases;
}

/** Lettering size that keeps a line on its arc, however long the words are. */
const fit = (text: string, size: number, room: number) => Math.min(size, Math.round(room / (text.length * 0.72)));

/**
 * Psychedelic sample: a full-bleed marbled swirl whose colours flow slowly outward, with the headline bent over it
 * and a second line under it. Slow, never flashing; stops off screen and under reduced motion. Drawn for StyleDex.
 */
export function PsychedelicDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { sub } = wordsFor(page, locale);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const table = inkTable();
    let phases = new Uint16Array(0);
    let image: ImageData | null = null;
    let pixels = new Uint32Array(0);
    let visible = false;
    let frame = 0;
    let last = 0;

    const paint = (now: number) => {
      if (!image) return;
      const shift = TABLE - Math.floor(((now % CYCLE) / CYCLE) * TABLE);
      for (let i = 0; i < phases.length; i++) pixels[i] = table[(phases[i] + shift) & (TABLE - 1)];
      context.putImageData(image, 0, 0);
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      // Twenty-five steps a second are plenty for a drift this slow.
      if (now - last < 40) return;
      last = now;
      paint(now);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (visible && !reduce.matches) frame = requestAnimationFrame(tick);
      else paint(last);
    };
    const measure = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h || (w === canvas.width && h === canvas.height)) return;
      canvas.width = w;
      canvas.height = h;
      // The poster is 960 x 600 on wide samples; narrow ones enlarge it so the bands keep their weight.
      const unit = Math.max(w * 0.625, 380);
      phases = swirlPhases(w, h, unit, w / 2, w < 704 ? unit * 0.45 : unit / 2);
      image = context.createImageData(w, h);
      pixels = new Uint32Array(image.data.buffer);
      run();
    };
    const sizer = new ResizeObserver(measure);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });

    sizer.observe(canvas);
    watcher.observe(canvas);
    reduce.addEventListener("change", run);
    return () => {
      sizer.disconnect();
      watcher.disconnect();
      reduce.removeEventListener("change", run);
      cancelAnimationFrame(frame);
    };
  }, []);

  const lines = [
    { text: copy.heroTitle.toUpperCase(), size: 104, room: 780, path: "M120 300C200 40 760 40 840 300", className: css.top },
    { text: sub, size: 58, room: 700, path: "M200 360C300 520 660 520 760 360", className: css.bottom },
  ];
  return (
    <div className={css.layer} aria-hidden="true">
      <canvas ref={canvasRef} className={css.swirl} />
      <svg className={css.type} viewBox="0 0 960 600" focusable="false">
        {lines.map(({ text, size, room, path, className }, i) => (
          <g key={i} className={className} fontSize={fit(text, size, room)}>
            <path id={`sd-psychedelic-arc-${i}`} d={path} fill="none" />
            {/* A dark edge under the coloured outline keeps the word whole over the bands. */}
            {["edge", "ink"].map((pass) => (
              <text key={pass} className={css[pass]} textAnchor="middle">
                <textPath href={`#sd-psychedelic-arc-${i}`} startOffset="50%">
                  {text}
                </textPath>
              </text>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
