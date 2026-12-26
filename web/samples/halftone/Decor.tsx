"use client";

import { useRef, type PointerEvent } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page, template } from "./words";

/**
 * Dot Records' sleeve: the photo's singer ("Male Musician" by Matt Moloney, StockSnap, CC0) as a black dot screen on
 * yellow, and a red field whose dots shrink as it rises. Under the pointer the screen is seen through a printer's
 * loupe, the way a press operator checks the dots.
 */
export function SleeveDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const photo = useRef<HTMLDivElement>(null);
  const look = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    photo.current?.style.setProperty("--x", `${((event.clientX - box.left) / box.width) * 100}%`);
    photo.current?.style.setProperty("--y", `${((event.clientY - box.top) / box.height) * 100}%`);
  };
  return (
    <>
      <i className={css.fade} data-shared-words={copy.heroTitle === wordsFor(template, locale).heroTitle ? undefined : ""} aria-hidden="true" />
      <div ref={photo} className={css.photo} onPointerMove={look} aria-hidden="true">
        <i className={css.loupe} />
      </div>
      <div className={css.nav} aria-hidden="true">
        {wordsFor(page, locale).nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </>
  );
}
