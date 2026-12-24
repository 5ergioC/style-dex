import { random } from "../random";
import css from "./decor.module.css";

/** Scene in a 400 x 260 box: the sun sits upper right, the horizon at y = 172. */
const SUN = { x: 300, y: 72, r: 34 };
const HORIZON = 172;

/** Pure hues only; each zone mixes a colour with its complement so the blend happens in the eye. */
const SKY = ["#8fb0e0", "#2f5da8", "#c8d94a", "#f2c14e", "#7a4fa0", "#b7c9ec"];
const GLOW = ["#f2c14e", "#e8743b", "#8fb0e0", "#c8d94a"];
const SUN_HUES = ["#e8743b", "#d9483b", "#f2c14e", "#f2c14e"];
const WATER = ["#2f5da8", "#2f5da8", "#7a4fa0", "#e8743b", "#c8d94a"];
const REFLECTION = ["#f2c14e", "#e8743b", "#2f5da8", "#d9483b"];

/** A round dab, or (water) a short flat stroke with its tilt in degrees. */
type Dab = { x: number; y: number; r: number; fill: string; tilt?: number };

/** Seeded, so server and client draw the same dabs. */
function paint(): Dab[] {
  const next = random(23);
  const pick = (hues: string[]) => hues[Math.floor(next() * hues.length)];
  const dabs: Dab[] = [];
  const dab = (x: number, y: number, fill: string, flat = false) => {
    const r = 1.6 + next() * 2.2;
    dabs.push(flat ? { x, y, r, fill, tilt: (next() - 0.5) * 16 } : { x, y, r, fill });
  };

  // Ground layer over the whole box: sky above the horizon, water below.
  for (let i = 0; i < 1500; i++) {
    const x = next() * 400;
    const y = next() * 260;
    if (y < HORIZON) {
      const glow = Math.hypot(x - SUN.x, y - SUN.y) < SUN.r * 2.1;
      dab(x, y, pick(glow ? GLOW : SKY));
    } else {
      // A column of sun colours on the water under the sun, broken into flat strokes.
      const inReflection = Math.abs(x - SUN.x) < 26 - (y - HORIZON) * 0.08 && next() < 0.75;
      dab(x, y, pick(inReflection ? REFLECTION : WATER), true);
    }
  }
  // The sun: a dense disc painted on top, ragged at the rim.
  for (let i = 0; i < 300; i++) {
    const angle = next() * Math.PI * 2;
    const reach = Math.sqrt(next()) * SUN.r;
    dab(SUN.x + Math.cos(angle) * reach, SUN.y + Math.sin(angle) * reach, pick(SUN_HUES));
  }
  return dabs;
}

const DABS = paint();

/**
 * Pointillism sample: a sun over water painted in seeded dabs of unmixed colour across the whole sample.
 * The field fades (never to nothing) toward the text side, and the cards are translucent, so the dabs run
 * behind everything. Static.
 */
export function PointillismFieldDecor() {
  return (
    <svg className={css.field} viewBox="0 0 400 260" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
      {DABS.map(({ x, y, r, fill, tilt }, i) => {
        const cx = x.toFixed(1);
        const cy = y.toFixed(1);
        return tilt === undefined ? (
          <circle key={i} cx={cx} cy={cy} r={r.toFixed(1)} fill={fill} />
        ) : (
          <ellipse key={i} cx={cx} cy={cy} rx={(r * 1.7).toFixed(1)} ry={(r * 0.7).toFixed(1)} fill={fill} transform={`rotate(${tilt.toFixed(0)} ${cx} ${cy})`} />
        );
      })}
    </svg>
  );
}
