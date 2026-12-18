"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { flushSync } from "react-dom";
import css from "./interactive.module.css";
import { RIDGE_VIEWBOX, RIDGES } from "./parallax-art";
import type { SampleCopy } from "./Template";
import { useReducedMotion } from "@/lib/useReducedMotion";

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
  const off = useReducedMotion();

  useEffect(() => {
    const follower = dot.current;
    const root = rootOf(dot);
    if (!follower || !root) return;
    if (off || !finePointer()) return;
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
  }, [off]);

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
  const off = useReducedMotion();

  useEffect(() => {
    const root = rootOf(marker);
    if (!root) return;
    if (off || !finePointer()) return;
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
  }, [off]);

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
  const off = useReducedMotion();

  useEffect(() => {
    const root = rootOf(marker);
    if (!root) return;
    if (off) return;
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
  }, [off]);

  return (
    <>
      <Hint text={copy.scrollHint} copy={copy} off={off} />
      <span ref={marker} hidden />
    </>
  );
}

/** Parallax: the demo's five ridges behind the content move at different speeds as the page scrolls past. */
export function ParallaxDecor({ copy }: Props) {
  const layers = useRef<HTMLDivElement>(null);
  const off = useReducedMotion();

  useEffect(() => {
    const group = layers.current;
    const root = group?.parentElement;
    if (!group || !root) return;
    if (off) return;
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
  }, [off]);

  return (
    <>
      <Hint text={copy.parallaxHint} copy={copy} off={off} />
      <div ref={layers} className={css.parallax} aria-hidden="true">
        {RIDGES.map((layer) => (
          <svg key={layer.fill} className={css.plane} style={{ "--speed": layer.speed } as CSSProperties} viewBox={RIDGE_VIEWBOX} preserveAspectRatio="none">
            <path d={layer.d} fill={layer.fill} />
          </svg>
        ))}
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
      // The step crossing the middle of the box is the active one: with a 60% visibility threshold the
      // next step's text was already readable while the chart still showed the previous state.
      { root: container, rootMargin: "-45% 0px -45% 0px", threshold: 0 },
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

/**
 * Particle effects: a 2D canvas of drifting particles that glow and link when close. The pointer gathers the
 * nearest ones and draws lines to them; a click sends a burst outward. Density follows the sample's area.
 */
export function ParticlesDecor() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const still = reducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const LINK = 120;
    const REACH = 170;
    const colors = ["#ffffff", "#ffffff", "#5ce1e6", "#5ce1e6", "#ff5c8a"];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    const pointer = { x: -999, y: -999, inside: false };
    let seed = 42;
    const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    type Particle = { x: number; y: number; vx: number; vy: number; r: number; color: string };
    let particles: Particle[] = [];

    // One soft glow sprite per colour, drawn once and stamped per particle (cheaper than shadowBlur).
    const sprites = new Map<string, HTMLCanvasElement>();
    for (const color of new Set(colors)) {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 32;
      const g = sprite.getContext("2d")!;
      const glow = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      glow.addColorStop(0, color);
      glow.addColorStop(0.18, color);
      glow.addColorStop(0.32, `${color}55`);
      glow.addColorStop(1, `${color}00`);
      g.fillStyle = glow;
      g.fillRect(0, 0, 32, 32);
      sprites.set(color, sprite);
    }

    const populate = () => {
      const count = Math.round(Math.min(220, Math.max(70, (width * height) / 4200)));
      while (particles.length < count) {
        particles.push({ x: rand() * width, y: rand() * height, vx: (rand() - 0.5) * 0.3, vy: (rand() - 0.5) * 0.3, r: 0.8 + rand() * 1.4, color: colors[Math.floor(rand() * colors.length)] });
      }
      particles = particles.slice(0, count);
    };
    const resize = () => {
      const oldW = width || 1;
      const oldH = height || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const p of particles) {
        p.x *= width / oldW;
        p.y *= height / oldH;
      }
      populate();
      draw();
    };
    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          if (dx > LINK || dx < -LINK) continue;
          const d = Math.hypot(dx, a.y - b.y);
          if (d < LINK) {
            context.strokeStyle = `rgba(92, 225, 230, ${(1 - d / LINK) * 0.55})`;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
      }
      if (pointer.inside) {
        context.lineWidth = 1;
        for (const p of particles) {
          const d = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (d < REACH) {
            context.strokeStyle = `rgba(255, 209, 102, ${(1 - d / REACH) * 0.8})`;
            context.beginPath();
            context.moveTo(pointer.x, pointer.y);
            context.lineTo(p.x, p.y);
            context.stroke();
          }
        }
      }
      for (const p of particles) {
        const size = p.r * 9;
        context.drawImage(sprites.get(p.color)!, p.x - size / 2, p.y - size / 2, size, size);
      }
    };
    const tick = () => {
      for (const p of particles) {
        if (pointer.inside) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const d = Math.hypot(dx, dy);
          // Gather toward the pointer, but keep a small clear ring around it.
          if (d < REACH && d > 0) {
            const pull = d > 46 ? 0.012 : -0.05;
            p.vx += (dx / d) * pull;
            p.vy += (dy / d) * pull;
          }
        }
        p.vx *= 0.985;
        p.vy *= 0.985;
        if (Math.hypot(p.vx, p.vy) < 0.12) {
          p.vx += (rand() - 0.5) * 0.04;
          p.vy += (rand() - 0.5) * 0.04;
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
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
    const locate = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };
    const move = (event: PointerEvent) => {
      locate(event);
      pointer.inside = event.pointerType === "mouse";
    };
    const leave = () => {
      pointer.inside = false;
    };
    const burst = (event: PointerEvent) => {
      if (still) return;
      locate(event);
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < 260 && d > 0) {
          const kick = (1 - d / 260) * 7;
          p.vx += (dx / d) * kick;
          p.vy += (dy / d) * kick;
        }
      }
    };
    const sizer = new ResizeObserver(resize);
    sizer.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting && document.visibilityState === "visible"));
    observer.observe(canvas);
    const visibility = () => setRunning(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", visibility);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("pointerdown", burst);
    canvas.dataset.ready = "true";
    return () => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("pointerdown", burst);
    };
  }, []);

  return <canvas ref={ref} className={css.particles} aria-hidden="true" />;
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
