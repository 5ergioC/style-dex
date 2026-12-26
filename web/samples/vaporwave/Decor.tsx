"use client";

import type { CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { usePauseOffscreen } from "../usePauseOffscreen";
import { wordsFor } from "../words";
import { page, template } from "./words";
import css from "./decor.module.css";

/** Copies of the window, furthest first: the trail a frozen system leaves when a window is dragged. */
const TRAIL = [5, 4, 3, 2, 1, 0];

/**
 * Vaporwave decor: a chequered plaza floor, a picture window dragged across a frozen desktop and leaving its trail,
 * a marble bust cut out in front of it (The Met 248897, public domain, recoloured) and the taskbar. The file name is
 * the museum's object number and the katakana spells "vaporwave". Scenery, hidden from assistive technology.
 */
export function VaporwaveDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const scene = usePauseOffscreen<HTMLDivElement>();
  const ownTitle = copy.heroTitle === wordsFor(template, locale).heroTitle;
  return (
    <>
      <div className={css.floor} data-shared={ownTitle ? undefined : ""} aria-hidden="true">
        <i />
      </div>
      <div ref={scene} className={css.scene} aria-hidden="true">
        <span className={css.kana} lang="ja">
          ヴェイパーウェイヴ
        </span>
        {TRAIL.map((step) => (
          <div key={step} className={css.window} style={{ "--step": step } as CSSProperties}>
            <div className={css.caption}>
              <span>２４８８９７．ｂｍｐ</span>
              <i>×</i>
            </div>
            <div className={css.view} />
          </div>
        ))}
        <img className={css.bust} src="/sample-img/bust-woman-cutout.webp" alt="" width={461} height={900} decoding="async" />
      </div>
      <div className={css.taskbar} aria-hidden="true">
        <span>{wordsFor(page, locale).start}</span>
        <time>3:14 AM</time>
      </div>
    </>
  );
}
