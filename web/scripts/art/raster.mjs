// Small helpers for the rendered stills: a supersampled pixel loop and the vector maths the scenes share.
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const length = (a) => Math.hypot(a[0], a[1], a[2]);
export const normalize = (a) => scale(a, 1 / (length(a) || 1));
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const reflect = (d, n) => sub(d, scale(n, 2 * dot(d, n)));
export const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const smoothstep = (lo, hi, v) => {
  const t = clamp((v - lo) / (hi - lo));
  return t * t * (3 - 2 * t);
};
export const hex = (color) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255);

/** Colour of a stack of [position, colour] stops, sorted by position. */
export function ramp(stops, t) {
  if (t <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) return mix(stops[i - 1][1], stops[i][1], (t - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
  }
  return stops[stops.length - 1][1];
}

/** Repeatable value noise in two dimensions, 0 to 1. `period` makes it tile. */
export function noise2(x, y, period = 0) {
  const cell = (i, j) => {
    const a = period ? ((i % period) + period) % period : i;
    const b = period ? ((j % period) + period) % period : j;
    const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const i = Math.floor(x);
  const j = Math.floor(y);
  const u = smoothstep(0, 1, x - i);
  const v = smoothstep(0, 1, y - j);
  const top = cell(i, j) + (cell(i + 1, j) - cell(i, j)) * u;
  const bottom = cell(i, j + 1) + (cell(i + 1, j + 1) - cell(i, j + 1)) * u;
  return top + (bottom - top) * v;
}

/** Runs `shade(x, y)` (0..width, 0..height; returns [r, g, b, a] from 0 to 1) with samples² per pixel. */
export function render(width, height, samples, shade) {
  const out = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let alpha = 0;
      for (let s = 0; s < samples * samples; s++) {
        const c = shade(x + ((s % samples) + 0.5) / samples, y + (Math.floor(s / samples) + 0.5) / samples);
        const a = c[3] ?? 1;
        r += clamp(c[0]) * a;
        g += clamp(c[1]) * a;
        b += clamp(c[2]) * a;
        alpha += a;
      }
      const at = (y * width + x) * 4;
      if (alpha) {
        out[at] = Math.round((r / alpha) * 255);
        out[at + 1] = Math.round((g / alpha) * 255);
        out[at + 2] = Math.round((b / alpha) * 255);
      }
      out[at + 3] = Math.round((alpha / samples ** 2) * 255);
    }
  }
  return { data: out, width, height };
}

/** Camera rays for a pinhole camera: `zoom` is the focal length in half-heights. */
export function camera(eye, target, zoom, width, height) {
  const forward = normalize(sub(target, eye));
  const right = normalize(cross([0, 1, 0], forward));
  const up = cross(forward, right);
  return (x, y) => normalize(add(add(scale(right, (2 * x - width) / height), scale(up, (height - 2 * y) / height)), scale(forward, zoom)));
}

/** Marches a distance field. Returns the distance along the ray, or -1 when it leaves the scene. */
export function march(field, eye, ray, far, steps = 90) {
  let t = 0;
  for (let i = 0; i < steps && t < far; i++) {
    const d = field(eye[0] + ray[0] * t, eye[1] + ray[1] * t, eye[2] + ray[2] * t);
    if (d < 0.0015) return t;
    t += d * 0.85;
  }
  return -1;
}

export function fieldNormal(field, [x, y, z], e = 0.002) {
  return normalize([
    field(x + e, y, z) - field(x - e, y, z),
    field(x, y + e, z) - field(x, y - e, z),
    field(x, y, z + e) - field(x, y, z - e),
  ]);
}
