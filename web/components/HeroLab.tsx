"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import css from "./HeroLab.module.css";

/**
 * Hero lab: three prototypes for a home hero that shows every style's emblem at once, built with CSS 3D
 * transforms only (no three.js, no third-party component code). Each tile is a real link to its style.
 * Drag or arrow keys turn the scene; it drifts on its own unless the user prefers reduced motion.
 */

export type LabStyle = { slug: string; name: string };
type Variant = "dome" | "helix" | "tiles";
type Labels = { variants: string; dome: string; helix: string; tiles: string; hint: string };

const VARIANTS: Variant[] = ["dome", "helix", "tiles"];

/** Places tile i of n for a variant: a transform for the tile inside the rotating stage. */
function place(variant: Variant, i: number, n: number): string {
  if (variant === "dome") {
    // Rows of latitude on a sphere seen from outside, fewer tiles near the poles.
    const rows = [10, 15, 17, 15, 10];
    let row = 0;
    let index = i;
    while (row < rows.length - 1 && index >= rows[row]) index -= rows[row++];
    const lat = (row - (rows.length - 1) / 2) * 22;
    const lon = (index / rows[row]) * 360 + row * 9;
    return `rotateY(${lon}deg) rotateX(${-lat}deg) translateZ(var(--radius))`;
  }
  if (variant === "helix") {
    const step = 360 / 11;
    const rise = (i - n / 2) * 0.8;
    return `rotateY(${i * step}deg) translateZ(var(--radius)) translateY(${rise}rem)`;
  }
  // Tiles: columns on a tilted plane; odd columns offset by half a tile, like a wall of prints.
  const columns = 9;
  const col = i % columns;
  const rowIndex = Math.floor(i / columns);
  const x = (col - (columns - 1) / 2) * 11.5;
  const y = (rowIndex - 3.5) * 7.6 + (col % 2 ? 3.8 : 0);
  return `translate3d(${x}rem, ${y}rem, 0)`;
}

export function HeroLab({ locale, styles, labels }: { locale: Locale; styles: LabStyle[]; labels: Labels }) {
  const [variant, setVariant] = useState<Variant>("dome");
  const stage = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const drag = useRef<{ x: number; start: number } | null>(null);

  // One rAF loop writes the angle to a CSS variable; no React re-render per frame.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (!drag.current && !reduce.matches) angle.current += dt * 0.006;
      stage.current?.style.setProperty("--turn", `${angle.current}deg`);
      // The tilted wall slides back and forth instead of turning.
      stage.current?.style.setProperty("--slide", `${Math.sin(angle.current / 40) * 12}rem`);
      // The helix also rises and sinks, so every turn of the spiral passes through the frame.
      stage.current?.style.setProperty("--climb", `${Math.sin(angle.current / 120) * -20}rem`);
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
    <div className={css.lab}>
      <div className={css.switcher} role="radiogroup" aria-label={labels.variants}>
        {VARIANTS.map((name) => (
          <button key={name} type="button" role="radio" aria-checked={variant === name} className={css.option} onClick={() => setVariant(name)}>
            {labels[name]}
          </button>
        ))}
      </div>
      <p className={css.hint}>{labels.hint}</p>
      <div
        className={css.viewport}
        data-variant={variant}
        tabIndex={0}
        aria-label={labels[variant]}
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
    </div>
  );
}
