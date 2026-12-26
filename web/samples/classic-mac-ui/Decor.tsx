"use client";

import { useState } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

const TOOLS = ["A", "▭", "○", "✎", "◢", "∴", "⌒", "▦"];
const RECTANGLE = 1;
const PATTERN = 7;

/**
 * Classic Mac OS decor: the menu bar, the desktop icons and the paint window with a dithered Augustus (The Met 247993,
 * public domain, see ATTRIBUTION.md). The tools answer to the pointer, and the pattern tool swaps black for white.
 * Scenery drawn for Stylonym, hidden from assistive technology.
 */
export function ClassicMacDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const [tool, setTool] = useState(RECTANGLE);
  return (
    <>
      <div className={css.menubar} aria-hidden="true">
        {t.menu.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div className={css.icons} aria-hidden="true">
        <span data-kind="disk">{t.disk}</span>
        <span>{t.pictures}</span>
        <span data-kind="trash">{copy.macTrash}</span>
      </div>
      <div className={css.paint} aria-hidden="true">
        <div className={css.titlebar}>
          <span>{t.window}</span>
        </div>
        <div className={css.tools}>
          {TOOLS.map((glyph, i) => (
            <b key={glyph} data-on={i === tool ? "" : undefined} onPointerDown={() => setTool(i)}>
              {glyph}
            </b>
          ))}
        </div>
        <div className={css.canvas} data-negative={tool === PATTERN ? "" : undefined}>
          <img src="/sample-img/classic-mac-ui-augustus.webp" alt="" width={234} height={312} decoding="async" draggable={false} />
        </div>
      </div>
    </>
  );
}
