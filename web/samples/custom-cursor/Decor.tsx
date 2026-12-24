"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CursorLayer, CursorStill, useCustomCursor } from "./cursor";
import css from "./decor.module.css";

/** Which cursor state each template part gets: the demo's zones, mapped onto the shared sample. */
const ZONES: { part: string; mode: string; label?: string }[] = [
  { part: "hero", mode: "trail" },
  { part: "button", mode: "magnet" },
  { part: "card", mode: "label", label: "↗" },
  { part: "specimen", mode: "invert" },
  { part: "field", mode: "default" },
];

/**
 * Custom cursor sample: the same drawn cursor as the full-screen demo (cursor.tsx). Over the hero it
 * leaves a trail of fading dots, it locks onto the buttons (which lean toward it), turns into a label
 * over the card, inverts the type specimen, and gives the email field back its text cursor. While the
 * pointer is away, and on touch screens or under reduced motion, a still picture of the trail and the
 * labelled ring shows instead.
 */
export function CustomCursorDecor({ copy }: { copy: SampleCopy }) {
  const layer = useRef<HTMLDivElement>(null);
  const off = useReducedMotion();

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
      <p className={css.hint}>{off ? copy.reduced : copy.cursorHint}</p>
      <CursorLayer ref={layer} />
      <CursorStill label="↗" dots={7} className={css.still} />
    </>
  );
}
