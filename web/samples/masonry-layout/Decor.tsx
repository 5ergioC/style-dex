"use client";

import { useEffect, useRef, useState } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { wall } from "./words";
import css from "./decor.module.css";

/** Photo pins (CC0, see ATTRIBUTION.md): picture and proportions, as on the photo. */
const PINS = [
  { id: "canyon", src: "desert-canyons", ratio: "171 / 230" },
  { id: "books", src: "library-books", ratio: "171 / 270" },
  { id: "sneakers", src: "sneakers", ratio: "171 / 250" },
  { id: "ceramics", src: "ceramics", ratio: "171 / 160" },
  { id: "flowers", src: "flowers-sill", ratio: "171 / 180" },
  { id: "cafe", src: "masonry-layout-cafe", ratio: "171 / 150" },
  { id: "dunes", src: "masonry-layout-dunes", ratio: "171 / 140" },
  { id: "cat", src: "cat-pet", ratio: "171 / 200" },
] as const;

/** Order in which pins and template parts drop onto the wall. */
const ORDER = ["canyon", "hero", "books", "sneakers", "ceramics", "card", "flowers", "cafe", "dunes", "cat", "specimen", "field"];
/** Parts that need two columns when there are only two. */
const WIDE = ["hero", "field"];

const plain = (text: string) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

/**
 * Masonry sample: Moodbin, a wall of pins. Every pin and every template part drops into the shortest column, so there
 * are no row lines; the search box filters the photos and the rest closes the gaps. Before the script runs, or
 * without it, CSS columns hold the same wall.
 */
export function MasonryWallDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const header = useRef<HTMLDivElement>(null);
  const place = useRef<() => void>(() => undefined);
  const [query, setQuery] = useState("");
  const t = wordsFor(wall, locale);
  const wanted = plain(query.trim());
  const shown = PINS.filter(({ id }) => !wanted || plain(`${t.pins[id].caption ?? ""} ${t.pins[id].tags}`).includes(wanted)).map((pin) => pin.id as string);

  useEffect(() => {
    const root = header.current?.parentElement?.parentElement;
    if (!root) return;
    const items = ORDER.map((name) => ({ name, element: root.querySelector<HTMLElement>(`[data-pin="${name}"], [data-part="${name}"]`) })).filter(
      (item): item is { name: string; element: HTMLElement } => Boolean(item.element),
    );
    let width = 0;
    const layout = () => {
      const bar = header.current;
      if (!bar) return;
      const style = getComputedStyle(root);
      const gap = parseFloat(style.getPropertyValue("--gap-px")) || 14;
      const left = parseFloat(style.paddingLeft);
      const inner = root.clientWidth - 2 * left;
      const count = inner >= 860 ? 5 : inner >= 660 ? 4 : inner >= 480 ? 3 : 2;
      const column = (inner - gap * (count - 1)) / count;
      const top = bar.offsetTop + bar.offsetHeight;
      const visible = items.filter(({ element }) => !element.hasAttribute("data-gone"));
      // A full-width hero dropped after a photo would leave a hole beside it.
      if (count === 2) visible.sort((a, b) => Number(b.name === "hero") - Number(a.name === "hero"));
      const spanOf = (name: string) => (count === 2 && WIDE.includes(name) ? 2 : 1);
      root.dataset.wall = "on";
      for (const { name, element } of visible) element.style.width = `${column * spanOf(name) + gap * (spanOf(name) - 1)}px`;
      // Read every height after all the widths are set, so the browser lays out once.
      const heights = visible.map(({ element }) => element.offsetHeight);
      const bottoms = new Array<number>(count).fill(top);
      visible.forEach(({ name, element }, i) => {
        const wide = spanOf(name) === 2;
        const y = wide ? Math.max(...bottoms) : Math.min(...bottoms);
        const at = wide ? 0 : bottoms.indexOf(y);
        element.style.transform = `translate(${(left + at * (column + gap)).toFixed(1)}px, ${y.toFixed(1)}px)`;
        const end = y + heights[i] + gap;
        if (wide) bottoms.fill(end);
        else bottoms[at] = end;
      });
      root.style.setProperty("--wall", `${Math.max(...bottoms) - top}px`);
      width = root.clientWidth;
      // Pins glide only from now on, not into their first place.
      requestAnimationFrame(() => {
        root.dataset.wall = "live";
      });
    };
    place.current = layout;
    const sizes = new ResizeObserver(() => {
      if (root.clientWidth !== width) layout();
    });
    sizes.observe(root);
    layout();
    return () => {
      sizes.disconnect();
      delete root.dataset.wall;
      root.style.removeProperty("--wall");
      for (const { element } of items) {
        element.style.width = "";
        element.style.transform = "";
      }
    };
  }, [locale]);

  useEffect(() => place.current(), [wanted]);

  return (
    <div className={css.wall}>
      <div ref={header} className={css.header}>
        <b>Moodbin</b>
        <input type="search" className={css.search} placeholder={t.search} aria-label={t.search} value={query} onChange={(event) => setQuery(event.target.value)} autoComplete="off" />
        <i className={css.face} aria-hidden="true" />
        <p className={css.none} role="status">
          {shown.length ? "" : t.none}
        </p>
      </div>
      {PINS.map(({ id, src, ratio }) => (
        <figure key={id} className={css.pin} data-pin={id} data-gone={shown.includes(id) ? undefined : ""}>
          <i style={{ aspectRatio: ratio, backgroundImage: `url("/sample-img/${src}.webp")` }} />
          {t.pins[id].caption ? <figcaption>{t.pins[id].caption}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}
