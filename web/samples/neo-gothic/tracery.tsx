import css from "./decor.module.css";

const n = (value: number) => Number(value.toFixed(1));

/** An equilateral pointed arch: each side is struck from the opposite springing point. */
type Arch = { cx: number; half: number; spring: number };

/** Point on the arch, `grow` outside the opening. `t` runs from the left springing (0) over the apex (1) to the right (2). */
function onArch({ cx, half, spring }: Arch, grow: number, t: number) {
  const radius = half * 2 + grow;
  const apex = Math.acos(half / radius);
  const angle = (t <= 1 ? t : 2 - t) * apex;
  const side = t <= 1 ? -1 : 1;
  return { x: n(cx + side * (radius * Math.cos(angle) - half)), y: n(spring - radius * Math.sin(angle)), turn: n(side * (90 - (angle * 180) / Math.PI)) };
}

function archPath(arch: Arch, grow: number, bottom: number) {
  const radius = n(arch.half * 2 + grow);
  const [left, top, right] = [0, 1, 2].map((t) => onArch(arch, grow, t));
  return `M${left.x} ${bottom}V${left.y}A${radius} ${radius} 0 0 1 ${top.x} ${top.y}A${radius} ${radius} 0 0 1 ${right.x} ${right.y}V${bottom}`;
}

/** The same arch with its edge cut into foils that meet in cusps. */
function cuspedPath(arch: Arch, inset: number, foils: number, bottom: number) {
  const points = Array.from({ length: foils * 2 + 1 }, (_, i) => onArch(arch, -inset, i / foils));
  const arcs = points.slice(1).map((point, i) => {
    const from = points[i];
    const r = n(Math.hypot(point.x - from.x, point.y - from.y) * 0.56);
    // The two foils beside the apex join in a point, not in a cusp.
    return `A${r} ${r} 0 0 1 ${point.x} ${point.y}`;
  });
  return `M${points[0].x} ${bottom}V${points[0].y}${arcs.join("")}V${bottom}Z`;
}

const LEAF = "M0 2C-3 -1 -9 -1 -10 -6C-7 -5 -6 -8 -8 -11C-4 -12 -2 -9 -2 -7C-1 -11 2 -14 7 -13C4 -11 5 -8 7 -7C4 -7 4 -3 5 2Z";

function Crockets({ arch, grow, at, size }: { arch: Arch; grow: number; at: number[]; size: number }) {
  return at.map((t) => {
    const { x, y, turn } = onArch(arch, grow, t);
    return <path key={t} d={LEAF} transform={`translate(${x} ${y})rotate(${n(turn)})scale(${t > 1 ? -size : size} ${size})`} />;
  });
}

/** A slender shaft with moulded base and capital. */
function Shaft({ x, top, bottom, w }: { x: number; top: number; bottom: number; w: number }) {
  const ring = (y: number, extra: number, h: number) => <rect x={n(x - w / 2 - extra)} y={n(y)} width={n(w + extra * 2)} height={h} />;
  return (
    <g>
      <rect x={n(x - w / 2)} y={top} width={w} height={bottom - top} />
      <path d={`M${n(x - w / 6)} ${top}V${bottom}`} />
      {ring(top - 2, w * 0.55, 3)}
      {ring(top + 3, w * 0.25, 5)}
      {ring(top + w * 1.6, w * 0.3, 2.5)}
      {ring(bottom - w * 1.5, w * 0.3, 3)}
      {ring(bottom - w * 0.9, w * 0.6, n(w * 0.45))}
      {ring(bottom - w * 0.45, w * 0.95, n(w * 0.5))}
    </g>
  );
}

/** Three round foils pierced in the wall: the rims first, then the opening over their crossings. */
const trefoil = (x: number, y: number, r: number) =>
  ["rim", "hole"].map((part) => (
    <g key={part} stroke={part === "rim" ? undefined : "none"}>
      {[-90, 30, 150].map((a) => {
        const at = (a * Math.PI) / 180;
        return <circle key={a} cx={n(x + Math.cos(at) * r * 0.62)} cy={n(y + Math.sin(at) * r * 0.62)} r={n(r * 0.62)} />;
      })}
    </g>
  ));

const NICHE: Arch = { cx: 250, half: 186, spring: 372 };

/** The great niche: red diaper, cusped head, crocketed hood and clustered shafts. */
export function Niche() {
  return (
    <svg className={css.niche} viewBox="0 0 500 640" aria-hidden="true">
      <defs>
        <pattern id="sd-gothic-diaper" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="26" height="26" fill="#8f231d" />
          <path d="M0 0H26V26" fill="none" stroke="#6c1613" strokeWidth="2.4" />
          <path d="M13 6.5C15 9 17 11 19.500 13C17 15 15 17 13 19.500C11 17 9 15 6.500 13C9 11 11 9 13 6.500Z" fill="#a8302a" />
          <circle cx="13" cy="13" r="1.7" fill="#6c1613" />
        </pattern>
      </defs>
      <path d={archPath(NICHE, 40, 640)} fill="#191613" />
      <path d={cuspedPath(NICHE, 26, 5, 640)} fill="url(#sd-gothic-diaper)" stroke="#e8dfc8" strokeWidth="2.200" />
      <g fill="none" stroke="#e8dfc8">
        <path d={cuspedPath(NICHE, 17, 5, 640)} strokeWidth="0.8" opacity="0.7" />
        <path d={archPath(NICHE, 0, 640)} strokeWidth="1.2" />
        <path d={archPath(NICHE, 7, 372)} strokeWidth="4.5" />
        <path d={archPath(NICHE, 16, 372)} strokeWidth="0.8" />
        <path d={archPath(NICHE, 22, 372)} strokeWidth="0.8" />
        <path d={archPath(NICHE, 30, 372)} strokeWidth="2.4" />
      </g>
      <g fill="#b8924a">
        {Array.from({ length: 10 }, (_, i) => {
          const { x, y } = onArch(NICHE, -9, (i + 0.5) / 5);
          return <circle key={i} cx={x} cy={y} r="4" />;
        })}
      </g>
      <g fill="#e8dfc8" stroke="#0f0e0d" strokeWidth="0.6">
        <Crockets arch={NICHE} grow={30} at={[0.1, 0.27, 0.44, 0.61, 0.78, 0.92, 1.08, 1.22, 1.39, 1.56, 1.73, 1.9]} size={1.55} />
      </g>
      <g fill="#191613" stroke="#e8dfc8" strokeWidth="1.1">
        <Shaft x={24} top={372} bottom={640} w={17} />
        <Shaft x={50} top={372} bottom={640} w={13} />
        <Shaft x={450} top={372} bottom={640} w={13} />
        <Shaft x={476} top={372} bottom={640} w={17} />
      </g>
    </svg>
  );
}

const BAY: Arch = { cx: 72, half: 55, spring: 158 };

/** One bay of the arcade. `dark` bays are plain, the others are filled with red. */
export function Bay({ red }: { red: boolean }) {
  return (
    <svg className={css.bay} viewBox="0 0 144 246" aria-hidden="true">
      <rect y="34" width="144" height="212" fill="#1b1815" />
      <g fill="#0f0e0d" stroke="#b8924a" strokeWidth="1">
        <g>{trefoil(17, 57, 9.5)}</g>
        <g>{trefoil(127, 57, 9.5)}</g>
        <g>{trefoil(8, 89, 4.5)}</g>
        <g>{trefoil(136, 89, 4.5)}</g>
      </g>
      <path d="M0 34H144M0 39H144" stroke="#e8dfc8" strokeWidth="1.1" />
      <path d={archPath(BAY, 9, 158)} fill="#1b1815" stroke="none" />
      <path d={cuspedPath(BAY, 9, 3, 238)} fill={red ? "#7d1f1a" : "#0b0a09"} stroke="#e8dfc8" strokeWidth="1.3" />
      <g fill="none" stroke="#e8dfc8">
        <path d={archPath(BAY, 0, 158)} strokeWidth="0.8" />
        <path d={archPath(BAY, 4, 158)} strokeWidth="2.4" />
        <path d={archPath(BAY, 9, 158)} strokeWidth="0.8" />
      </g>
      <g fill="#e8dfc8">
        <Crockets arch={BAY} grow={9} at={[0.3, 0.55, 0.8, 1.2, 1.45, 1.7]} size={0.62} />
        <path d="M72 50C70 44 71 38 72 30C73 38 74 44 72 50ZM72 34C66 36 61 33 60 27C65 27 69 29 71 32C67 26 68 19 72 13C76 19 77 26 73 32C75 29 79 27 84 27C83 33 78 36 72 34Z" stroke="#0f0e0d" strokeWidth="0.5" />
      </g>
      <g fill="#1b1815" stroke="#e8dfc8" strokeWidth="0.8">
        <Shaft x={0} top={158} bottom={238} w={9} />
        <Shaft x={11.5} top={158} bottom={238} w={5} />
        <Shaft x={132.5} top={158} bottom={238} w={5} />
        <Shaft x={144} top={158} bottom={238} w={9} />
      </g>
      <path d="M0 238H144M0 242H144" stroke="#e8dfc8" strokeWidth="1.1" />
    </svg>
  );
}
