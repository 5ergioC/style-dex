import css from "./decor.module.css";

const INK = "#1f1a3d";

/** Chords of a circle at 45 degrees, `gap` apart: diagonal stripes that stay inside it without a clipPath (so no ids to clash when a page shows the sample twice). */
function diagonalStripes(cx: number, cy: number, r: number, gap: number) {
  const stripes: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const unit = Math.SQRT1_2;
  for (let offset = -r + gap / 2; offset < r; offset += gap) {
    const half = Math.sqrt(r * r - offset * offset);
    // Normal (unit, unit), direction (unit, -unit).
    const mx = cx + offset * unit;
    const my = cy + offset * unit;
    stripes.push({ x1: mx - half * unit, y1: my + half * unit, x2: mx + half * unit, y2: my - half * unit });
  }
  return stripes;
}

const STRIPES = diagonalStripes(205, 162, 26, 8);

/** Terrazzo chips inside the blob, as [points, fill]. */
const CHIPS: [string, string][] = [
  ["70,130 80,124 82,136", "#ff71ce"],
  ["100,115 110,118 104,127", "#86ccca"],
  ["120,135 131,140 122,147", "#6a7bb4"],
  ["78,160 88,156 90,168 80,170", "#ffce5c"],
  ["105,170 115,165 117,177", "#ff71ce"],
  ["95,145 99,140 103,148", INK],
  ["125,165 132,160 133,170", INK],
  ["64,150 70,146 72,154", "#86ccca"],
  ["110,150 116,148 113,156", "#ffce5c"],
  ["88,183 95,179 97,187", "#6a7bb4"],
];

/**
 * Memphis sample: a collaged cluster of overlapping primitives (half-moon, triangle, terrazzo blob, striped
 * circle, squiggle, zigzag) top right behind the hero panel, and a second small cluster peeking out from behind
 * the card at the bottom left. Static.
 */
export function MemphisDecor() {
  return (
    <>
      <svg className={`${css.shapes} ${css.cluster}`} viewBox="0 0 260 220" aria-hidden="true" focusable="false">
        <path d="M178 104 a 27 27 0 0 1 54 0 Z" fill="#86ccca" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <polygon points="150,8 250,150 92,128" fill="#ffce5c" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path
          d="M50 120 C 55 85, 120 80, 140 110 C 160 140, 140 195, 95 195 C 55 195, 45 155, 50 120 Z"
          fill="#ffffff"
          stroke={INK}
          strokeWidth="3"
        />
        {CHIPS.map(([points, fill]) => (
          <polygon key={points} points={points} fill={fill} />
        ))}
        <circle cx="205" cy="162" r="26" fill="#fffaf2" />
        {STRIPES.map(({ x1, y1, x2, y2 }) => (
          <line key={`${x1}-${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ff71ce" strokeWidth="4" />
        ))}
        <circle cx="205" cy="162" r="26" fill="none" stroke={INK} strokeWidth="3" />
        <path d="M24 62 q 14 -22 28 0 t 28 0 t 28 0 t 28 0 t 28 0" fill="none" stroke="#ff71ce" strokeWidth="7" strokeLinecap="round" />
        <polyline
          points="176,32 188,18 200,32 212,18 224,32 236,18 248,32"
          fill="none"
          stroke={INK}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg className={`${css.shapes} ${css.corner}`} viewBox="0 0 160 120" aria-hidden="true" focusable="false">
        <circle cx="60" cy="70" r="46" fill="#6a7bb4" stroke={INK} strokeWidth="3" />
        <polyline
          points="12,30 28,14 44,30 60,14 76,30 92,14 108,30 124,14 140,30"
          fill="none"
          stroke="#ff71ce"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M96 110 q 10 -16 20 0 t 20 0 t 20 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </svg>
    </>
  );
}
