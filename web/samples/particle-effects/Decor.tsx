"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page } from "./words";

type Dot = { homeX: number; homeY: number; x: number; y: number; vx: number; vy: number; r: number; colour: string; phase: number };

const LINK = 95;
/** Radius kept clear around the pointer, and of the ring drawn there. */
const CLEAR = 90;
const RING = 60;
const PHOTO = { width: 960, height: 600, dots: 170, restX: 750, restY: 310 };

/** The generator the photo was drawn with; another one would place the dots elsewhere. */
const sequence = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const colourOf = (hue: number) => (hue > 0.93 ? "#ff5c8a" : hue > 0.86 ? "#ffd166" : "#ffffff");

/** Where a dot stands when the clear circle is at (px, py). */
const pushed = (x: number, y: number, px: number, py: number) => {
  const distance = Math.hypot(x - px, y - py);
  if (distance >= CLEAR) return [x, y];
  const k = CLEAR / Math.max(distance, 1);
  return [px + (x - px) * k, py + (y - py) * k];
};

/**
 * The photo's own field: same seed, so at rest every dot is where the picture has it. Narrow samples get a field of
 * the same density with the thin zone under the copy instead of left of the ring. Units are pixels of the photo.
 */
function populate(width: number, height: number, restX: number, restY: number, wide: boolean): Dot[] {
  const next = sequence(11);
  const dots: Dot[] = [];
  const add = (top: number, band: number, count: number, thin: (x: number, y: number) => boolean) => {
    const raw = Array.from({ length: count }, () => {
      const homeX = next() * width;
      const homeY = top + next() * band;
      const [x, y] = pushed(homeX, homeY, restX, restY);
      return { homeX, homeY, x, y, vx: 0, vy: 0, r: 0.8 + next() * 1.8, colour: colourOf(next()), phase: homeX * 0.7 };
    });
    dots.push(...raw.filter(({ x, y }) => !(thin(x, y) && next() < 0.7)));
  };
  const density = PHOTO.dots / (PHOTO.width * PHOTO.height);
  if (wide) {
    add(0, PHOTO.height, PHOTO.dots, (x, y) => x < 480 && y > 150 && y < 480);
    if (height > PHOTO.height) add(PHOTO.height, height - PHOTO.height, Math.round(density * width * (height - PHOTO.height)), () => false);
  } else add(0, height, Math.round(density * width * height), (_, y) => y > restY + 130);
  return dots;
}

/**
 * Meshwork's network: dots joined when they are close, pushed out of a ring that follows the pointer and thrown back
 * by a click. It stops off screen and in hidden tabs; reduced motion shows the photo's frame.
 */
export function MeshworkDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    const root = canvas?.parentElement;
    if (!canvas || !context || !root) return;
    let dots: Dot[] = [];
    let scale = 1;
    let time = 0;
    let last = 0;
    let request = 0;
    let visible = false;
    const rest = { x: PHOTO.restX, y: PHOTO.restY };
    const ring = { x: rest.x, y: rest.y, tx: rest.x, ty: rest.y };

    const draw = () => {
      const unit = (canvas.width / canvas.clientWidth) * scale;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.setTransform(unit, 0, 0, unit, 0, 0);
      context.lineWidth = 0.7;
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          if (dx > LINK || dx < -LINK) continue;
          const distance = Math.hypot(dx, dots[i].y - dots[j].y);
          if (distance >= LINK) continue;
          context.strokeStyle = `rgba(92,225,230,${(1 - distance / LINK) * 0.45})`;
          context.beginPath();
          context.moveTo(dots[i].x, dots[i].y);
          context.lineTo(dots[j].x, dots[j].y);
          context.stroke();
        }
      }
      for (const dot of dots) {
        context.fillStyle = dot.colour;
        context.beginPath();
        context.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        context.fill();
      }
      context.strokeStyle = "rgba(92,225,230,0.35)";
      context.lineWidth = 1;
      context.beginPath();
      context.arc(ring.x, ring.y, RING, 0, Math.PI * 2);
      context.stroke();
      context.save();
      context.shadowColor = "#5ce1e6";
      context.shadowBlur = 14;
      context.fillStyle = "#ffffff";
      context.beginPath();
      context.arc(ring.x, ring.y, 6, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const tick = (now: number) => {
      // Steps of a sixtieth, so the field moves the same on any screen.
      const step = Math.min(3, ((now - last) / 1000) * 60);
      last = now;
      time += step / 60;
      ring.x += (ring.tx - ring.x) * (1 - Math.pow(0.8, step));
      ring.y += (ring.ty - ring.y) * (1 - Math.pow(0.8, step));
      for (const dot of dots) {
        const wander = Math.min(1, time / 2) * 9;
        const [tx, ty] = pushed(dot.homeX + wander * Math.sin(time * 0.5 + dot.phase), dot.homeY + wander * Math.cos(time * 0.42 + dot.phase * 1.7), ring.x, ring.y);
        const drag = Math.pow(0.86, step);
        dot.vx = (dot.vx + (tx - dot.x) * 0.02 * step) * drag;
        dot.vy = (dot.vy + (ty - dot.y) * 0.02 * step) * drag;
        dot.x += dot.vx * step;
        dot.y += dot.vy * step;
      }
      draw();
      request = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(request);
      if (still || !visible || document.visibilityState !== "visible") return;
      last = performance.now();
      request = requestAnimationFrame(tick);
    };

    const sizer = new ResizeObserver(() => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const wide = width >= 736;
      scale = width / (wide ? PHOTO.width : 480);
      Object.assign(rest, wide ? { x: PHOTO.restX, y: PHOTO.restY } : { x: 300, y: 200 });
      Object.assign(ring, { x: rest.x, y: rest.y, tx: rest.x, ty: rest.y });
      dots = populate(width / scale, height / scale, rest.x, rest.y, wide);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      draw();
      canvas.dataset.ready = "true";
    });
    sizer.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      ring.tx = (event.clientX - box.left) / scale;
      ring.ty = (event.clientY - box.top) / scale;
    };
    const leave = () => Object.assign(ring, { tx: rest.x, ty: rest.y });
    const burst = (event: PointerEvent) => {
      move(event);
      for (const dot of dots) {
        const dx = dot.x - ring.tx;
        const dy = dot.y - ring.ty;
        const distance = Math.max(1, Math.hypot(dx, dy));
        const kick = Math.max(0, 1 - distance / 340) * 22;
        dot.vx += (dx / distance) * kick;
        dot.vy += (dy / distance) * kick;
      }
    };
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("pointerdown", burst);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(request);
      sizer.disconnect();
      observer.disconnect();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointerdown", burst);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [still]);

  return (
    <>
      <canvas ref={ref} className={css.field} aria-hidden="true" />
      <div className={css.nav} aria-hidden="true">
        <b>Meshwork</b>
        <span>{wordsFor(page, locale).nav}</span>
      </div>
    </>
  );
}
