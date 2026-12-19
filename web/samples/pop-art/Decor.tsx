import type { CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import css from "./decor.module.css";


/** A 20-point starburst around (50, 50), as polygon points. */
const burst = (outer: number, inner: number) =>
  Array.from({ length: 40 }, (_, i) => {
    const angle = (Math.PI * i) / 20 - Math.PI / 2;
    const radius = i % 2 ? inner : outer;
    return `${(50 + radius * Math.cos(angle)).toFixed(1)},${(50 + radius * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");

const OUTER = burst(49, 33);
const INNER = burst(40, 28);

/** One photo repeated in four colourways (CC0 "Woman Smile" is not in sample-img, so the CC0 "Model Pose" is used). */
const TILES = ["#fff07a", "#ff8cc6", "#8fd3ff", "#ff9a8a"];

/**
 * Pop art sample: a second comic panel top right holding one halftone portrait repeated in four colourways,
 * and a starburst with the sound word overlapping its corner. Static; the burst's word comes from copy.json.
 */
export function PopArtPanelDecor({ copy }: { copy: SampleCopy }) {
  const word = copy.popArtPow;
  return (
    <div className={css.layer} aria-hidden="true">
      <span className={css.panel}>
        {TILES.map((tint) => (
          <span key={tint} className={css.tile} style={{ "--tint": tint } as CSSProperties}>
            <span className={css.photo} />
          </span>
        ))}
      </span>
      <svg className={css.burst} viewBox="0 0 100 100" focusable="false">
        <polygon points={OUTER} fill="#e4002b" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
        <polygon points={INNER} fill="#ffe600" stroke="#111" strokeWidth="2" strokeLinejoin="round" transform="rotate(9 50 50)" />
        {word ? (
          <text x="50" y="58" textAnchor="middle" textLength="56" lengthAdjust="spacingAndGlyphs" className={css.word}>
            {word}
          </text>
        ) : null}
      </svg>
    </div>
  );
}
