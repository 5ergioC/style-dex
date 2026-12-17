"use client";

import { useRef } from "react";
import { useAsciiField, type Focus } from "./art";
import css from "./decor.module.css";

const PARTS = '[data-part="hero"], [data-part="card"], [data-part="specimen"], [data-part="field"]';
const WIDE: Focus = { x: 0.76, y: 0.34, scale: 0.27, horizon: 0.5 };
const NARROW: Focus = { x: 0.78, y: 0.16, scale: 0.13, horizon: 0.32 };

/**
 * ASCII rendering decor: the whole sample is one live character grid (the torus over terrain shared with
 * the full-screen demo). The hero, card, specimen and field are framed in box-drawing characters inside the
 * grid; their insides stay blank so the real text reads on black. The light follows the pointer.
 * Decorative (aria-hidden): the content is the template's own text.
 */
export function AsciiFieldDecor() {
  const pre = useRef<HTMLPreElement>(null);
  useAsciiField({
    pre,
    boxSelector: PARTS,
    lineFor: (element) => (element.dataset.part === "hero" ? "double" : "single"),
    focus: (cols) => (cols < 70 ? NARROW : WIDE),
    pointerScope: "parent",
  });
  return <pre ref={pre} className={css.field} data-ascii-field="" aria-hidden="true" />;
}
