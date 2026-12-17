"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import css from "./HeroLab.module.css";

/**
 * Hero lab: prototypes for a home hero that shows every style's emblem at once, built with CSS 3D
 * transforms only (no three.js, no third-party component code). Each tile is a real link to its style.
 * Drag or arrow keys move a scene; it drifts on its own unless the user prefers reduced motion.
 * Compare mode shows two scenes side by side, each with its own motion.
 */

export type LabStyle = { slug: string; name: string };

const VARIANTS = ["dome", "inverted", "helix", "reel", "tiles", "passage", "grid"] as const;
type Variant = (typeof VARIANTS)[number];
type Labels = Record<Variant | "variants" | "hint" | "mode" | "single" | "compare" | "left" | "right", string>;

/** Rows of latitude on a sphere, fewer tiles near the poles; returns longitude and latitude in degrees. */
function sphere(i: number): { lon: number; lat: number } {
  const rows = [10, 15, 17, 15, 10];
  let row = 0;
  let index = i;
  while (row < rows.length - 1 && index >= rows[row]) index -= rows[row++];
  return { lat: (row - (rows.length - 1) / 2) * 22, lon: (index / rows[row]) * 360 + row * 9 };
}

/** Places tile i of n for a variant: a transform for the tile inside the moving stage. */
function place(variant: Variant, i: number, n: number): string {
  switch (variant) {
    case "dome": {
      const { lon, lat } = sphere(i);
      return `rotateY(${lon}deg) rotateX(${-lat}deg) translateZ(var(--radius))`;
    }
    case "inverted": {
      // Same sphere, tiles pushed to the far side so their faces look inward; the viewer stands inside.
      const { lon, lat } = sphere(i);
      return `rotateY(${lon}deg) rotateX(${lat}deg) translateZ(calc(var(--radius) * -1))`;
    }
    case "helix": {
      const step = 360 / 11;
      return `rotateY(${i * step}deg) translateZ(var(--radius)) translateY(${(i - n / 2) * 0.8}rem)`;
    }
    case "reel": {
      // Five strips side by side wrapped round a drum that rolls toward the viewer.
      const strips = 5;
      const ring = Math.ceil(n / strips);
      const x = ((i % strips) - (strips - 1) / 2) * 12;
      return `translateX(${x}rem) rotateX(${(Math.floor(i / strips) / ring) * 360}deg) translateZ(var(--drum))`;
    }
    case "passage": {
      // Two rows on each wall of a corridor, tiles facing the middle.
      const lane = i % 4;
      const depth = Math.floor(i / 4) * -15;
      const side = lane < 2 ? -1 : 1;
      const y = lane % 2 ? 4.8 : -4.8;
      return `translate3d(${side * 26}rem, ${y}rem, ${depth}rem) rotateY(${side * -90}deg)`;
    }
    case "grid": {
      // Rows longer than the frame; even rows slide one way, odd rows the other.
      const columns = 12;
      const row = Math.floor(i / columns);
      const x = ((i % columns) - (columns - 1) / 2) * 12;
      const dir = row % 2 ? -1 : 1;
      return `translate3d(calc(${x}rem + var(--slide) * ${dir}), ${(row - 2.5) * 8}rem, 0)`;
    }
    case "tiles": {
      // Columns on a tilted plane; odd columns offset by half a tile, like a wall of prints.
      const columns = 9;
      const col = i % columns;
      const x = (col - (columns - 1) / 2) * 11.5;
      const y = (Math.floor(i / columns) - 3.5) * 7.6 + (col % 2 ? 3.8 : 0);
      return `translate3d(${x}rem, ${y}rem, 0)`;
    }
  }
}

function Scene({ locale, styles, variant, label }: { locale: Locale; styles: LabStyle[]; variant: Variant; label: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const drag = useRef<{ x: number; start: number } | null>(null);

  // One rAF loop writes the angle to CSS variables; no React re-render per frame.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (!drag.current && !reduce.matches) angle.current += dt * 0.006;
      const node = stage.current;
      if (node) {
        node.style.setProperty("--turn", `${angle.current}deg`);
        // Flat layouts slide back and forth instead of turning.
        node.style.setProperty("--slide", `${Math.sin(angle.current / 40) * 12}rem`);
        // The helix rises and sinks, so every turn of the spiral passes through the frame.
        node.style.setProperty("--climb", `${Math.sin(angle.current / 120) * -20}rem`);
        // The passage walks forward and back along the corridor.
        node.style.setProperty("--travel", `${(1 - Math.cos(angle.current / 60)) * 100}rem`);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: event.clientX, start: angle.current };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const moved = event.clientX - drag.current.x;
    if (Math.abs(moved) > 4 && !event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    angle.current = drag.current.start + moved * 0.25;
  };
  const onPointerUp = () => {
    drag.current = null;
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") angle.current -= 12;
    else if (event.key === "ArrowRight") angle.current += 12;
  };

  return (
    <div
      className={css.viewport}
      data-variant={variant}
      tabIndex={0}
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <div className={css.stage} ref={stage}>
        {styles.map((style, i) => (
          <Link
            key={style.slug}
            href={`/${locale}/styles/${style.slug}/`}
            className={css.tile}
            style={{ "--place": place(variant, i, styles.length) } as CSSProperties}
            draggable={false}
          >
            <img src={`/emblems/${style.slug}.webp`} alt="" width={960} height={600} decoding="async" draggable={false} />
            <span className={css.name}>{style.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Picker({ label, value, onChange, labels }: { label: string; value: Variant; onChange: (v: Variant) => void; labels: Labels }) {
  return (
    <div className={css.switcher} role="radiogroup" aria-label={label}>
      {VARIANTS.map((name) => (
        <button key={name} type="button" role="radio" aria-checked={value === name} className={css.option} onClick={() => onChange(name)}>
          {labels[name]}
        </button>
      ))}
    </div>
  );
}

export function HeroLab({ locale, styles, labels }: { locale: Locale; styles: LabStyle[]; labels: Labels }) {
  const [compare, setCompare] = useState(false);
  const [left, setLeft] = useState<Variant>("dome");
  const [right, setRight] = useState<Variant>("tiles");

  return (
    <div className={css.lab}>
      <div className={css.switcher} role="radiogroup" aria-label={labels.mode}>
        {[false, true].map((value) => (
          <button key={String(value)} type="button" role="radio" aria-checked={compare === value} className={css.option} onClick={() => setCompare(value)}>
            {value ? labels.compare : labels.single}
          </button>
        ))}
      </div>
      <p className={css.hint}>{labels.hint}</p>
      {compare ? (
        <div className={css.compare}>
          {[
            { side: labels.left, value: left, set: setLeft },
            { side: labels.right, value: right, set: setRight },
          ].map(({ side, value, set }) => (
            <section key={side} className={css.pane} aria-label={side}>
              <h2 className={css.paneTitle}>
                {side}: {labels[value]}
              </h2>
              <Picker label={`${side}: ${labels.variants}`} value={value} onChange={set} labels={labels} />
              <Scene locale={locale} styles={styles} variant={value} label={labels[value]} />
            </section>
          ))}
        </div>
      ) : (
        <>
          <Picker label={labels.variants} value={left} onChange={setLeft} labels={labels} />
          <Scene locale={locale} styles={styles} variant={left} label={labels[left]} />
        </>
      )}
    </div>
  );
}
