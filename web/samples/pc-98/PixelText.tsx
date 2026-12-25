import type { CSSProperties } from "react";
import GLYPHS from "./glyphs.json";

const glyphs: Record<string, string[]> = GLYPHS;
const ACUTE = "\u0301";
const TILDE = "\u0303";
/** Letter cells: 5 wide plus a gap, 7 tall under one row for accents. Each cell is 2x2 art pixels, drawn 3 wide for bold strokes. */
const ADVANCE = 6;
const ROWS = 8;
/** Rows (from the top of the letter) where the two colours mix as a checker. */
const MIXED_ROWS = [3, 4];

type Props = { text: string; className?: string; top?: string; bottom?: string; shadow?: string };

/**
 * Capital letters drawn as square pixels for StyleDex (no font file). The upper rows take one colour, the
 * lower rows another, and the rows between them mix both as a checker, as PC-98 titles do. Decorative: the
 * caller keeps the readable text elsewhere. Size it with --cell (whole px) from CSS.
 */
export function PixelText({ text, className, top = "#b4f5ee", bottom = "#3fe0d0", shadow }: Props) {
  // NFD splits accented capitals into the letter and its mark, which is drawn in the row above.
  const letters = [...text.toUpperCase().normalize("NFD")];
  const upper: string[] = [];
  const lower: string[] = [];
  const all: string[] = [];
  let column = -ADVANCE;
  const cell = (list: string[], x: number, y: number) => list.push(`M${x * 2} ${y * 2}h3v2h-3z`);

  for (const letter of letters) {
    if (letter === ACUTE || letter === TILDE) {
      const xs = letter === ACUTE ? [3] : [1, 2, 3];
      for (const x of xs) {
        cell(upper, column + x, 0);
        cell(all, column + x, 0);
      }
      continue;
    }
    const rows = glyphs[letter];
    if (!rows) throw new Error(`PixelText has no glyph for "${letter}"`);
    column += ADVANCE;
    rows.forEach((row, y) => {
      [...row].forEach((bit, x) => {
        if (bit !== "1") return;
        cell(all, column + x, y + 1);
        cell(y > MIXED_ROWS[1] ? lower : upper, column + x, y + 1);
        if (MIXED_ROWS.includes(y)) {
          const left = (column + x) * 2;
          const above = (y + 1) * 2;
          lower.push(`M${left} ${above}h1v1h-1zM${left + 2} ${above}h1v1h-1zM${left + 1} ${above + 1}h1v1h-1z`);
        }
      });
    });
  }

  const columns = column + ADVANCE;
  const style = { "--columns": columns, "--rows": ROWS + 1 } as CSSProperties;
  return (
    <svg className={className} style={style} viewBox={`0 0 ${columns * 2} ${(ROWS + 1) * 2}`} preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden="true">
      {shadow ? <path d={all.join("")} fill={shadow} transform="translate(1 1)" /> : null}
      <path d={upper.join("")} fill={top} />
      <path d={lower.join("")} fill={bottom} />
    </svg>
  );
}
