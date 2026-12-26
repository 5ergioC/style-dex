"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { dither, paint, type DitherMethod } from "./art";
import css from "./decor.module.css";
import { ImageDrop, tonesOf } from "./ImageDrop";
import { page, template } from "./words";

const CAT = "/sample-img/dithering-cat.webp";
/** The cat is a dark photograph; this is the exposure the photo of the style was printed with. */
const CAT_PRINT = { gain: 1.48, black: 0.03 };
const METHODS: { method: DitherMethod; name: string }[] = [
  { method: "bayer", name: "BAYER 8×8" },
  { method: "atkinson", name: "ATKINSON" },
  { method: "floyd", name: "FLOYD–STEINBERG" },
];

type Grid = { key: string; source: CanvasImageSource; cols: number; rows: number; tones: Float32Array };

/**
 * Bitpet: the photo's cat, dithered here and now from a grey photograph (StockSnap, CC0). The three chips change the
 * method, the pointer is a lamp that shows how the dots thicken with light, and the visitor can drop a picture of
 * their own. Runs only when something changes, so there is no loop to stop.
 */
export function DitherDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  const [method, setMethod] = useState<DitherMethod>("bayer");
  const [own, setOwn] = useState<ImageBitmap | null>(null);
  const [failed, setFailed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cat = useRef<HTMLImageElement | null>(null);
  const grid = useRef<Grid | null>(null);
  const lamp = useRef<{ x: number; y: number } | null>(null);
  const request = useRef(0);
  const settings = useRef({ method, own });

  const draw = () => {
    request.current = 0;
    const canvas = canvasRef.current;
    const box = canvas?.parentElement;
    const { method: chosen, own: picture } = settings.current;
    const source = picture ?? cat.current;
    if (!canvas || !box || !source) return;
    // Whole CSS pixels only: 2 like the photo, 3 where the sample is larger than it.
    const pixel = box.clientWidth > 1100 ? 3 : 2;
    const cols = Math.ceil(box.clientWidth / pixel);
    const rows = Math.ceil(box.clientHeight / pixel);
    if (cols < 2 || rows < 2) return;
    const key = `${cols}x${rows}`;
    if (grid.current?.key !== key || grid.current.source !== source) grid.current = { key, source, cols, rows, tones: tonesOf(source, cols, rows, picture ? {} : CAT_PRINT) };
    let { tones } = grid.current;
    const light = lamp.current;
    if (light) {
      const reach = 70 * (cols / 480);
      tones = tones.map((tone, i) => {
        const dx = (i % cols) - light.x * cols;
        const dy = Math.floor(i / cols) - light.y * rows;
        return tone + 0.55 * Math.exp(-(dx * dx + dy * dy) / (reach * reach));
      });
    }
    paint(canvas, dither(tones, cols, rows, { method: chosen, palette: "two", threshold: 0.5 }), cols, rows, "two");
    canvas.style.width = `${cols * pixel}px`;
    canvas.style.height = `${rows * pixel}px`;
    canvas.dataset.ready = "true";
  };
  const drawRef = useRef(draw);
  const ask = () => {
    if (!request.current) request.current = requestAnimationFrame(() => drawRef.current());
  };

  useEffect(() => {
    settings.current = { method, own };
    ask();
  }, [method, own]);

  useEffect(() => {
    const box = canvasRef.current?.parentElement;
    if (!box) return;
    const picture = new Image();
    picture.onload = () => {
      cat.current = picture;
      ask();
    };
    picture.src = CAT;
    const observer = new ResizeObserver(ask);
    observer.observe(box);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request.current);
      request.current = 0;
    };
  }, []);

  const shine = (event: PointerEvent<HTMLDivElement>) => {
    const area = event.currentTarget.getBoundingClientRect();
    lamp.current = { x: (event.clientX - area.left) / area.width, y: (event.clientY - area.top) / area.height };
    ask();
  };

  return (
    <>
      <div
        className={css.scene}
        role="img"
        aria-label={own ? words.yours : words.cat}
        data-own-picture={own ? "" : undefined}
        data-coloured={copy.heroTitle === wordsFor(template, locale).heroTitle ? "" : undefined}
        onPointerMove={shine}
        onPointerLeave={() => {
          lamp.current = null;
          ask();
        }}
      >
        <canvas ref={canvasRef} className={css.canvas} />
      </div>
      <ImageDrop
        onImage={(image) => {
          setFailed(false);
          setOwn(image);
        }}
        onError={() => setFailed(true)}
        onReset={() => {
          setFailed(false);
          setOwn(null);
        }}
      />
      <div className={css.nav} data-own={own ? "" : undefined} aria-hidden="true">
        <span>BITPET</span>
        <span>{words.nav}</span>
      </div>
      <div className={css.chips} role="group" aria-label={words.methods}>
        {METHODS.map(({ method: value, name }) => (
          <button key={value} type="button" aria-pressed={method === value} onClick={() => setMethod(value)}>
            {name}
          </button>
        ))}
        <span role="status">{failed ? words.error : ""}</span>
      </div>
    </>
  );
}
