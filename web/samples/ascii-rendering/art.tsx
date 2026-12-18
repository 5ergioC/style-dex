"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Shared ASCII renderer for the ascii-rendering sample (AsciiFieldDecor) and its full-screen demo
 * (AsciiDemo), so both draw the same scene: a lit torus floating over a contoured terrain, shaded in code
 * and mapped cell by cell onto a character ramp. The template's boxes are drawn into the same grid with
 * box-drawing characters, and their insides are cleared so the real text on top stays readable.
 */

export const RAMPS = {
  classic: " .:-=+*#%@",
  blocks: " ░▒▓█",
  letters: " .,coCO8@",
} as const;
export type RampName = keyof typeof RAMPS;

/** Where the torus sits (0..1 of the grid), its size (outer radius as a share of the rows) and the horizon row. */
export type Focus = { x: number; y: number; scale: number; horizon: number };
export type BoxLine = "single" | "double";
/** A rectangle in cells, inclusive. Its border is drawn with box-drawing characters; its inside is blank. */
export type Box = { x0: number; y0: number; x1: number; y1: number; line: BoxLine };

export type FrameInput = {
  cols: number;
  rows: number;
  /** Seconds of animation: spins the torus and moves the terrain. */
  time: number;
  /** Extra forward travel over the terrain (the demo ties it to the scroll). */
  travel?: number;
  /** Pointer position over the grid (0..1, may fall outside), or null for a slowly orbiting light. */
  light: { x: number; y: number } | null;
  focus: Focus;
  /** Cell width divided by cell height, so shapes are not stretched. */
  aspect: number;
  ramp: string;
  boxes?: Box[];
};

const LINES: Record<BoxLine, string> = { single: "┌┐└┘─│", double: "╔╗╚╝═║" };

const fract = (value: number) => value - Math.floor(value);
const hash = (x: number, y: number) => fract(Math.sin(x * 127.1 + y * 311.7) * 43758.5453);
const ground = (x: number, z: number) =>
  0.5 * Math.sin(x * 0.9 + z * 0.35) + 0.3 * Math.sin(x * 2.1 - z * 0.8 + 1.3) + 0.2 * Math.sin(x * 4.3 + z * 1.9 + 0.7);

/** One frame as text: `rows` lines of `cols` characters. Pure, so it can run anywhere. */
export function renderAscii({ cols, rows, time, travel = 0, light, focus, aspect, ramp, boxes = [] }: FrameInput): string {
  if (cols < 1 || rows < 1) return "";
  const lum = new Float32Array(cols * rows);
  const widthInRows = (cols * aspect) / rows;

  // Light direction (towards the light, camera looks down +z): from the pointer, or a slow orbit.
  const lx = light ? (light.x - 0.5) * 2 : Math.cos(time * 0.35) * 0.8;
  const ly = light ? (0.5 - light.y) * 2 : 0.55;
  const lLen = Math.hypot(lx, ly, 1);
  const L = [lx / lLen, ly / lLen, -1 / lLen];
  const gLen = Math.hypot(lx, Math.abs(ly) + 0.5, 0.6);
  const G = [lx / gLen, (Math.abs(ly) + 0.5) / gLen, -0.6 / gLen];

  // Background: starfield above the horizon, contoured terrain below it, a soft glow under the pointer.
  const horizon = Math.floor(rows * focus.horizon);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      let value: number;
      if (row > horizon) {
        const t = (row - horizon + 0.5) / (rows - horizon);
        const depth = 1.6 / t;
        const wx = ((col + 0.5) / cols - 0.5) * widthInRows * depth * 2.2;
        const wz = depth + travel;
        const h = ground(wx, wz);
        const nx = -(ground(wx + 0.05, wz) - h) / 0.05;
        const nz = -(ground(wx, wz + 0.05) - h) / 0.05;
        const nLen = Math.hypot(nx, 1, nz);
        const shade = Math.max(0, (nx * G[0] + G[1] + nz * G[2]) / nLen);
        const contour = fract(h * 4) < 0.14 ? 0.18 : 0;
        value = (0.06 + 0.5 * shade + contour) * (0.3 + 0.7 * t);
      } else if (row === horizon) {
        value = 0.2;
      } else {
        const star = hash(col, row);
        value = star > 0.991 ? 0.22 + 0.2 * Math.sin(time * 2 + star * 60) : 0;
      }
      if (light) {
        const dx = ((col + 0.5) / cols - light.x) * widthInRows;
        const dy = (row + 0.5) / rows - light.y;
        value += 0.4 * Math.exp(-(dx * dx + dy * dy) * 30);
      }
      lum[row * cols + col] = value;
    }
  }

  // Torus (the classic spinning-donut projection), depth-tested so near surface wins.
  const size = focus.scale * rows;
  const R1 = 0.42;
  const R2 = 1;
  const K2 = 5;
  const K1 = (size * K2) / (R1 + R2);
  const cx = focus.x * cols;
  const cy = focus.y * rows;
  const depthBuffer = new Float32Array(cols * rows);
  const cA = Math.cos(time * 0.6);
  const sA = Math.sin(time * 0.6);
  const cB = Math.cos(time * 0.35);
  const sB = Math.sin(time * 0.35);
  const thetaSteps = Math.ceil(((2 * Math.PI * R1 * size) / (R1 + R2) / aspect) * 1.6) + 12;
  const phiSteps = Math.ceil(((2 * Math.PI * size) / aspect) * 1.6) + 24;
  for (let i = 0; i < thetaSteps; i++) {
    const theta = (i / thetaSteps) * 2 * Math.PI;
    const ct = Math.cos(theta);
    const st = Math.sin(theta);
    const circleX = R2 + R1 * ct;
    const circleY = R1 * st;
    for (let j = 0; j < phiSteps; j++) {
      const phi = (j / phiSteps) * 2 * Math.PI;
      const cp = Math.cos(phi);
      const sp = Math.sin(phi);
      const x = circleX * (cB * cp + sA * sB * sp) - circleY * cA * sB;
      const y = circleX * (sB * cp - sA * cB * sp) + circleY * cA * cB;
      const ooz = 1 / (K2 + cA * circleX * sp + circleY * sA);
      const col = Math.floor(cx + (K1 * ooz * x) / aspect);
      const row = Math.floor(cy - K1 * ooz * y);
      if (col < 0 || col >= cols || row < 0 || row >= rows) continue;
      const index = row * cols + col;
      if (ooz <= depthBuffer[index]) continue;
      depthBuffer[index] = ooz;
      const nx = ct * (cB * cp + sA * sB * sp) - st * cA * sB;
      const ny = ct * (sB * cp - sA * cB * sp) + st * cA * cB;
      const nz = cA * ct * sp + st * sA;
      lum[index] = 0.1 + 0.9 * Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]);
    }
  }

  const chars: string[] = new Array(cols * rows);
  const top = ramp.length - 1;
  for (let i = 0; i < chars.length; i++) chars[i] = ramp[Math.max(0, Math.min(top, Math.floor(lum[i] * ramp.length)))];

  for (const box of boxes) drawBox(chars, cols, rows, box);

  const lines: string[] = [];
  for (let row = 0; row < rows; row++) lines.push(chars.slice(row * cols, (row + 1) * cols).join(""));
  return lines.join("\n");
}

function drawBox(chars: string[], cols: number, rows: number, { x0, y0, x1, y1, line }: Box) {
  if (x1 <= x0 || y1 <= y0 || x1 < 0 || y1 < 0 || x0 >= cols || y0 >= rows) return;
  const [tl, tr, bl, br, horizontal, vertical] = LINES[line];
  const put = (col: number, row: number, char: string) => {
    if (col >= 0 && col < cols && row >= 0 && row < rows) chars[row * cols + col] = char;
  };
  for (let row = Math.max(0, y0); row <= Math.min(rows - 1, y1); row++) {
    for (let col = Math.max(0, x0); col <= Math.min(cols - 1, x1); col++) {
      const edgeX = col === x0 || col === x1;
      const edgeY = row === y0 || row === y1;
      put(col, row, edgeX && edgeY ? " " : edgeY ? horizontal : edgeX ? vertical : " ");
    }
  }
  put(x0, y0, tl);
  put(x1, y0, tr);
  put(x0, y1, bl);
  put(x1, y1, br);
}

/* ---------- Live field hook ---------- */

export type AsciiSettings = { ramp: string; fontKey: string };

type FieldOptions = {
  pre: RefObject<HTMLPreElement | null>;
  /** Elements (inside the <pre>'s parent) that get a box-drawing frame and a blank inside. */
  boxSelector: string;
  lineFor: (element: HTMLElement) => BoxLine;
  /** Where the torus should be; read every frame and eased towards. */
  focus: (cols: number, rows: number) => Focus;
  /** "parent": light follows the pointer over the <pre>'s parent; "window": anywhere on the page. */
  pointerScope: "parent" | "window";
  /** Ramp and a key that changes with the font size (the cells are re-measured when it changes). */
  settings?: RefObject<AsciiSettings>;
  /** Tie the terrain's forward travel to the page scroll. */
  scrollTravel?: boolean;
};

const STILL_TIME = 1.3;
const FRAME_MS = 50;

/**
 * Fills a <pre> (sized by CSS) with the live scene, about 20 frames a second. Paused off-screen and in
 * hidden tabs. Under reduced motion it draws one still frame and only redraws for layout changes
 * (resize, scroll, settings), never on its own. Sets data-ready on the <pre> after the first frame, so CSS
 * can drop the plain fallback borders once the ASCII frames exist.
 */
export function useAsciiField(options: FieldOptions) {
  const config = useRef(options);
  config.current = options;

  useEffect(() => {
    const pre = config.current.pre.current;
    const host = pre?.parentElement;
    if (!pre || !host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;white-space:pre;pointer-events:none";
    probe.textContent = `${"M".repeat(40)}\n${"M".repeat(40)}`;

    let cellW = 8;
    let cellH = 16;
    let cols = 0;
    let rows = 0;
    let fontKey = "";
    let time = STILL_TIME;
    let last = 0;
    let frame = 0;
    let idle = 0;
    let dirty = true;
    let visible = false;
    let light: { x: number; y: number } | null = null;
    let current: Focus | null = null;

    const measure = () => {
      const style = getComputedStyle(pre);
      probe.style.fontFamily = style.fontFamily;
      probe.style.fontSize = style.fontSize;
      probe.style.fontWeight = style.fontWeight;
      probe.style.lineHeight = style.lineHeight;
      probe.style.letterSpacing = style.letterSpacing;
      host.appendChild(probe);
      const box = probe.getBoundingClientRect();
      probe.remove();
      if (box.width > 0 && box.height > 0) {
        cellW = box.width / 40;
        cellH = box.height / 2;
      }
      cols = Math.max(1, Math.floor(pre.clientWidth / cellW));
      rows = Math.max(1, Math.floor(pre.clientHeight / cellH));
      fontKey = config.current.settings?.current?.fontKey ?? "";
      dirty = true;
    };

    const render = (animate: boolean) => {
      const { boxSelector, lineFor, focus, settings, scrollTravel } = config.current;
      const target = focus(cols, rows);
      if (!current || !animate) current = target;
      else {
        const ease = 0.14;
        current = {
          x: current.x + (target.x - current.x) * ease,
          y: current.y + (target.y - current.y) * ease,
          scale: current.scale + (target.scale - current.scale) * ease,
          horizon: current.horizon + (target.horizon - current.horizon) * ease,
        };
      }
      const origin = pre.getBoundingClientRect();
      const boxes: Box[] = [];
      for (const element of host.querySelectorAll<HTMLElement>(boxSelector)) {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < origin.top || rect.top > origin.bottom || rect.width === 0) continue;
        boxes.push({
          x0: Math.floor((rect.left - origin.left) / cellW),
          x1: Math.ceil((rect.right - origin.left) / cellW) - 1,
          y0: Math.floor((rect.top - origin.top) / cellH),
          y1: Math.ceil((rect.bottom - origin.top) / cellH) - 1,
          line: lineFor(element),
        });
      }
      pre.textContent = renderAscii({
        cols,
        rows,
        time,
        travel: animate ? time * 0.6 + (scrollTravel ? window.scrollY / 300 : 0) : 0,
        light: animate ? light : null,
        focus: current,
        aspect: cellW / cellH,
        ramp: settings?.current?.ramp ?? RAMPS.classic,
        boxes,
      });
      pre.dataset.ready = "true";
      dirty = false;
    };

    // Under reduced motion nothing moves, so the loop only checks five times a second for a redraw
    // (scroll, resize, a changed ramp or font) instead of waking every frame.
    const schedule = () => {
      if (!reduce.matches) frame = requestAnimationFrame(tick);
      else idle = window.setTimeout(() => (frame = requestAnimationFrame(tick)), 200);
    };
    const halt = () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
    };

    const tick = (now: number) => {
      schedule();
      if ((config.current.settings?.current?.fontKey ?? "") !== fontKey) measure();
      const animate = !reduce.matches;
      const due = animate && now - last >= FRAME_MS;
      if (!due && !dirty) return;
      if (animate) time += Math.min((now - last) / 1000, 0.1);
      last = now;
      render(animate);
    };

    const sync = () => {
      halt();
      if (visible && document.visibilityState === "visible") {
        last = performance.now();
        dirty = true;
        frame = requestAnimationFrame(tick);
      }
    };

    measure();
    render(false);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(pre);
    const sizer = new ResizeObserver(measure);
    sizer.observe(pre);
    sizer.observe(host);
    const markDirty = () => (dirty = true);
    const pointerTarget: HTMLElement | Window = config.current.pointerScope === "window" ? window : host;
    const move = (event: Event) => {
      const { clientX, clientY } = event as PointerEvent;
      const box = pre.getBoundingClientRect();
      const x = (clientX - box.left) / box.width;
      const y = (clientY - box.top) / box.height;
      // A pointer past the field (over the text that follows it) no longer steers the light.
      light = x >= 0 && x <= 1 && y >= 0 && y <= 1 ? { x, y } : null;
    };
    const leave = () => (light = null);
    pointerTarget.addEventListener("pointermove", move, { passive: true });
    pointerTarget.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", markDirty, { passive: true });
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", markDirty);
    return () => {
      halt();
      observer.disconnect();
      sizer.disconnect();
      pointerTarget.removeEventListener("pointermove", move);
      pointerTarget.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", markDirty);
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", markDirty);
    };
  }, []);
}
