import type { CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import css from "./decor.module.css";

/** One scrap per letter: typeface, ground, ink, tilt and cut. Reused in order if a word is longer. */
const SCRAPS: { font: string; ground: string; ink: string; tilt: number; cut: string }[] = [
  { font: "400 1em/1 Impact, 'Arial Black', sans-serif", ground: "#111111", ink: "#fbf9f2", tilt: -5, cut: "polygon(4% 0, 100% 5%, 95% 100%, 0 94%)" },
  { font: "700 1.05em/1 'Times New Roman', Times, serif", ground: "#fbf9f2", ink: "#111111", tilt: 4, cut: "polygon(0 6%, 92% 0, 100% 92%, 7% 100%)" },
  { font: "900 0.86em/1 'Arial Black', Arial, sans-serif", ground: "#a3231d", ink: "#ffffff", tilt: -2, cut: "polygon(6% 3%, 97% 0, 100% 97%, 0 100%)" },
  { font: "italic 700 1em/1 Georgia, serif", ground: "#111111", ink: "#fbf9f2", tilt: 6, cut: "polygon(0 0, 100% 8%, 94% 96%, 5% 100%)" },
  { font: "700 1.1em/1 'Courier New', monospace", ground: "#fbf9f2", ink: "#a3231d", tilt: -4, cut: "polygon(3% 5%, 100% 0, 97% 100%, 0 95%)" },
];

/**
 * Punk zine decor: a ransom-note word, a typewriter strip and a taped, photocopied photo ("Male Musician" by
 * Matt Moloney, StockSnap, CC0, pushed through scripts/art/photocopy.mjs). Decorative: the template keeps the
 * readable headline.
 */
export function PunkZineDecor({ copy }: { copy: SampleCopy }) {
  return (
    <>
      <div className={css.masthead} aria-hidden="true">
        <span className={css.word}>
          {[...copy.zineWord].map((letter, i) => {
            const scrap = SCRAPS[i % SCRAPS.length];
            const style: CSSProperties = { font: scrap.font, background: scrap.ground, color: scrap.ink, rotate: `${scrap.tilt}deg`, clipPath: scrap.cut };
            return (
              <span key={i} style={style}>
                {letter}
              </span>
            );
          })}
        </span>
        <span className={css.strip}>{copy.zineStrip}</span>
      </div>
      <div className={css.picture} aria-hidden="true">
        <i className={css.photo} />
        <i className={css.tape} />
        <i className={css.tape} data-end="" />
        <svg className={css.scrawl} viewBox="0 0 200 200" fill="none" stroke="#a3231d" strokeWidth="11" strokeLinecap="round">
          <path d="M34 42C82 88 118 124 170 168M166 34C124 80 82 122 30 172" />
        </svg>
      </div>
    </>
  );
}
