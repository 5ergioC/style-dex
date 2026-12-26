"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { ImageDrop, tonesOf } from "../dithering/ImageDrop";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { RAMPS } from "./art";
import { BUST, COLS } from "./bust";
import css from "./decor.module.css";
import { page, template } from "./words";

const RAMP = RAMPS.classic;
const ROWS = BUST.length;
/** Width of a character cell divided by its height, in this sample's type settings. */
const CELL = 0.56;
const BUST_TONES = Float32Array.from(BUST.join(""), (character) => RAMP.indexOf(character) / (RAMP.length - 1));
const STILL = BUST.join("\n");

/**
 * One frame. A light passes slowly over the figure, and around the pointer the picture swells like something under
 * a lens, so the characters are plainly being chosen again and again.
 */
function render(tones: Float32Array, time: number, lens: { x: number; y: number; force: number }): string {
  let text = "";
  const sweep = ((time * 0.16) % 1.7) - 0.35;
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const dx = (col - lens.x) * CELL;
      const dy = row - lens.y;
      const near = Math.exp(-(dx * dx + dy * dy) / 42) * lens.force;
      const fromCol = Math.round(col - (dx / CELL) * near * 0.55);
      const fromRow = Math.round(row - dy * near * 0.55);
      const inside = fromCol >= 0 && fromCol < COLS && fromRow >= 0 && fromRow < ROWS;
      let tone = inside ? tones[fromRow * COLS + fromCol] : 0;
      const band = (col / COLS) * 0.6 + (row / ROWS) * 0.4 - sweep;
      if (tone > 0) tone += near * 0.2 - 0.32 * Math.exp(-band * band * 90);
      const step = Math.round(Math.min(1, Math.max(0, tone)) * (RAMP.length - 1));
      text += RAMP[step];
    }
    if (row < ROWS - 1) text += "\n";
  }
  return text;
}

/**
 * asciify's page: the photo's bust in green characters, redrawn live and bent by the pointer, the command that made
 * it, and the visitor's own picture if they give one. The loop stops off screen; reduced motion keeps the still.
 */
export function AsciiBustDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  const pre = useRef<HTMLPreElement>(null);
  const tones = useRef<Float32Array>(BUST_TONES);
  const [file, setFile] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const still = useReducedMotion();

  useEffect(() => {
    const screen = pre.current;
    if (!screen) return;
    const lens = { x: COLS / 2, y: ROWS / 2, force: 0, target: 0 };
    let time = 0;
    let last = 0;
    let request = 0;
    let shown = "";
    const show = (text: string) => {
      if (text !== shown) screen.textContent = shown = text;
    };
    if (still) {
      show(render(tones.current, 0, lens));
      return;
    }
    const tick = (now: number) => {
      request = requestAnimationFrame(tick);
      // 30 frames a second are plenty for characters.
      if (now - last < 32) return;
      time += Math.min(0.1, (now - last) / 1000);
      last = now;
      lens.force += (lens.target - lens.force) * 0.18;
      show(render(tones.current, time, lens));
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      if (entry.isIntersecting) request = requestAnimationFrame(tick);
    });
    observer.observe(screen);
    const move = (event: PointerEvent) => {
      const box = screen.getBoundingClientRect();
      lens.x = ((event.clientX - box.left) / box.width) * COLS;
      lens.y = ((event.clientY - box.top) / box.height) * ROWS;
      lens.target = 1;
    };
    const leave = () => (lens.target = 0);
    screen.addEventListener("pointermove", move);
    screen.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      screen.removeEventListener("pointermove", move);
      screen.removeEventListener("pointerleave", leave);
    };
  }, [still, file]);

  return (
    <>
      <div className={css.figure} role="img" aria-label={file ? words.yours : words.bust} data-coloured={copy.heroTitle === wordsFor(template, locale).heroTitle ? "" : undefined}>
        <pre ref={pre} className={css.screen} aria-hidden="true">
          {STILL}
        </pre>
      </div>
      <ImageDrop
        onImage={(image, name) => {
          tones.current = tonesOf(image, COLS, ROWS, { cellRatio: CELL });
          setFailed(false);
          setFile(name);
        }}
        onError={() => setFailed(true)}
        onReset={() => {
          tones.current = BUST_TONES;
          setFailed(false);
          setFile(null);
        }}
      />
      <div className={css.nav} aria-hidden="true">
        <b>asciify</b>
        {words.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <p className={css.command}>
        <span>
          <b>$</b> npx asciify <em>{file ?? "bust.jpg"}</em> --cols 72
        </span>
        <i aria-hidden="true" />
        <strong role="status">{failed ? words.error : ""}</strong>
      </p>
    </>
  );
}
