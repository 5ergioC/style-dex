"use client";

import { useEffect, useRef, useState } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CursorLayer, useCustomCursor } from "./cursor";
import { studio } from "./words";
import css from "./decor.module.css";

/** Which cursor state each template part gets: the demo's zones, mapped onto the shared sample. */
const ZONES: { part: string; mode: string; label?: string }[] = [
  { part: "hero", mode: "trail" },
  { part: "button", mode: "magnet" },
  { part: "card", mode: "label", label: "↗" },
  { part: "specimen", mode: "invert" },
  { part: "field", mode: "default" },
];
/** Shown before anyone points at the list, as in the emblem. */
const FIRST = 1;

/**
 * Custom cursor sample: the index of a studio. The project's picture hangs from the cursor, which has grown
 * into a "view" label, and a second picture arrives late. The rest of the page shows the other states of the
 * same cursor (cursor.tsx, shared with the full-screen demo). The rows are buttons, so touch and keyboard
 * change the picture too; without a mouse or under reduced motion it stays where the emblem has it.
 */
export function CustomCursorDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const layer = useRef<HTMLDivElement>(null);
  const off = useReducedMotion();
  const [active, setActive] = useState(FIRST);
  const t = wordsFor(studio, locale);
  const next = (active + 1) % t.projects.length;

  // Mark the template parts as cursor zones (the template's markup is shared, so this is done here).
  useEffect(() => {
    const root = layer.current?.parentElement;
    if (!root) return;
    const marked: HTMLElement[] = [];
    for (const { part, mode, label } of ZONES) {
      root.querySelectorAll<HTMLElement>(`[data-part="${part}"]`).forEach((node) => {
        node.dataset.cursor = mode;
        if (label) node.dataset.cursorLabel = label;
        marked.push(node);
      });
    }
    return () =>
      marked.forEach((node) => {
        delete node.dataset.cursor;
        delete node.dataset.cursorLabel;
        delete node.dataset.cursorActive;
      });
  }, []);

  useCustomCursor(layer, !off);

  return (
    <>
      <div className={css.bar}>
        <span>Studio Halden</span>
        <span>
          {t.index} <span className={css.gap}>{t.info}</span>
        </span>
      </div>
      <div className={css.index} data-cursor="label" data-cursor-label={t.view}>
        <ul aria-label={t.list}>
          {t.projects.map((project, i) => (
            <li key={project.name}>
              <button type="button" aria-pressed={i === active} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
                <strong>{project.name}</strong>
                <span>{project.note}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className={css.late} aria-hidden="true">
          {t.projects.map((project, i) => (
            <img key={project.name} src={project.image} alt="" loading="lazy" data-on={i === next ? "" : undefined} />
          ))}
        </div>
        <div className={css.preview} aria-hidden="true">
          {t.projects.map((project, i) => (
            <img key={project.name} src={project.image} alt="" loading="lazy" data-on={i === active ? "" : undefined} />
          ))}
        </div>
        <span className={css.view} aria-hidden="true">
          {t.view}
        </span>
      </div>
      <p className={css.hint}>{off ? copy.reduced : copy.cursorHint}</p>
      <CursorLayer ref={layer} className={css.cursor} />
    </>
  );
}
