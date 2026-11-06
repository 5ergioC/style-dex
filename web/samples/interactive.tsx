"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { flushSync } from "react-dom";
import css from "./interactive.module.css";
import type { SampleCopy } from "./Template";

/**
 * Interactive decor for the interaction samples. Each one finds its sample root (the parent of a marker
 * element), works with pointer, wheel or scroll input, and falls back to the static sample when the
 * feature is missing, on touch-only devices where it makes no sense, and under prefers-reduced-motion.
 */

type Props = { copy: SampleCopy };

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Returns the sample root that contains the element behind `ref`. */
const rootOf = (ref: RefObject<HTMLElement | null>) => ref.current?.parentElement ?? null;

/** Shows the hint, or the reduced-motion note when the effect is switched off. */
function Hint({ text, copy, off }: { text: string; copy: SampleCopy; off: boolean }) {
  return <p className={css.hint}>{off ? copy.reduced : text}</p>;
}

/** Custom cursor: an eased follower ring that grows over interactive parts. The native cursor stays. */
export function CustomCursorDecor({ copy }: Props) {
  const dot = useRef<HTMLSpanElement>(null);
  const [off, setOff] = useState(false);

  useEffect(() => {
    const follower = dot.current;
    const root = rootOf(dot);
    if (!follower || !root) return;
    if (reducedMotion() || !finePointer()) {
      setOff(reducedMotion());
      return;
    }
    let frame = 0;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    const step = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      follower.style.transform = `translate(${current.x}px, ${current.y}px)`;
      frame = Math.hypot(target.x - current.x, target.y - current.y) > 0.3 ? requestAnimationFrame(step) : 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = root.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      if (!follower.dataset.visible) {
        current.x = target.x;
        current.y = target.y;
        follower.dataset.visible = "true";
      }
      follower.dataset.hover = (event.target as Element).closest("button, input, a, label") ? "true" : "";
      if (!frame) frame = requestAnimationFrame(step);
    };
    const leave = () => delete follower.dataset.visible;
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <Hint text={copy.cursorHint} copy={copy} off={off} />
      <span ref={dot} className={css.cursor} aria-hidden="true" />
    </>
  );
}

/** Magnetic buttons: each button leans toward the pointer inside an enlarged field and springs back. */
export function MagneticDecor({ copy }: Props) {
  const marker = useRef<HTMLSpanElement>(null);
  const [off, setOff] = useState(false);

  useEffect(() => {
    const root = rootOf(marker);
    if (!root) return;
    if (reducedMotion() || !finePointer()) {
      setOff(reducedMotion());
      return;
    }
    const buttons = [...root.querySelectorAll<HTMLElement>('[data-part="button"]')];
    const strength = 0.4;
    const reach = 80;
    const move = (event: PointerEvent) => {
      for (const button of buttons) {
        const box = button.getBoundingClientRect();
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height / 2);
        const inField = Math.abs(dx) < box.width / 2 + reach && Math.abs(dy) < box.height / 2 + reach;
        button.style.transform = inField ? `translate(${dx * strength}px, ${dy * strength}px)` : "";
        button.dataset.magnet = inField ? "on" : "";
      }
    };
    const reset = () => buttons.forEach((button) => ((button.style.transform = ""), (button.dataset.magnet = "")));
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", reset);
    return () => {
      reset();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <>
      <Hint text={copy.magnetHint} copy={copy} off={off} />
      <span ref={marker} hidden />
    </>
  );
}

/**
 * Smooth scroll inside the sample (which is its own scroll container): wheel input is eased toward its
 * target with a lerp. Distance never changes, scrollbars, keys and touch stay native, and at either end
 * the wheel passes through to the page so nothing traps the reader.
 */
export function SmoothScrollDecor({ copy }: Props) {
  const marker = useRef<HTMLSpanElement>(null);
  const [off, setOff] = useState(false);

  useEffect(() => {
    const root = rootOf(marker);
    if (!root) return;
    if (reducedMotion()) {
      setOff(true);
      return;
    }
    let target = root.scrollTop;
    let frame = 0;
    const max = () => root.scrollHeight - root.clientHeight;
    const step = () => {
      const diff = target - root.scrollTop;
      if (Math.abs(diff) < 0.5) {
        root.scrollTop = target;
        frame = 0;
        return;
      }
      root.scrollTop += diff * 0.1;
      frame = requestAnimationFrame(step);
    };
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaMode === 2 ? event.deltaY * root.clientHeight : event.deltaY;
      const next = Math.max(0, Math.min(max(), target + delta));
      if (next === target && (target <= 0 || target >= max())) return; // at an end: let the page scroll
      event.preventDefault();
      target = next;
      if (!frame) frame = requestAnimationFrame(step);
    };
    const sync = () => {
      if (!frame) target = root.scrollTop; // scrollbar, keys or touch moved it
    };
    root.addEventListener("wheel", wheel, { passive: false });
    root.addEventListener("scroll", sync, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("wheel", wheel);
      root.removeEventListener("scroll", sync);
    };
  }, []);

  return (
    <>
      <Hint text={copy.scrollHint} copy={copy} off={off} />
      <span ref={marker} hidden />
    </>
  );
}

/** Parallax: three planes behind the content move at different speeds as the page scrolls past. */
export function ParallaxDecor({ copy }: Props) {
  const layers = useRef<HTMLDivElement>(null);
  const [off, setOff] = useState(false);

  useEffect(() => {
    const group = layers.current;
    const root = group?.parentElement;
    if (!group || !root) return;
    if (reducedMotion()) {
      setOff(true);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = root.getBoundingClientRect();
      const progress = (box.top + box.height / 2 - window.innerHeight / 2) / window.innerHeight;
      root.style.setProperty("--parallax", Math.max(-1.5, Math.min(1.5, progress)).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      } else window.removeEventListener("scroll", onScroll);
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <Hint text={copy.parallaxHint} copy={copy} off={off} />
      <div ref={layers} className={css.parallax} aria-hidden="true">
        <svg className={css.plane} data-depth="1" viewBox="0 0 400 200" preserveAspectRatio="none">
          <path d="M0 120 L60 60 L110 100 L170 40 L240 110 L300 60 L400 100 V200 H0 Z" fill="#e8a2a2" />
        </svg>
        <svg className={css.plane} data-depth="2" viewBox="0 0 400 200" preserveAspectRatio="none">
          <path d="M0 150 L80 100 L150 140 L220 90 L300 145 L400 110 V200 H0 Z" fill="#a35d7a" />
        </svg>
        <svg className={css.plane} data-depth="3" viewBox="0 0 400 200" preserveAspectRatio="none">
          <path d="M0 175 L60 145 L130 172 L200 140 L270 170 L340 150 L400 165 V200 H0 Z" fill="#3d2a4f" />
        </svg>
      </div>
    </>
  );
}

/**
 * View transitions: a button swaps the sample's layout. With the View Transition API the named parts
 * morph to their new place; without it (or under reduced motion, see globals.css) the swap is instant.
 */
export function ViewTransitionDecor({ copy }: Props) {
  const marker = useRef<HTMLDivElement>(null);
  const [alt, setAlt] = useState(false);

  const swap = () => {
    const root = marker.current?.parentElement;
    const apply = () =>
      flushSync(() => {
        setAlt((value) => {
          const next = !value;
          if (root) root.dataset.layout = next ? "alt" : "";
          return next;
        });
      });
    const start = (document as Document & { startViewTransition?: (update: () => void) => unknown }).startViewTransition;
    // Hidden documents and reduced motion swap instantly; the API would skip or delay the update there.
    if (start && !document.hidden && !reducedMotion()) start.call(document, apply);
    else apply();
  };

  return (
    <div ref={marker} className={css.toolbar}>
      <button type="button" className={css.swap} aria-pressed={alt} onClick={swap}>
        {copy.swap}
      </button>
    </div>
  );
}

/** Scrollytelling: text steps scroll past a sticky chart; the step in view decides which bar is highlighted. */
export function ScrollytellingDecor({ copy }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const steps = [copy.step1, copy.step2, copy.step3];
  const highlight = [-1, 2, 3];

  useEffect(() => {
    const container = box.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
      },
      { root: container, threshold: 0.6 },
    );
    container.querySelectorAll("[data-step]").forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className={css.scrolly} tabIndex={0} aria-label={copy.scrollyLabel}>
      <div className={css.chart} aria-hidden="true">
        {[34, 52, 40, 68, 46].map((height, i) => (
          <span key={i} style={{ height: `${height}%` }} data-on={highlight[active] === -1 || highlight[active] === i ? "true" : undefined} />
        ))}
      </div>
      <div className={css.steps}>
        {steps.map((text, i) => (
          <p key={i} data-step={i} data-active={active === i ? "true" : undefined}>
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}

/** Infinite canvas: drag the empty board to pan it; notes and the dot grid move together. */
export function InfiniteCanvasDecor({ copy }: Props) {
  const board = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = board.current;
    const root = layer?.parentElement;
    if (!layer || !root) return;
    let pan = { x: 0, y: 0 };
    let start: { x: number; y: number; px: number; py: number } | null = null;
    const apply = () => {
      layer.style.transform = `translate(${pan.x}px, ${pan.y}px)`;
      root.style.backgroundPosition = `${pan.x}px ${pan.y}px`;
    };
    const down = (event: PointerEvent) => {
      if ((event.target as Element).closest("button, input, a, label, [data-part='card'], [data-part='specimen'], [data-part='field']")) return;
      start = { x: event.clientX, y: event.clientY, px: pan.x, py: pan.y };
      root.setPointerCapture(event.pointerId);
      root.dataset.panning = "true";
    };
    const move = (event: PointerEvent) => {
      if (!start) return;
      pan = { x: start.px + event.clientX - start.x, y: start.py + event.clientY - start.y };
      apply();
    };
    const up = () => {
      start = null;
      delete root.dataset.panning;
    };
    root.addEventListener("pointerdown", down);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerup", up);
    root.addEventListener("pointercancel", up);
    return () => {
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerup", up);
      root.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <>
      <p className={css.hint}>{copy.panHint}</p>
      <div ref={board} className={css.board} aria-hidden="true">
        <span style={{ left: "62%", top: "8%", background: "#ffe27a", rotate: "-3deg" }} />
        <span style={{ left: "80%", top: "26%", background: "#9fd8ff" }} data-selected="true" />
        <span style={{ left: "70%", top: "48%", background: "#ffc2d1", rotate: "4deg" }} />
      </div>
    </>
  );
}

/** Particle effects: a 2D canvas of drifting, linked particles that shy away from the pointer. */
export function ParticlesDecor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const still = reducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    const pointer = { x: -999, y: -999 };
    let seed = 42;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const particles = Array.from({ length: 80 }, () => ({ x: rand(), y: rand(), vx: (rand() - 0.5) * 0.0004, vy: (rand() - 0.5) * 0.0004 }));

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const draw = () => {
      context.clearRect(0, 0, width, height);
      const points = particles.map((p) => ({ x: p.x * width, y: p.y * height }));
      context.lineWidth = 0.6;
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const d = Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y);
          if (d < 110) {
            context.strokeStyle = `rgba(92, 225, 230, ${(1 - d / 110) * 0.5})`;
            context.beginPath();
            context.moveTo(points[i].x, points[i].y);
            context.lineTo(points[j].x, points[j].y);
            context.stroke();
          }
        }
      }
      context.fillStyle = "#ffffff";
      for (const point of points) {
        context.beginPath();
        context.arc(point.x, point.y, 1.6, 0, Math.PI * 2);
        context.fill();
      }
    };
    const tick = () => {
      for (const p of particles) {
        const dx = p.x * width - pointer.x;
        const dy = p.y * height - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < 90 && d > 0) {
          p.vx += (dx / d) * 0.00006;
          p.vy += (dy / d) * 0.00006;
        }
        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        if (Math.abs(p.vx) < 0.0001) p.vx += (rand() - 0.5) * 0.00004;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };
    const setRunning = (next: boolean) => {
      if (still || next === running) return;
      running = next;
      cancelAnimationFrame(frame);
      if (running) frame = requestAnimationFrame(tick);
    };
    const root = canvas.parentElement!;
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };
    const leave = () => ((pointer.x = -999), (pointer.y = -999));
    const sizer = new ResizeObserver(resize);
    sizer.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting && document.visibilityState === "visible"));
    observer.observe(canvas);
    const visibility = () => setRunning(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", visibility);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    canvas.dataset.ready = "true";
    return () => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className={css.particles} aria-hidden="true" />;
}

/* ---------- ASCII rendering ---------- */

const ASCII_RAMP = " .:-=+*#%@";
const ASCII_COLS = 72;
const ASCII_ROWS = 22;

/**
 * One ASCII frame: a lit sphere drifting over a wave field, brightness mapped to the ramp.
 * `pointer` (0..1, or null) adds a soft light where the pointer is. Pure, so the server can render frame 0.
 */
export function asciiFrame(time: number, pointer: { x: number; y: number } | null = null): string {
  const lines: string[] = [];
  const cx = 0.5 + Math.cos(time * 0.4) * 0.22;
  const cy = 0.5 + Math.sin(time * 0.5) * 0.12;
  for (let row = 0; row < ASCII_ROWS; row++) {
    let line = "";
    for (let col = 0; col < ASCII_COLS; col++) {
      const x = col / (ASCII_COLS - 1);
      const y = row / (ASCII_ROWS - 1);
      // Characters are about twice as tall as wide: scale x so the sphere stays round.
      const dx = (x - cx) * 2.1;
      const dy = y - cy;
      const r = Math.hypot(dx, dy) / 0.36;
      let light = 0.18 + 0.14 * Math.sin(x * 9 + time * 1.3) * Math.cos(y * 7 - time * 0.9);
      if (r < 1) {
        const z = Math.sqrt(1 - r * r);
        light = Math.max(light, 0.15 + 0.85 * Math.max(0, (-dx * 0.5 - dy * 0.6 + z * 0.7) / 0.36 * 0.32 + z * 0.55));
      }
      if (pointer) light += 0.55 * Math.exp(-(((x - pointer.x) * 2.1) ** 2 + (y - pointer.y) ** 2) * 28);
      line += ASCII_RAMP[Math.max(0, Math.min(ASCII_RAMP.length - 1, Math.floor(light * ASCII_RAMP.length)))];
    }
    lines.push(line);
  }
  return lines.join("\n");
}

/**
 * Live ASCII: a <pre> whose characters are redrawn about 24 times a second and brighten under the pointer.
 * The server renders frame 0, which stays as the static fallback without script and under reduced motion.
 * Paused off-screen and in hidden tabs. Decorative (aria-hidden): the real content is the sample's text.
 */
export function AsciiDecor() {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const pre = ref.current;
    const root = pre?.parentElement;
    if (!pre || !root || reducedMotion()) return;
    let frame = 0;
    let last = 0;
    let time = 0;
    let visible = false;
    let pointer: { x: number; y: number } | null = null;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 41) return;
      time += Math.min((now - last) / 1000, 0.1);
      last = now;
      pre.textContent = asciiFrame(time, pointer);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (visible && document.visibilityState === "visible") {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(pre);
    const move = (event: PointerEvent) => {
      const box = pre.getBoundingClientRect();
      pointer = { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height };
    };
    const leave = () => (pointer = null);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <pre ref={ref} className={css.ascii} aria-hidden="true">
      {asciiFrame(0)}
    </pre>
  );
}

/* ---------- Hand-drawn UI ---------- */

/**
 * Hand-drawn decor: an SVG roughness filter (referenced by the sample's border layers) and an annotation
 * arrow and circle that draw themselves in. Original drawing; the look follows the hand-drawn style that
 * libraries such as Drawably (MIT) produce, without using their code.
 */
export function HandDrawnDecor() {
  return (
    <>
      <svg className={css.defs} aria-hidden="true" focusable="false">
        <filter id="sdx-hand-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <svg className={css.annotation} viewBox="0 0 220 120" aria-hidden="true" focusable="false">
        <path data-draw="1" d="M18 92 C 40 60, 90 40, 150 46" fill="none" stroke="#e03131" strokeWidth="3" strokeLinecap="round" filter="url(#sdx-hand-rough)" />
        <path data-draw="2" d="M138 34 L 152 46 L 136 58" fill="none" stroke="#e03131" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse data-draw="3" cx="186" cy="48" rx="28" ry="20" fill="none" stroke="#3b5bdb" strokeWidth="2.5" filter="url(#sdx-hand-rough)" transform="rotate(-8 186 48)" />
      </svg>
    </>
  );
}
