/**
 * Op art drawing for the full-screen demo (OpArtDemo); the boxed sample (OpArtDecor) draws its own swell and only
 * borrows the easing. Three optical fields with one palette and set of sizes: a checkerboard that bulges under a lens, ripple
 * stripes, and two sets of concentric rings that make moiré. Canvas 2D, hard edges, black and white plus
 * one red-orange accent (data tokens --op-ink, --op-paper, --op-accent, --op-check, --op-ring, --op-stripe).
 * Every field is about half ink and half paper, so swapping fields never flashes the screen bright or dark.
 */

export const OP_INK = "#000000";
export const OP_PAPER = "#ffffff";
export const OP_ACCENT = "#f04e23";

export type Point = { x: number; y: number };
/** A bulge centred on (x, y): points within about `radius` are pushed outward by up to `strength`. */
export type Lens = Point & { radius: number; strength: number };

/** Sizes a canvas to its CSS box at the device pixel ratio (capped at 2) and returns a context in CSS pixels. */
export function fitCanvas(canvas: HTMLCanvasElement): { ctx: CanvasRenderingContext2D; w: number; h: number } | null {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (!w || !h) return null;
  const pixelWidth = Math.round(w * ratio);
  const pixelHeight = Math.round(h * ratio);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, w, h };
}

/** Cell size of the checkerboard: the 40px token, scaled a little with the surface. */
export const checkSize = (w: number) => Math.round(Math.min(64, Math.max(32, w / 18)));
/** Stripe widths stay at 10px or more, so the pattern never fights the pixel grid. */
export const stripeSize = (w: number) => Math.round(Math.min(16, Math.max(10, w / 110)));

/** Moves a point outward from the lens centre; monotonic for strength below 2, so cells never fold over. */
function swell(x: number, y: number, lens: Lens): Point {
  const dx = x - lens.x;
  const dy = y - lens.y;
  const k = 1 + lens.strength * Math.exp(-(dx * dx + dy * dy) / (lens.radius * lens.radius));
  return { x: lens.x + dx * k, y: lens.y + dy * k };
}

/**
 * Bulging checkerboard (Vasarely's swelling grids): a regular grid whose vertices are pushed out from the lens,
 * so cells grow near it and the flat board reads as a sphere. Cells at the core turn accent.
 */
export function drawChecker(ctx: CanvasRenderingContext2D, w: number, h: number, lens: Lens) {
  const cell = checkSize(w);
  const steps = 5; // edge subdivisions, so the cell edges curve
  const cols = Math.ceil(w / cell) + 4;
  const rows = Math.ceil(h / cell) + 4;
  // Centre the grid on the surface so it looks the same at any size.
  const x0 = w / 2 - (cols / 2) * cell;
  const y0 = h / 2 - (rows / 2) * cell;
  const stride = cols * steps + 1;
  const xs = new Float32Array(stride * (rows * steps + 1));
  const ys = new Float32Array(xs.length);
  for (let j = 0; j <= rows * steps; j++) {
    for (let i = 0; i < stride; i++) {
      const p = swell(x0 + (i * cell) / steps, y0 + (j * cell) / steps, lens);
      xs[j * stride + i] = p.x;
      ys[j * stride + i] = p.y;
    }
  }
  const trace = (path: Path2D, ci: number, cj: number) => {
    const i0 = ci * steps;
    const j0 = cj * steps;
    const at = (i: number, j: number) => j * stride + i;
    path.moveTo(xs[at(i0, j0)], ys[at(i0, j0)]);
    for (let k = 1; k <= steps; k++) path.lineTo(xs[at(i0 + k, j0)], ys[at(i0 + k, j0)]);
    for (let k = 1; k <= steps; k++) path.lineTo(xs[at(i0 + steps, j0 + k)], ys[at(i0 + steps, j0 + k)]);
    for (let k = steps - 1; k >= 0; k--) path.lineTo(xs[at(i0 + k, j0 + steps)], ys[at(i0 + k, j0 + steps)]);
    for (let k = steps - 1; k > 0; k--) path.lineTo(xs[at(i0, j0 + k)], ys[at(i0, j0 + k)]);
    path.closePath();
  };
  const ink = new Path2D();
  const accent = new Path2D();
  const core = lens.radius * 0.32;
  for (let cj = 0; cj < rows; cj++) {
    for (let ci = 0; ci < cols; ci++) {
      if ((ci + cj) % 2) continue;
      const cx = x0 + (ci + 0.5) * cell;
      const cy = y0 + (cj + 0.5) * cell;
      trace(Math.hypot(cx - lens.x, cy - lens.y) < core ? accent : ink, ci, cj);
    }
  }
  ctx.fillStyle = OP_PAPER;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = OP_INK;
  ctx.fill(ink);
  ctx.fillStyle = OP_ACCENT;
  ctx.fill(accent);
}

/**
 * Ripple stripes (Riley's wave paintings): even vertical bands, each edge shifted sideways by a sine of its
 * height. `phase` moves the wave (the demo ties it to scroll); the lens bends the bands near the pointer.
 */
export function drawStripes(ctx: CanvasRenderingContext2D, w: number, h: number, lens: Lens, phase: number) {
  const stripe = stripeSize(w);
  const wavelength = Math.max(h, 320) / 2.5;
  const step = 8;
  const edges: Point[][] = [];
  for (let base = -stripe * 6; base <= w + stripe * 6; base += stripe) {
    // The wave is strongest mid-screen and calm at the sides.
    const amplitude = stripe * (0.8 + 2.2 * Math.sin((Math.PI * Math.min(Math.max(base, 0), w)) / w));
    const edge: Point[] = [];
    for (let y = -step; y <= h + step; y += step) {
      const x = base + amplitude * Math.sin((2 * Math.PI * y) / wavelength + phase + base / (w * 0.7));
      edge.push(swell(x, y, lens));
    }
    edges.push(edge);
  }
  const ink = new Path2D();
  for (let e = 0; e + 1 < edges.length; e += 2) {
    const left = edges[e];
    const right = edges[e + 1];
    ink.moveTo(left[0].x, left[0].y);
    for (const p of left) ink.lineTo(p.x, p.y);
    for (let k = right.length - 1; k >= 0; k--) ink.lineTo(right[k].x, right[k].y);
    ink.closePath();
  }
  ctx.fillStyle = OP_PAPER;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = OP_INK;
  ctx.fill(ink);
}

/**
 * Moiré: two sets of concentric rings, the second drawn with `difference` so overlaps cancel. Where the
 * rings fall in and out of step, new curved bands appear that neither set contains; moving one centre
 * moves the bands. The fixed centre carries the accent disc.
 */
/**
 * Moire, kept gentle on purpose: wide rings (26-44px) and the moving set at reduced strength, so the
 * interference reads without the full-contrast shimmer that fine black-and-white rings cause (high-contrast
 * fine stripes are a known trigger for visual discomfort).
 */
export function drawRings(ctx: CanvasRenderingContext2D, w: number, h: number, fixed: Point, moving: Point) {
  const ring = Math.round(Math.min(44, Math.max(30, w / 36)));
  const rings = (centre: Point) => {
    const reach = Math.hypot(Math.max(centre.x, w - centre.x), Math.max(centre.y, h - centre.y));
    const path = new Path2D();
    for (let r = ring; r <= reach + ring * 2; r += ring) {
      path.moveTo(centre.x + r, centre.y);
      path.arc(centre.x, centre.y, r, 0, Math.PI * 2);
    }
    return path;
  };
  ctx.fillStyle = OP_PAPER;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = OP_INK;
  ctx.fill(rings(fixed), "evenodd");
  ctx.save();
  ctx.globalCompositeOperation = "difference";
  ctx.globalAlpha = 0.32;
  ctx.fillStyle = OP_PAPER;
  ctx.fill(rings(moving), "evenodd");
  ctx.restore();
  ctx.fillStyle = OP_ACCENT;
  ctx.beginPath();
  ctx.arc(fixed.x, fixed.y, ring * 1.5, 0, Math.PI * 2);
  ctx.fill();
}

/** Eases a value toward a target; frame-rate independent enough for a pointer-following lens. */
export const approach = (value: number, target: number, rate = 0.12) => value + (target - value) * rate;
