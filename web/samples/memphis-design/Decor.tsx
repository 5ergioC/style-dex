import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** 45-degree stripes inside the 70px square, as line segments: no pattern id to clash when a page shows the sample twice. */
const STRIPES = Array.from({ length: 8 }, (_, i) => {
  const offset = 12 + i * 17;
  const from = Math.min(offset, 70);
  const to = Math.max(0, offset - 70);
  return `M${860 + to} ${60 + from}L${860 + from} ${60 + to}`;
}).join("");

const GRID = [...Array.from({ length: 10 }, (_, i) => `M${616 + i * 16} 300v110`), ...Array.from({ length: 6 }, (_, i) => `M600 ${316 + i * 16}h170`)].join("");

/** Memphis decor: the shop's sign and menu, a loose pile of primitives and a crooked label. Static scenery. */
export function MemphisDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <div className={css.bar} aria-hidden="true">
        <b>MILANO 81</b>
        <span>{t.nav}</span>
      </div>
      <div className={css.pile} aria-hidden="true">
        <svg viewBox="0 0 960 600" stroke="#000" strokeWidth="4" fill="none" focusable="false">
          <circle cx="760" cy="200" r="120" fill="#5cb6eb" />
          <path d="M700 200a60 60 0 0 1 120 0z" fill="#d92e1c" />
          <g transform="rotate(-8 685 355)">
            <path d={GRID} strokeWidth="1.5" />
            <path d="M600 300h170v110h-170z" />
          </g>
          <path className={css.cone} d="M840 330l90 150h-180z" fill="#fed001" />
          <path d="M860 60h70v70h-70z" fill="#fff" />
          <path d={STRIPES} strokeWidth="7" />
          <path d="M860 60h70v70h-70z" />
          <path d="M70 520q22-30 44 0t44 0 44 0 44 0 44 0" stroke="#214287" strokeWidth="10" strokeLinecap="round" />
          <path d="M560 90l20 24 20-24 20 24 20-24 20 24" strokeWidth="7" strokeLinejoin="round" />
          <circle className={css.ball} cx="590" cy="520" r="26" fill="#ff71ce" />
          <path d="M420 470h90v90h-90z" fill="#03c147" transform="rotate(14 465 515)" />
        </svg>
        <span className={css.tag}>{t.tag}</span>
      </div>
    </>
  );
}
