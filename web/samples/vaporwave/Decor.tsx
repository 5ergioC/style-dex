import type { CSSProperties } from "react";
import css from "./decor.module.css";

/** Older copies of the window, furthest first: the trail a frozen system leaves when a window is dragged. */
const TRAIL = [4, 3, 2, 1];

/**
 * Vaporwave sample: a chequered plaza floor, and a picture window dragged across a frozen desktop, leaving its
 * trail, with a marble bust cut out and standing in front of it (The Met 248897, public domain, recoloured).
 * The file name is the museum's object number and the katakana spells "vaporwave". All of it is decoration.
 */
export function VaporwaveDecor() {
  return (
    <div className={css.scene} aria-hidden="true">
      <div className={css.floor} />
      <span className={css.kana} lang="ja">
        ヴェイパーウェイヴ
      </span>
      <div className={css.stage}>
        {TRAIL.map((step) => (
          <Window key={step} step={step} />
        ))}
        <Window step={0} />
        <img className={css.bust} src="/sample-img/bust-woman-cutout.webp" alt="" width={460} height={900} decoding="async" />
      </div>
    </div>
  );
}

function Window({ step }: { step: number }) {
  return (
    <div className={css.window} style={{ "--step": step } as CSSProperties}>
      <div className={css.bar}>
        <span>２４８８９７．ｂｍｐ</span>
        <i>×</i>
      </div>
      <div className={css.view} />
    </div>
  );
}
