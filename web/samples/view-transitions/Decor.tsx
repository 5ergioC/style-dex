"use client";

import { useId, useMemo, useRef, useState } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { createMorpher, MorphStyle, nameScope } from "./morph";
import { shop } from "./words";
import css from "./decor.module.css";

const PIECES = [
  { id: "stoneware", price: "€180" },
  { id: "flambe", price: "€240" },
  { id: "rooster", price: "€210" },
] as const;
type PieceId = (typeof PIECES)[number]["id"];

/**
 * View transitions sample: a small pottery shop. A vase opened from the shelf is the same picture flying to its new
 * place and size inside document.startViewTransition; its neighbours wait, faded, on either side, and "All vases"
 * sends everything back to the shelf. The template's title and lead belong to the middle vase; the other two bring
 * their own. Names are set only during the morph and are unique per sample, so two samples on one page and the
 * site's own page transitions never clash. Without the API, or under reduced motion, the view changes at once.
 */
export function ViewTransitionsDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const marker = useRef<HTMLDivElement>(null);
  const scope = nameScope("sdx-vts", useId());
  const morph = useMemo(createMorpher, []);
  const [open, setOpen] = useState<PieceId | null>("flambe");
  const [naming, setNaming] = useState(false);
  const t = wordsFor(shop, locale);
  const nameOf = (id: string) => `${scope}-${id}`;
  const openIndex = PIECES.findIndex((piece) => piece.id === open);
  const piece = PIECES[openIndex];

  const show = (next: PieceId | null) => {
    const root = marker.current?.parentElement;
    const from = open;
    void morph({
      name: () => setNaming(true),
      update: () => {
        setOpen(next);
        if (!root) return;
        root.dataset.view = next ?? "shelf";
        root.style.setProperty("--price", `"${PIECES.find((entry) => entry.id === next)?.price ?? ""}"`);
      },
      unname: () => setNaming(false),
    });
    // "All vases" disappears with the detail: hand the focus to the vase that was open.
    if (!next && from) requestAnimationFrame(() => root?.querySelector<HTMLElement>(`[data-piece="${from}"]`)?.focus({ preventScroll: true }));
  };

  return (
    <div ref={marker} className={css.shop}>
      <MorphStyle boxes={PIECES.map((entry) => nameOf(entry.id))} texts={[]} duration={400} />
      <div className={css.nav} aria-hidden="true">
        <b>KILN</b>
        <span>{t.nav}</span>
      </div>
      {open ? (
        <button type="button" className={css.back} onClick={() => show(null)}>
          <span aria-hidden="true">← </span>
          {t.back}
        </button>
      ) : (
        <p className={css.back}>{t.all}</p>
      )}
      <div className={css.stage} data-open={open ? "" : undefined}>
        {PIECES.map((entry, i) => {
          const slot = !open ? `shelf-${i}` : i === openIndex ? "main" : (i - openIndex + 3) % 3 === 1 ? "next" : "previous";
          const { name } = t.pieces[entry.id];
          return (
            <button
              key={entry.id}
              type="button"
              className={css.piece}
              data-slot={slot}
              data-piece={entry.id}
              aria-label={slot === "main" ? t.back : `${t.open} ${name}, ${entry.price}`}
              onClick={() => show(slot === "main" ? null : entry.id)}
            >
              <span className={css.frame} style={{ viewTransitionName: naming ? nameOf(entry.id) : undefined }}>
                <span className={css.photo} data-photo={entry.id} />
              </span>
              <span className={css.caption}>
                <span>{name}</span>
                <span>{entry.price}</span>
              </span>
            </button>
          );
        })}
      </div>
      {piece && piece.id !== "flambe" ? (
        <>
          <p className={css.name}>{t.pieces[piece.id].name}</p>
          <p className={css.lead}>{t.pieces[piece.id].lead}</p>
        </>
      ) : null}
    </div>
  );
}
