"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { markMorphSource } from "@/lib/morph";
import css from "./HeroMosaic.module.css";

/**
 * Home hero mosaic: every style's emblem on a tilted wall that slides slowly sideways (CSS 3D only).
 * It follows the gallery's filters: styles that do not match float up off the wall and the matches
 * slide together in the middle.
 * The gallery owns the filter state; the two talk through two window events, so the URL stays the
 * single source of truth for filters.
 */

export type MosaicStyle = { slug: string; name: string; kinds: string[] };

/** Sent by the gallery whenever its results change. `slugs` is null when no filter is active. */
export const RESULTS_EVENT = "styledex:results";
export type ResultsDetail = { slugs: string[] | null; kinds: string[] };
/** Sent by the mosaic's chips: show only this kind in the gallery, or every kind when null. */
export const KIND_EVENT = "styledex:kind";
export type KindDetail = { kind: string | null };

const COLUMNS = 9;

/** Tile i on the wall: columns, with odd columns dropped half a tile like a wall of prints. */
export function mosaicPlace(i: number): string {
  const col = i % COLUMNS;
  const x = (col - (COLUMNS - 1) / 2) * 11.5;
  const y = (Math.floor(i / COLUMNS) - 3.5) * 7.6 + (col % 2 ? 3.8 : 0);
  return `translate3d(${x}rem, ${y}rem, 0)`;
}

/** Match j of k when a filter is on: the matches regroup in a compact block at the middle of the wall. */
function clusterPlace(j: number, k: number): string {
  const columns = Math.min(COLUMNS, Math.ceil(Math.sqrt(k * 1.5)));
  const rows = Math.ceil(k / columns);
  const col = j % columns;
  const x = (col - (columns - 1) / 2) * 11.5;
  const y = (Math.floor(j / columns) - (rows - 1) / 2) * 7.6 + (col % 2 ? 3.8 : 0);
  return `translate3d(${x}rem, ${y}rem, 0)`;
}

type Labels = { mosaicLabel: string; allKinds: string; kindsLabel: string };

export function HeroMosaic({
  locale,
  styles,
  kindLabels,
  labels,
}: {
  locale: string;
  styles: MosaicStyle[];
  kindLabels: Record<string, string>;
  labels: Labels;
}) {
  const [matches, setMatches] = useState<Set<string> | null>(null);
  const [activeKinds, setActiveKinds] = useState<string[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const drag = useRef<{ x: number; start: number } | null>(null);

  const kinds = Object.keys(kindLabels).filter((kind) => styles.some((style) => style.kinds.includes(kind)));

  useEffect(() => {
    const onResults = (event: Event) => {
      const { slugs, kinds: current } = (event as CustomEvent<ResultsDetail>).detail;
      setMatches(slugs ? new Set(slugs) : null);
      setActiveKinds(current);
    };
    window.addEventListener(RESULTS_EVENT, onResults);
    return () => window.removeEventListener(RESULTS_EVENT, onResults);
  }, []);

  // One rAF loop slides the wall back and forth and, as the page scrolls toward the gallery, lays it
  // flatter and pushes it away (--exit, 0 to 1). CSS variables only; no React render per frame.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (!drag.current && !reduce.matches) offset.current += dt * 0.006;
      const box = view.current?.getBoundingClientRect();
      if (box && box.bottom > 0) {
        stage.current?.style.setProperty("--slide", `${Math.sin(offset.current / 40) * 12}rem`);
        const exit = reduce.matches ? 0 : Math.min(Math.max(-box.top / box.height, 0), 1);
        stage.current?.style.setProperty("--exit", exit.toFixed(3));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: event.clientX, start: offset.current };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const moved = event.clientX - drag.current.x;
    if (Math.abs(moved) > 4 && !event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    offset.current = drag.current.start + moved * 0.25;
  };
  const onPointerUp = () => {
    drag.current = null;
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") offset.current -= 12;
    else if (event.key === "ArrowRight") offset.current += 12;
  };

  const pickKind = (kind: string | null) => {
    window.dispatchEvent(new CustomEvent<KindDetail>(KIND_EVENT, { detail: { kind } }));
  };
  const onlyKind = activeKinds.length === 1 ? activeKinds[0] : null;
  // Position of each match among the matches, in catalogue order.
  const order = new Map(styles.filter((style) => matches?.has(style.slug)).map((style, j) => [style.slug, j]));

  return (
    <div className={css.mosaic}>
      <div
        className={css.viewport}
        ref={view}
        tabIndex={0}
        role="region"
        aria-label={labels.mosaicLabel}
        data-filtered={matches ? "" : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <div className={css.stage} ref={stage}>
          {styles.map((style, i) => {
            const lifted = matches ? !matches.has(style.slug) : false;
            const place = matches && !lifted ? clusterPlace(order.get(style.slug) ?? 0, order.size) : mosaicPlace(i);
            return (
              <Link
                key={style.slug}
                href={`/${locale}/styles/${style.slug}/`}
                className={css.tile}
                data-lifted={lifted ? "" : undefined}
                aria-hidden={lifted || undefined}
                // Out of the tab order: the same 67 links follow in the gallery, and tabbing through
                // the wall first would put the search 80+ stops away. Pointer users still click tiles.
                tabIndex={-1}
                style={{ "--place": place, "--i": i } as CSSProperties}
                onClick={(event) => markMorphSource(event.currentTarget.querySelector("img"))}
                draggable={false}
              >
                <img src={`/emblems/thumb/${style.slug}.webp`} alt="" width={384} height={240} decoding="async" draggable={false} />
                <span className={css.name}>{style.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
      <div className={css.chips} role="group" aria-label={labels.kindsLabel}>
        <button type="button" className={css.chip} aria-pressed={!activeKinds.length} onClick={() => pickKind(null)}>
          {labels.allKinds}
        </button>
        {kinds.map((kind) => (
          <button key={kind} type="button" className={css.chip} aria-pressed={onlyKind === kind} onClick={() => pickKind(onlyKind === kind ? null : kind)}>
            {kindLabels[kind]}
          </button>
        ))}
      </div>
    </div>
  );
}
