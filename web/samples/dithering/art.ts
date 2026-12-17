/**
 * Shared art for dithering, so the boxed live sample (DitherDecor) and the full-screen demo (DitherDemo)
 * draw the same picture with the same code: a moonlit lake with three mountain ridges, computed as a
 * grey-tone field, then reduced to two (or four) brand colours by ordered or error-diffusion dithering.
 * Everything is procedural and deterministic: no photo, no randomness between visits.
 */

export type DitherMethod = "threshold" | "bayer" | "floyd" | "atkinson";
export const DITHER_METHODS: DitherMethod[] = ["threshold", "bayer", "floyd", "atkinson"];

/** Two-tone palette (the style's dark and light swatches) and a four-tone one with two in-between steps. */
export const PALETTES = {
  two: ["#0a2540", "#00b4ff"],
  four: ["#0a2540", "#0a5f8f", "#00b4ff", "#e6f7ff"],
} as const;
export type PaletteName = keyof typeof PALETTES;

export type DitherOptions = {
  method: DitherMethod;
  palette: PaletteName;
  /** Where mid grey splits, 0..1 (0.5 is neutral). Higher means darker. */
  threshold: number;
};

/** The standard 8x8 ordered-dither (Bayer) index matrix, values 0..63. */
const BAYER8 = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9,
  41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
];

const clamp01 = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};
/** Deterministic hash of an integer cell to 0..1, for stars and sparkles. */
const hash = (x: number, y: number) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};

/** A ridge line as a y value (0 top, 1 bottom) for each x in 0..1; smooth hills from a fixed seed. */
const ridgeY = (u: number, seed: number, base: number, amplitude: number) =>
  base - amplitude * (0.55 * Math.sin(u * 7.6 + seed) + 0.3 * Math.sin(u * 16.5 + seed * 2.3) + 0.15 * Math.sin(u * 39 + seed * 4.1));

/** Back to front: seed, base line, height, body tone. */
const RIDGES = [
  { seed: 1.2, base: 0.5, amplitude: 0.1, tone: 0.16 },
  { seed: 2.7, base: 0.59, amplitude: 0.08, tone: 0.08 },
  { seed: 5.9, base: 0.665, amplitude: 0.04, tone: 0.02 },
];
const HORIZON = 0.7;

/**
 * Grey tone (0 dark .. 1 light) of the scene at every cell of a cols x rows grid. Wide frames put the moon
 * high on the right; tall (phone) frames lower it so the headline above stays on dark sky.
 */
export function sceneTones(cols: number, rows: number): Float32Array {
  const aspect = cols / rows;
  const moonX = aspect >= 1 ? 0.76 : 0.7;
  const moonY = aspect >= 1 ? 0.27 : 0.46;
  const moonR = aspect >= 1 ? 0.1 : 0.065;
  const tones = new Float32Array(cols * rows);

  // Ridge lines and slopes per column, so the per-cell work stays small.
  const lines = RIDGES.map((ridge) => {
    const y = new Float32Array(cols);
    const lit = new Float32Array(cols);
    for (let x = 0; x < cols; x++) {
      const u = (x + 0.5) / cols;
      y[x] = ridgeY(u, ridge.seed, ridge.base, ridge.amplitude);
      const slope = (ridgeY(u + 0.002, ridge.seed, ridge.base, ridge.amplitude) - y[x]) / 0.002;
      // A slope that rises toward the moon faces it and catches the light; the side flips smoothly under the moon.
      const toward = Math.max(-1, Math.min(1, (moonX - u) * aspect * 6));
      lit[x] = clamp01(-slope * toward * 0.9);
    }
    return { ...ridge, y, lit };
  });

  /** Sky, moon, stars and ridges at (u, v); the lake reuses it for its reflection. */
  const above = (u: number, v: number, x: number, y: number): number => {
    const column = Math.min(cols - 1, Math.max(0, Math.round(u * cols - 0.5)));
    for (let i = lines.length - 1; i >= 0; i--) {
      const ridge = lines[i];
      const top = ridge.y[column];
      if (v >= top) {
        const depth = v - top;
        // Lit slopes, a bright rim on the crest facing the moon, and mist pooling in each valley.
        const rim = depth < 1.6 / rows && i < 2 ? 0.45 * ridge.lit[column] : 0;
        const mist = (i === 2 ? 0 : 0.2) * smoothstep(0.03, 0.16, depth);
        const shade = ridge.lit[column] * (1 - smoothstep(0, 0.1, depth));
        return ridge.tone + (i === 2 ? 0.05 : 0.22) * shade + rim + mist;
      }
    }
    const dx = (u - moonX) * aspect;
    const dy = v - moonY;
    const distance = Math.hypot(dx, dy);
    if (distance < moonR) {
      // Lit sphere with three darker seas, so the disc has form instead of a flat circle.
      const nz = Math.sqrt(1 - (distance / moonR) ** 2);
      let tone = 0.55 + 0.45 * nz;
      for (const [cx, cy, r] of [[-0.3, -0.25, 0.28], [0.25, 0.2, 0.22], [-0.1, 0.4, 0.15]]) {
        if (Math.hypot(dx / moonR - cx, dy / moonR - cy) < r) tone -= 0.2;
      }
      return tone;
    }
    const sky = 0.015 + 0.42 * (v / HORIZON) ** 3;
    const glow = 0.55 * Math.exp(-(distance - moonR) / 0.12);
    // Sparse stars, thinner at the top left where headlines sit.
    const density = u < 0.5 && v < 0.5 ? 0.0025 : 0.006;
    const star = v < HORIZON - 0.12 && hash(x, y) < density ? 0.9 : 0;
    return Math.max(sky + glow, star);
  };

  for (let y = 0; y < rows; y++) {
    const v = (y + 0.5) / rows;
    for (let x = 0; x < cols; x++) {
      const u = (x + 0.5) / cols;
      let tone: number;
      if (v < HORIZON) tone = above(u, v, x, y);
      else {
        const below = (v - HORIZON) / (1 - HORIZON);
        // Mirror the scene in the water, with a horizontal ripple that grows toward the viewer.
        const ripple = 0.006 * below * Math.sin(y * 1.7 + Math.sin(x * 0.07) * 2);
        const mirrored = above(u + ripple, 2 * HORIZON - v, x, 2 * Math.round(HORIZON * rows) - y);
        // The moon's glitter path: a column that widens toward the viewer, broken into ripples.
        const spread = 0.025 + below * 0.16;
        const path = Math.exp(-(((u - moonX) * aspect) ** 2) / (spread * spread));
        const glitter = path * (0.45 + 0.45 * Math.sin(v * 260 + Math.sin(u * 50) * 3)) * (1 - below * 0.5);
        tone = (0.45 * mirrored + glitter) * (1 - 0.7 * below) + 0.01;
      }
      tones[y * cols + x] = clamp01(tone);
    }
  }
  return tones;
}

/** A plain left-to-right grey ramp, the textbook test for dithering. */
export function rampTones(cols: number, rows: number): Float32Array {
  const tones = new Float32Array(cols * rows);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) tones[y * cols + x] = x / Math.max(1, cols - 1);
  return tones;
}

/** Reduces a tone field to palette indices with the chosen method. */
export function dither(tones: Float32Array, cols: number, rows: number, options: DitherOptions): Uint8Array {
  const steps = PALETTES[options.palette].length - 1;
  const bias = 0.5 - options.threshold;
  const out = new Uint8Array(cols * rows);
  const quantize = (value: number) => Math.min(steps, Math.max(0, Math.round(value * steps)));

  if (options.method === "threshold" || options.method === "bayer") {
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        const value = clamp01(tones[i] + bias);
        if (options.method === "threshold") out[i] = quantize(value);
        else out[i] = Math.min(steps, Math.floor(value * steps + (BAYER8[(y % 8) * 8 + (x % 8)] + 0.5) / 64));
      }
    }
    return out;
  }

  // Error diffusion: each cell's rounding error is pushed onto neighbours not yet visited.
  const buffer = new Float32Array(tones.length);
  for (let i = 0; i < tones.length; i++) buffer[i] = clamp01(tones[i] + bias);
  const kernel =
    options.method === "floyd"
      ? [[1, 0, 7 / 16], [-1, 1, 3 / 16], [0, 1, 5 / 16], [1, 1, 1 / 16]]
      : [[1, 0, 1 / 8], [2, 0, 1 / 8], [-1, 1, 1 / 8], [0, 1, 1 / 8], [1, 1, 1 / 8], [0, 2, 1 / 8]];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const level = quantize(buffer[i]);
      out[i] = level;
      const error = buffer[i] - level / steps;
      for (const [kx, ky, weight] of kernel) {
        const nx = x + kx;
        const ny = y + ky;
        if (nx >= 0 && nx < cols && ny < rows) buffer[ny * cols + nx] += error * weight;
      }
    }
  }
  return out;
}

const rgb = (hex: string) => [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));

/** Draws palette indices onto a canvas at one canvas pixel per cell (scale it up in CSS, pixelated). */
export function paint(canvas: HTMLCanvasElement, indices: Uint8Array, cols: number, rows: number, palette: PaletteName) {
  const context = canvas.getContext("2d");
  if (!context) return;
  canvas.width = cols;
  canvas.height = rows;
  const colours = PALETTES[palette].map(rgb);
  const image = context.createImageData(cols, rows);
  for (let i = 0; i < indices.length; i++) {
    const [r, g, b] = colours[indices[i]];
    image.data[i * 4] = r;
    image.data[i * 4 + 1] = g;
    image.data[i * 4 + 2] = b;
    image.data[i * 4 + 3] = 255;
  }
  context.putImageData(image, 0, 0);
}

let cachedScene: { key: string; tones: Float32Array } | null = null;

/**
 * Renders the scene to fill a width x height CSS box with crisp square pixels of `pixel` CSS px.
 * The tone field is cached per grid size, so switching method or palette only re-runs the dither.
 */
export function renderScene(canvas: HTMLCanvasElement, width: number, height: number, pixel: number, options: DitherOptions) {
  const cols = Math.max(1, Math.ceil(width / pixel));
  const rows = Math.max(1, Math.ceil(height / pixel));
  const key = `${cols}x${rows}`;
  if (cachedScene?.key !== key) cachedScene = { key, tones: sceneTones(cols, rows) };
  paint(canvas, dither(cachedScene.tones, cols, rows, options), cols, rows, options.palette);
  canvas.style.width = `${cols * pixel}px`;
  canvas.style.height = `${rows * pixel}px`;
}

/** Renders a grey ramp to a canvas sized to width x height CSS px. */
export function renderRamp(canvas: HTMLCanvasElement, width: number, height: number, pixel: number, options: DitherOptions) {
  const cols = Math.max(1, Math.ceil(width / pixel));
  const rows = Math.max(1, Math.ceil(height / pixel));
  paint(canvas, dither(rampTones(cols, rows), cols, rows, options), cols, rows, options.palette);
  canvas.style.width = `${cols * pixel}px`;
  canvas.style.height = `${rows * pixel}px`;
}

/** A small dithered ramp as a data URL, for CSS backgrounds (card bands). Shown with image-rendering: pixelated. */
export function rampDataUrl(method: DitherMethod, cols = 96, rows = 4): string {
  const canvas = document.createElement("canvas");
  const options: DitherOptions = { method, palette: "two", threshold: 0.5 };
  paint(canvas, dither(rampTones(cols, rows), cols, rows, options), cols, rows, "two");
  return canvas.toDataURL("image/png");
}
