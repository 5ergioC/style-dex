import type { CSSProperties } from "react";

const CELL_W = 8;
const CELL_H = 16;
/** Dot of each braille bit as [column, row]. */
const DOTS = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [0, 3], [1, 3]];

/**
 * Turns rows of braille, block and line characters into two SVG paths: `fill` for blocks, `stroke` for dots
 * and lines. Terminal emulators draw these glyphs themselves for the same reason: many monospaced fonts lack
 * them, and a fallback font has another width and leaves seams.
 */
function trace(rows: string[]) {
  let fill = "";
  let dots = "";
  let lines = "";
  let penX = 0;
  let penY = 0;
  rows.forEach((row, r) => {
    [...row].forEach((char, c) => {
      const code = char.codePointAt(0) ?? 0;
      const x = c * CELL_W;
      const y = r * CELL_H;
      if (code >= 0x2800 && code <= 0x28ff) {
        DOTS.forEach(([i, j], bit) => {
          if (!(code & (1 << bit))) return;
          const dotX = x + 2 + i * 4;
          const dotY = y + 2 + j * 4;
          dots += `m${dotX - penX} ${dotY - penY}h0`;
          penX = dotX;
          penY = dotY;
        });
      } else if (code >= 0x2581 && code <= 0x2588) {
        const height = (code - 0x2580) * 2;
        fill += `M${x} ${y + CELL_H - height}h${CELL_W}v${height}h-${CELL_W}z`;
      } else if (char === "░") fill += `M${x + 3} ${y}h2v${CELL_H}h-2z`;
      else if (char === "╌") lines += `M${x + 1} ${y + 8}h5`;
      else if (char === "│") lines += `M${x + 4} ${y}v${CELL_H}`;
    });
  });
  return { fill, dots: dots && `M0 0${dots}`, lines };
}

/** Rows of drawing characters, exactly one `ch` by one `--row` per cell, in the current colour. */
export function Cells({ rows, className, style }: { rows: string[]; className?: string; style?: CSSProperties }) {
  const cols = Math.max(...rows.map((row) => [...row].length));
  const { fill, dots, lines } = trace(rows);
  return (
    <svg
      className={className}
      viewBox={`0 0 ${cols * CELL_W} ${rows.length * CELL_H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ display: "block", width: `${cols}ch`, height: `calc(var(--row) * ${rows.length})`, ...style }}
    >
      {fill && <path d={fill} fill="currentColor" shapeRendering="crispEdges" />}
      {dots && <path d={dots} fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" />}
      {lines && <path d={lines} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" shapeRendering="crispEdges" />}
    </svg>
  );
}

/** Eight steps of a lower block, for bars that grow upwards. */
export const block = (eighths: number) => (eighths <= 0 ? " " : String.fromCodePoint(0x2580 + Math.min(8, eighths)));

/** Column chart of `values` (0 to 1), `height` cells tall. */
export function columns(values: number[], height: number) {
  return Array.from({ length: height }, (_, r) => values.map((v) => block(Math.round(v * height * 8) - (height - 1 - r) * 8)).join(""));
}

const DIGITS: Record<string, string[]> = {
  "0": ["███", "█ █", "█ █", "█ █", "███"],
  "1": [" █ ", "██ ", " █ ", " █ ", "███"],
  "2": ["███", "  █", "███", "█  ", "███"],
  "3": ["███", "  █", "███", "  █", "███"],
  "4": ["█ █", "█ █", "███", "  █", "  █"],
  "5": ["███", "█  ", "███", "  █", "███"],
  "6": ["███", "█  ", "███", "█ █", "███"],
  "7": ["███", "  █", "  █", "  █", "  █"],
  "8": ["███", "█ █", "███", "█ █", "███"],
  "9": ["███", "█ █", "███", "  █", "███"],
  ":": [" ", "█", " ", "█", " "],
};

/** A time in large figures, two cells to each block so they come out nearly square. */
export const bigTime = (time: string) =>
  Array.from({ length: 5 }, (_, r) => [...time].map((char) => [...DIGITS[char][r]].map((cell) => cell + cell).join("")).join(" "));
