"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { SampleCopy } from "../Template";
import { createMorpher, MorphStyle, nameScope, TILES, tileGradient } from "./morph";
import css from "./decor.module.css";

/** The three layouts "Swap layout" cycles through: the template grid, a list, and the card as a full-bleed detail. */
const LAYOUTS = ["grid", "list", "detail"] as const;
type Layout = (typeof LAYOUTS)[number];

/** Template parts that fly between layouts. Boxes are cropped while they move; the title is scaled. */
const BOX_PARTS = ["card", "specimen", "field"] as const;
const TEXT_PARTS = ["title"] as const;

/** Chips in the toolbar: the demo's gallery tiles, small. Each swap rotates them by one place. */
const CHIPS = TILES.slice(0, 4);

/**
 * View transitions sample: "Swap layout" morphs the sample from its grid to a list and then to a
 * full-bleed detail of the card (as the demo's gallery does), inside document.startViewTransition. The
 * colour chips reorder on each swap. Names are set only during the morph and are unique per sample, so
 * two samples on one page (compare view) and the site's own page transitions never clash. Without the
 * API, or under reduced motion, the layout changes at once.
 */
export function ViewTransitionsDecor({ copy }: { copy: SampleCopy }) {
  const marker = useRef<HTMLDivElement>(null);
  const scope = nameScope("sdx-vts", useId());
  const morph = useMemo(createMorpher, []);
  const [layout, setLayout] = useState<Layout>("grid");
  const [order, setOrder] = useState(() => CHIPS.map((chip) => chip.id));
  const [naming, setNaming] = useState(false);

  const partName = (part: string) => `${scope}-${part}`;
  const chipName = (id: string) => `${scope}-chip-${id}`;

  // The card's colour block uses the same gradient as the demo's first tile.
  useEffect(() => {
    marker.current?.parentElement?.style.setProperty("--vt-tile", tileGradient(TILES[0]));
  }, []);

  /** Names (or un-names) the template parts, which this decor does not render itself. */
  const nameParts = (on: boolean) => {
    const root = marker.current?.parentElement;
    if (!root) return;
    for (const part of [...BOX_PARTS, ...TEXT_PARTS]) {
      const element = root.querySelector<HTMLElement>(`[data-part="${part}"]`);
      if (element) element.style.viewTransitionName = on ? partName(part) : "";
    }
  };

  const swap = () => {
    const root = marker.current?.parentElement;
    const next = LAYOUTS[(LAYOUTS.indexOf(layout) + 1) % LAYOUTS.length];
    void morph({
      name: () => {
        nameParts(true);
        setNaming(true);
      },
      update: () => {
        if (root) root.dataset.layout = next === "grid" ? "" : next;
        setLayout(next);
        setOrder((current) => [...current.slice(1), current[0]]);
      },
      unname: () => {
        nameParts(false);
        setNaming(false);
      },
    });
  };

  return (
    <div ref={marker} className={css.toolbar}>
      <MorphStyle
        boxes={[...BOX_PARTS.map(partName), ...order.map(chipName)]}
        texts={TEXT_PARTS.map(partName)}
        duration={460}
      />
      <ul className={css.chips} aria-hidden="true">
        {order.map((id) => {
          const tile = TILES.find((entry) => entry.id === id)!;
          return <li key={id} style={{ background: tileGradient(tile), viewTransitionName: naming ? chipName(id) : undefined }} />;
        })}
      </ul>
      <button type="button" className={css.swap} data-layout={layout} onClick={swap}>
        <span className={css.glyph} aria-hidden="true" />
        {copy.swap}
      </button>
    </div>
  );
}
