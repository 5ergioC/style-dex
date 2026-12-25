// Metalheart: a machined turbine-like form in one steel blue. A distance field lit by a made-up studio
// (soft boxes above and at the sides), with grooves, bolts and blades cut into it. Transparent background.
import { add, camera, clamp, dot, fieldNormal, hex, march, mix, ramp, reflect, render, scale } from "./raster.mjs";

const box = (x, y, z, w, h, d) => {
  const a = Math.abs(x) - w;
  const b = Math.abs(y) - h;
  const c = Math.abs(z) - d;
  return Math.hypot(Math.max(a, 0), Math.max(b, 0), Math.max(c, 0)) + Math.min(Math.max(a, b, c), 0);
};
/** Flat ring around the z axis: radii from `inner` to `outer`, half thickness `depth`. */
const ring = (r, z, inner, outer, depth) => {
  const a = Math.abs(r - (inner + outer) / 2) - (outer - inner) / 2;
  const b = Math.abs(z) - depth;
  return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0);
};
/** Folds the plane into `count` equal sectors and returns the point in the first one. */
const sector = (x, y, count, offset = 0) => {
  const step = (Math.PI * 2) / count;
  const r = Math.hypot(x, y);
  const angle = Math.atan2(y, x) + offset;
  const local = angle - Math.round(angle / step) * step;
  return [r * Math.cos(local), r * Math.sin(local)];
};

function form(x, y, z) {
  const r = Math.hypot(x, y);
  // Outer ring with six notches and a groove round its face.
  let d = ring(r, z, 1.62, 2.12, 0.24);
  const [nx, ny] = sector(x, y, 6);
  d = Math.max(d, -box(nx - 2.12, ny, z, 0.2, 0.26, 1));
  d = Math.max(d, -ring(r, z - 0.25, 1.84, 1.88, 0.05));
  // Twelve swept blades.
  const [bx, by] = sector(x, y, 12, r * 0.55);
  d = Math.min(d, box(bx - 1.2, by + z * 0.35, z, 0.5, 0.035, 0.2) * 0.75);
  // Hub: stacked discs and a dome.
  d = Math.min(d, ring(r, z, 0, 0.72, 0.36), ring(r, z + 0.42, 0, 0.5, 0.14), Math.hypot(x, y, z + 0.42) - 0.36);
  d = Math.max(d, -ring(r, z + 0.4, 0.58, 0.63, 0.12));
  // Six bolts on the hub, and long arms that leave the ring as if it were part of something bigger.
  const [cx, cy] = sector(x, y, 6, 0.52);
  d = Math.min(d, box(Math.hypot(cx - 1.98, cy), z + 0.26, 0, 0.055, 0.05, 1));
  const arm = box(x - 3.1, y * 1 - 0.2, z - 0.1, 1.3, 0.22, 0.12);
  const slot = box(x - 3.2, y - 0.2, z + 0.05, 0.9, 0.07, 0.12);
  const brace = box((x + 2.6) * 0.8 + (y + 1.7) * 0.6, (y + 1.7) * 0.8 - (x + 2.6) * 0.6, z - 0.1, 1.1, 0.16, 0.1);
  return Math.min(d, Math.max(arm, -slot), brace);
}

const STUDIO = [
  [-1, hex("#0a101c")],
  [-0.25, hex("#1a2436")],
  [0.02, hex("#3b4860")],
  [0.06, hex("#dfe8f5")],
  [0.3, hex("#93a1b8")],
  [0.55, hex("#2b3850")],
  [0.72, hex("#f4f8ff")],
  [1, hex("#8594ad")],
];

export function metalForm({ width = 880, height = 760 } = {}) {
  const eye = [-2.9, 1.7, -6.4];
  const ray = camera(eye, [0.35, -0.05, 0], 2.05, width, height);
  return render(width, height, 2, (px, py) => {
    const d = ray(px, py);
    const t = march(form, eye, d, 14, 110);
    if (t < 0) return [0, 0, 0, 0];
    const at = add(eye, scale(d, t));
    const n = fieldNormal(form, at);
    const mirror = reflect(d, n);
    // Fine lathe marks: the reflection wobbles a little with the radius.
    const brushed = Math.sin(Math.hypot(at[0], at[1]) * 95) * 0.018;
    const seen = ramp(STUDIO, clamp(mirror[1] * 0.75 + mirror[0] * 0.35 + brushed, -1, 1));
    let open = 1;
    for (const step of [0.08, 0.2, 0.4]) open -= Math.max(0, step - form(at[0] + n[0] * step, at[1] + n[1] * step, at[2] + n[2] * step)) * 0.9;
    const edge = (1 - Math.abs(dot(d, n))) ** 3;
    return [...mix(scale(seen, 0.25 + 0.75 * clamp(open)), hex("#c9d3e0"), edge * 0.45), 1];
  });
}
