// Art of the punk zine sample: paste-ups put together at double size, then sent through a simulated copier that
// thickens edges, thins large blacks and breaks tone into toner. Run from web/: node scripts/art/punk-zine.mjs [part…]
// Pictures: "Guitarist on stage with blue and red lights" by William White, "Guitar performance near the amplifier" by
// Tim Wright and "Monochrome amp" by Kai Oberhäuser (Unsplash, CC0, through Wikimedia Commons); a dog with a heavy
// collar, wood engraving by J. Knight after H. Weir, 1864, and the ox heads of Aldini's galvanism plates, 1804
// (Wellcome Collection, public domain). Lettering is set in installed fonts or drawn as strokes and kept as pixels only.
import sharp from "sharp";
import { clamp, smoothstep } from "./raster.mjs";

const SOURCE = "emblems/src/img/punk-zine-src-";
const SAMPLE = "public/sample-img/punk-zine-";
const EMBLEM = "emblems/src/img/punk-zine-";
const PAPER = [251, 249, 242];
const INK = [17, 17, 17];
const RED = [163, 35, 29];

const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const hash = (x, y, s) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
/** Value noise with a lattice of `cell` pixels. */
const field = (x, y, cell, s) => {
  const fx = x / cell;
  const fy = y / cell;
  const i = Math.floor(fx);
  const j = Math.floor(fy);
  const u = smoothstep(0, 1, fx - i);
  const v = smoothstep(0, 1, fy - j);
  const a = hash(i, j, s) + (hash(i + 1, j, s) - hash(i, j, s)) * u;
  const b = hash(i, j + 1, s) + (hash(i + 1, j + 1, s) - hash(i, j + 1, s)) * u;
  return a + (b - a) * v;
};

/** Three box passes: close enough to a gaussian, and quick at any radius. */
function blur(src, w, h, sigma) {
  const r = Math.max(1, Math.round(sigma * 0.95));
  let a = Float32Array.from(src);
  let b = new Float32Array(a.length);
  const pass = (from, to, lines, count, step, jump) => {
    for (let l = 0; l < lines; l++) {
      const o = l * jump;
      let sum = from[o] * (r + 1);
      for (let i = 1; i <= r; i++) sum += from[o + Math.min(i, count - 1) * step];
      for (let i = 0; i < count; i++) {
        to[o + i * step] = sum / (2 * r + 1);
        sum += from[o + Math.min(i + r + 1, count - 1) * step] - from[o + Math.max(i - r, 0) * step];
      }
    }
  };
  for (let n = 0; n < 3; n++) {
    pass(a, b, h, w, 1, w);
    pass(b, a, w, h, w, 1);
  }
  return a;
}

/** Copies a paste-up: 0 is black, 1 is paper. `grain` breaks up tone, `fade` hollows out large blacks. */
function photocopy(src, w, h, { seed = 1, copies = 2, grain = 0.5, fade = 0.35, level = 0.5, holes = 1 } = {}) {
  const wide = blur(src, w, h, 26);
  const near = blur(src, w, h, 3);
  let g = src.map((v, i) => clamp(v + (v - near[i]) * 0.7 + (0.5 - wide[i]) * fade * 0.35));
  for (let c = 0; c < copies; c++) {
    const soft = blur(g, w, h, 1);
    const s = seed * 31 + c * 7;
    g = soft.map((v, i) => {
      const x = i % w;
      const y = (i / w) | 0;
      const n = (field(x, y, 1.7, s) * 0.6 + hash(x, y, s + 1) * 0.4 - 0.5) * grain * (c ? 0.35 : 1);
      const patch = (field(x, y, 90, s + 2) - 0.5) * 0.12;
      // Toner that never took: pinholes that gather in patches of the solid blacks.
      const hole = c ? 0 : Math.max(0, field(x, y, 2.6, s + 3) - 0.8 + (field(x, y, 70, s + 4) - 0.5) * 0.3) * holes * 6;
      const t = level + n + patch - hole;
      return smoothstep(t - 0.09, t + 0.09, v);
    });
  }
  return g;
}

const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`);
const points = (list) => list.map((p) => p.map((v) => v.toFixed(1)).join()).join(" ");

/** First channel of anything sharp can read, 0 to 1. */
async function plane(input, w, h, options = {}) {
  let s = sharp(input).flatten({ background: options.ground ?? "#000" });
  if (w) s = s.resize(w, h, { fit: "fill" });
  const { data, info } = await s.toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  const out = new Float32Array(info.width * info.height);
  for (let i = 0; i < out.length; i++) out[i] = data[i * info.channels + (options.channel ?? 0)] / 255;
  return { data: out, w: info.width, h: info.height };
}

const toPng = (gray, alpha, w, h) => {
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = Math.round(clamp(gray[i]) * 255);
    out[i * 4 + 3] = Math.round(clamp(alpha[i]) * 255);
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
};

/** Cuts a picture out with scissors, or tears it: a torn edge wanders and shows a rim of bare fibre. */
async function cut(picture, w, h, polygon, { torn = 0, rim = 0, seed = 1 } = {}) {
  const ink = await plane(picture, w, h, { ground: "#fff" });
  const hard = await plane(svg(w, h, `<rect width="${w}" height="${h}" fill="#000"/><polygon points="${points(polygon)}" fill="#fff"/>`));
  const soft = torn ? blur(hard.data, w, h, torn) : hard.data;
  const alpha = new Float32Array(w * h);
  const gray = new Float32Array(w * h);
  for (let i = 0; i < alpha.length; i++) {
    const x = i % w;
    const y = (i / w) | 0;
    if (!torn) {
      alpha[i] = soft[i];
      gray[i] = ink.data[i];
      continue;
    }
    const wander = (field(x, y, 46, seed) - 0.5) * 0.5 + (field(x, y, 13, seed + 1) - 0.5) * 0.3 + (field(x, y, 3.5, seed + 2) - 0.5) * 0.24;
    const inner = (field(x, y, 24, seed + 3) - 0.5) * 0.36 + (field(x, y, 4, seed + 4) - 0.5) * 0.3;
    alpha[i] = smoothstep(0.44, 0.54, soft[i] + wander);
    const printed = smoothstep(0.5 + rim, 0.56 + rim, soft[i] + wander * 0.6 + inner);
    gray[i] = 1 - (1 - ink.data[i]) * printed - (1 - printed) * field(x, y, 2.4, seed + 5) * 0.16;
  }
  return { input: await toPng(gray, alpha, w, h), w, h, alpha };
}

/** Lays pieces on a sheet; each one throws the thin shadow that a copier turns into a dirty line. */
async function paste(w, h, pieces, { ground = null, shadow = 0.75 } = {}) {
  const layers = [];
  for (const { piece, x, y, turn = 0, flat = false } of pieces) {
    const turned = await sharp(piece.input).rotate(turn, { background: "#00000000" }).png().toBuffer({ resolveWithObject: true });
    const left = Math.round(x + (piece.w - turned.info.width) / 2);
    const top = Math.round(y + (piece.h - turned.info.height) / 2);
    if (!flat) {
      const width = turned.info.width + 24;
      const height = turned.info.height + 24;
      const shape = await sharp(turned.data).ensureAlpha().raw().toBuffer();
      const dark = new Float32Array(width * height);
      for (let i = 0; i < turned.info.width * turned.info.height; i++) dark[((i / turned.info.width | 0) + 12) * width + (i % turned.info.width) + 12] = (shape[i * 4 + 3] / 255) * shadow;
      layers.push({ input: await toPng(new Float32Array(dark.length), blur(dark, width, height, 2.6), width, height), left: left - 8, top: top - 7, width, height });
    }
    layers.push({ input: turned.data, left, top, width: turned.info.width, height: turned.info.height });
  }
  const fitted = [];
  for (const { input, left, top, width, height } of layers) {
    const x0 = Math.max(0, left);
    const y0 = Math.max(0, top);
    const x1 = Math.min(w, left + width);
    const y1 = Math.min(h, top + height);
    if (x1 <= x0 || y1 <= y0) continue;
    fitted.push({ input: await sharp(input).extract({ left: x0 - left, top: y0 - top, width: x1 - x0, height: y1 - y0 }).png().toBuffer(), left: x0, top: y0 });
  }
  const { data } = await sharp({ create: { width: w, height: h, channels: 4, background: ground ?? "#00000000" } })
    .composite(fitted)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const gray = new Float32Array(w * h);
  const alpha = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    alpha[i] = data[i * 4 + 3] / 255;
    gray[i] = data[i * 4] / 255;
  }
  return { gray, alpha, w, h };
}

/** Prints: black toner over an optional red plate, on paper, in few tones so the file stays small. */
async function print(name, { toner, red, alpha, w, h }, width, { folder = SAMPLE, colours = 24, quality = 80, ink = false } = {}) {
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const a = alpha ? alpha[i] : 1;
    const r = red ? red[i] : 0;
    for (let c = 0; c < 3; c++) {
      const under = PAPER[c] + (RED[c] - PAPER[c]) * r;
      out[i * 4 + c] = Math.round(INK[c] + (under - INK[c]) * toner[i]);
    }
    out[i * 4 + 3] = Math.round(a * 255);
  }
  const file = `${folder}${name}.webp`;
  const sized = await sharp(out, { raw: { width: w, height: h, channels: 4 } }).resize(width).raw().toBuffer({ resolveWithObject: true });
  // Clean margins (leftover alpha would show as a box round the piece) and few steps in between.
  const steps = (v) => (v < 40 ? 0 : v > 215 ? 255 : Math.round(v / 51) * 51);
  for (let i = 0; i < sized.data.length; i += 4) {
    const [r, g] = [sized.data[i], sized.data[i + 1]];
    // Two inks and no others: whatever is not red goes back on the line from ink to paper.
    if (ink) sized.data.set(INK, i);
    else if (r - g < 30) for (let c = 0; c < 3; c++) sized.data[i + c] = Math.round(INK[c] + (PAPER[c] - INK[c]) * clamp((r - INK[0]) / (PAPER[0] - INK[0])));
    sized.data[i + 3] = steps(sized.data[i + 3]);
  }
  const image = sharp(sized.data, { raw: sized.info });
  const small = await (ink ? image.png() : image.png({ palette: true, colours, dither: 0 })).toBuffer();
  const { size } = await sharp(small).webp(quality ? { quality, alphaQuality: 70, effort: 6 } : { lossless: true, effort: 6 }).toFile(file);
  console.log(file, `${Math.round(size / 1024)} KB`);
}

/** Shadows only where the sheet has no paper: turns soft alpha into toner on nothing. */
function burn({ gray, alpha, w, h }, options) {
  const flat = gray.map((v, i) => 1 - (1 - v) * alpha[i]);
  const toner = photocopy(flat, w, h, options);
  const solid = alpha.map((a, i) => Math.max(smoothstep(0.93, 0.99, a), 1 - toner[i]));
  return { toner, alpha: solid, w, h };
}

// ---------- marker lettering: capitals as strokes on a 0-10 grid ----------
const O = [[5, 0], [1.4, 1.4], [0.4, 5], [1.6, 8.8], [5, 10], [8.6, 8.6], [9.6, 5], [8.4, 1.3], [4.4, 0.2]];
const STROKES = {
  A: [[[0.4, 10], [4.8, 0], [9.6, 10]], [[2, 6.6], [8.2, 6.3]]],
  B: [[[1, 0], [1, 10]], [[0.6, 0.2], [6.8, 0.4], [7.6, 2.8], [5, 4.6], [1.2, 4.9]], [[1.2, 4.9], [7, 5.2], [9, 7.6], [6.6, 9.8], [0.6, 9.9]]],
  C: [[[9, 1.6], [6, 0], [2, 1.6], [0.5, 5], [2, 8.8], [6, 10], [9.2, 8.6]]],
  D: [[[1, 0], [1, 10]], [[0.4, 0.2], [6, 0.8], [9.2, 4.6], [6.4, 9.2], [0.4, 9.9]]],
  E: [[[8.6, 0.2], [1, 0.2], [1, 10], [9, 9.7]], [[1, 4.9], [7.2, 4.6]]],
  F: [[[9, 0.1], [1, 0.3], [1, 10]], [[1, 4.9], [7.2, 4.6]]],
  G: [[[9, 1.8], [6, 0], [2, 1.4], [0.5, 5], [2, 9], [6, 10], [9, 8.4], [9.1, 5.6]], [[5.4, 5.7], [9.8, 5.4]]],
  H: [[[1, 0], [1, 10]], [[8.8, 0], [9, 10]], [[1, 5.1], [9, 4.7]]],
  I: [[[5, 0], [4.8, 10]]],
  J: [[[7.4, 0], [7.4, 7], [5.4, 9.9], [2, 9.4], [0.8, 7.2]]],
  K: [[[1, 0], [1, 10]], [[8.6, 0], [1.2, 5.6]], [[3.4, 4.2], [9.2, 10]]],
  L: [[[1, 0], [1, 9.8], [8.8, 9.6]]],
  M: [[[0.4, 10], [1.4, 0], [5, 6.4], [8.8, 0], [9.8, 10]]],
  N: [[[1, 10], [1, 0], [8.8, 10], [8.8, 0]]],
  O: [O],
  P: [[[1, 0], [1, 10]], [[0.4, 0.3], [7, 0.4], [8.8, 2.8], [6.4, 5.4], [1.2, 5.7]]],
  Q: [O, [[5.8, 6.6], [9.8, 10.6]]],
  R: [[[1, 0], [1, 10]], [[0.4, 0.3], [7, 0.4], [8.6, 2.6], [6, 5], [1.2, 5.3]], [[4, 5.2], [9.4, 10]]],
  S: [[[8.6, 1.4], [5, 0], [1.4, 1.6], [2, 4], [6.8, 5.4], [8.8, 7.6], [6, 9.9], [0.8, 8.8]]],
  T: [[[0, 0.4], [9.8, 0.1]], [[5, 0.2], [4.8, 10]]],
  U: [[[1, 0], [1, 7], [3.6, 10], [7.4, 9.4], [8.8, 6.6], [8.8, 0]]],
  V: [[[0.4, 0], [4.8, 10], [9.6, 0]]],
  W: [[[0, 0], [2.4, 10], [5, 3.4], [7.8, 10], [10, 0]]],
  X: [[[0.6, 0], [9.2, 10]], [[9.2, 0], [0.4, 10]]],
  Y: [[[0.6, 0], [4.8, 5.2], [9.2, 0]], [[4.8, 5.2], [4.6, 10]]],
  Z: [[[0.8, 0.3], [9, 0.2], [0.6, 9.8], [9.4, 9.6]]],
  0: [O],
  1: [[[2.8, 2], [5.4, 0], [5.4, 10]]],
  2: [[[1, 2.4], [4, 0], [8, 1.4], [7.4, 4.6], [0.8, 9.8], [9, 9.6]]],
  3: [[[1, 0.8], [6, 0], [8.4, 2.4], [4, 4.7], [8.8, 6.6], [7, 9.6], [0.8, 9.2]]],
  5: [[[8.4, 0.2], [1.8, 0.4], [1.4, 4.4], [6.4, 4], [8.8, 6.8], [6, 9.9], [0.8, 9]]],
  7: [[[0.8, 0.3], [9, 0.2], [3.6, 10]], [[2.8, 5], [7.6, 4.8]]],
  "!": [[[5, 0], [4.7, 6.6]], [[4.6, 9.4], [4.8, 9.9]]],
  "?": [[[1.6, 2.2], [4.6, 0], [8.2, 2], [7, 4.6], [4.8, 5.4], [4.7, 7]], [[4.6, 9.4], [4.8, 9.9]]],
  ".": [[[2, 9.4], [2.2, 9.9]]],
  ",": [[[2.4, 9.2], [1.4, 11.4]]],
  "'": [[[2.4, 0], [1.8, 2.4]]],
  "-": [[[1.4, 5.2], [7.4, 4.9]]],
  "(": [[[7, -1], [2.6, 3], [2.6, 7.4], [7, 11.4]]],
  ")": [[[2, -1], [6.8, 3], [6.8, 7.4], [2, 11.4]]],
  "=": [[[1, 3.6], [8.4, 3.3]], [[1, 6.6], [8.4, 6.2]]],
};
const WIDTHS = { I: 0.4, ".": 0.45, ",": 0.45, "'": 0.4, "!": 0.5, M: 1.15, W: 1.25, 1: 0.7, J: 0.85, L: 0.85, E: 0.9, F: 0.85, " ": 0.42, "(": 0.45, ")": 0.45, "¡": 0.5 };
const ACCENTS = { Á: "A", É: "E", Í: "I", Ó: "O", Ú: "U" };

const curve = (p) => {
  let d = `M${p[0]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, e] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c}`;
  }
  return d;
};
const SHARP = new Set("AEFHKLMNTVWXYZ147");

/** One pass of a felt tip: a main stroke and a second, drier one that never quite follows it. */
function stroke(list, width, next, colour = "#000", soft = true) {
  const wobble = width * 0.16;
  const twice = [0, 1].map((n) => list.map(([x, y]) => [x + (next() - 0.5) * wobble * (n + 1) * 2, y + (next() - 0.5) * wobble * (n + 1) * 2]));
  return twice.map((p, n) => `<path d="${soft ? curve(p) : `M${p.join("L")}`}" fill="none" stroke="${colour}" stroke-width="${width * (n ? 0.62 : 0.9 + next() * 0.2)}" stroke-linecap="${n ? "butt" : "round"}" stroke-linejoin="round"/>`).join("");
}

/** Lines of capitals, by hand: letters lean, drift and change size. Returns markup and the width used. */
function letter(lines, x0, y0, size, pen, seed, { colour = "#000", lead = 1.5, slope = 0 } = {}) {
  const next = rng(seed);
  let body = "";
  let widest = 0;
  lines.forEach((line, row) => {
    let x = x0 + (next() - 0.5) * size * 0.5;
    let drift = 0;
    for (const raw of line.toUpperCase()) {
      const upside = raw === "¿" ? "?" : raw === "¡" ? "!" : null;
      const base = upside ?? ACCENTS[raw] ?? (raw === "Ñ" ? "N" : raw);
      const w = size * 0.72 * (WIDTHS[base] ?? 1);
      const tall = size * (0.92 + next() * 0.18);
      drift = drift * 0.7 + (next() - 0.5) * size * 0.1;
      const lean = (next() - 0.5) * 0.16;
      const y = y0 + row * size * lead + drift + (x - x0) * slope;
      const put = ([a, b]) => {
        const [u, v] = upside ? [10 - a, 10 - b] : [a, b];
        return [x + (u / 10) * w - lean * v * size * 0.1 + (next() - 0.5) * size * 0.05, y + (v / 10) * tall + (next() - 0.5) * size * 0.05];
      };
      for (const list of STROKES[base] ?? []) body += stroke(list.map(put), pen, next, colour, !SHARP.has(base));
      if (ACCENTS[raw]) body += stroke([put([4.4, -1.4]), put([7, -3.4])], pen, next, colour);
      if (raw === "Ñ") body += stroke([put([1.6, -1.6]), put([4, -2.8]), put([6, -1.6]), put([8.6, -2.8])], pen, next, colour);
      x += w + size * (0.2 + next() * 0.07);
    }
    widest = Math.max(widest, x - x0);
  });
  return { body, width: widest };
}

const PARTS = {};

// ---------- masthead: five letters from five different printed things ----------
const text = (t, x, y, size, font, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" font-family="${font}" ${extra}>${t}</text>`;
const newsprint = (w, h, seed, tone = "#777") => {
  const next = rng(seed);
  const words = "of the and when only by Mrs a steam to boiler his at which upon tea wages no from parish late with rope in Tuesday for were barley ".split(" ");
  let out = "";
  for (let y = 14; y < h + 14; y += 15) {
    let line = "";
    while (line.length < w / 6) line += `${words[Math.floor(next() * words.length)]} `;
    out += text(line, -20 * next(), y, 14, "Century Schoolbook, Times New Roman", `fill="${tone}"`);
  }
  return out;
};

async function mast() {
  const w = 1720;
  const h = 520;
  const scraps = [
    // A shop bill: fat letter, its neighbour and a rule caught by the scissors.
    { x: 10, y: 60, w: 400, h: 400, turn: -4, cut: [[14, 22], [180, 6], [372, 30], [392, 210], [380, 384], [150, 396], [6, 372], [20, 190]],
      art: `<rect width="400" height="400" fill="#fff"/>${text("B", 40, 330, 400, "Cooper Black")}${text("A", 372, 330, 400, "Cooper Black")}<path d="M0 366H400M0 376H400" stroke="#000" stroke-width="5"/>${text("SALE OF", 30, 34, 30, "Rockwell Condensed", 'font-weight="700"')}` },
    // White on black, torn off a poster.
    { x: 350, y: 20, w: 330, h: 440, turn: 3, torn: 7, rim: 0.12, cut: [[24, 30], [160, 16], [306, 36], [300, 230], [312, 410], [150, 424], [18, 404], [30, 220]],
      art: `<rect width="330" height="440" fill="#111"/>${text("Z", 34, 382, 420, "Impact", 'fill="#fff"')}<path d="M0 60L330 26" stroke="#fff" stroke-width="3"/>` },
    // Blackletter over a column of small print.
    { x: 640, y: 80, w: 360, h: 390, turn: -7, cut: [[8, 40], [210, 8], [350, 22], [340, 372], [120, 384], [16, 356]],
      art: `<rect width="360" height="390" fill="#fff"/>${newsprint(360, 390, 5, "#333")}<path d="M62 40H316V250L300 330H70Z" fill="#fff"/>${text("Z", 38, 322, 390, "Old English Text MT")}` },
    // The red one: a wide wood type, printed twice and not in the same place.
    { x: 930, y: 10, w: 420, h: 330, turn: 5, red: true, torn: 6, rim: 0.1, cut: [[20, 26], [220, 18], [400, 30], [392, 170], [404, 304], [190, 314], [16, 300], [28, 150]],
      art: `<rect width="420" height="330" fill="#fff"/>${text("Z", 34, 290, 330, "Rockwell Extra Bold, Rockwell")}${text("O", 372, 290, 330, "Rockwell Extra Bold, Rockwell")}${text("Tuesdays &amp; Thursdays", 40, 312, 20, "Rockwell")}` },
    // Stencil from a crate.
    { x: 1200, y: 130, w: 330, h: 370, turn: -3, torn: 8, rim: 0.05, cut: [[30, 24], [200, 34], [310, 20], [302, 340], [160, 350], [24, 338], [34, 190]],
      art: `<rect width="330" height="370" fill="#c9c9c9"/><path d="M0 80H330M0 170H330M0 260H330" stroke="#8d8d8d" stroke-width="4"/>${text("T", 28, 318, 380, "Stencil")}` },
    { x: 1490, y: 30, w: 200, h: 440, turn: 6, torn: 6, rim: 0.12, cut: [[20, 10], [184, 26], [168, 240], [176, 428], [30, 418], [10, 200]],
      art: `<rect width="200" height="440" fill="#0d0d0d"/>${text("!", 34, 390, 470, "Bodoni MT Poster Compressed, Bodoni MT Black", 'fill="#fff"')}` },
  ];
  const pieces = [];
  const plates = [];
  for (const [i, s] of scraps.entries()) {
    const piece = await cut(svg(s.w, s.h, s.art), s.w, s.h, s.cut, { torn: s.torn, rim: s.rim, seed: 40 + i * 9 });
    pieces.push({ piece, x: s.x, y: s.y, turn: s.turn });
    if (s.red) {
      const plate = await cut(svg(s.w, s.h, `<rect width="${s.w}" height="${s.h}" fill="#000"/>`), s.w, s.h, s.cut, { torn: s.torn, rim: s.rim + 0.06, seed: 40 + i * 9 });
      plates.push({ piece: plate, x: s.x + 12, y: s.y + 9, turn: s.turn, flat: true });
    }
  }
  const tape = await tapeStrip(210, 62, 3);
  pieces.push({ piece: tape, x: 270, y: 34, turn: -38, flat: true }, { piece: await tapeStrip(170, 58, 8), x: 1395, y: 80, turn: 24, flat: true });
  const sheet = burn(await paste(w, h, pieces), { seed: 3, grain: 0.42, fade: 0.5 });
  const red = await paste(w, h, plates, { ground: "#fff" });
  const plate = photocopy(red.gray, w, h, { seed: 9, grain: 0.75, fade: 0.2, copies: 1, level: 0.62 }).map((v) => 1 - v);
  return { ...sheet, red: plate };
}

/** Sticky tape is clear to the eye and a grey film to the copier. */
async function tapeStrip(w, h, seed) {
  const next = rng(seed);
  const teeth = (x, dir) => Array.from({ length: 9 }, (_, i) => [x + (i % 2 ? dir * 7 : 0) + next() * 3, (h * (dir > 0 ? i : 8 - i)) / 8]);
  const mask = [...teeth(4, 1), ...teeth(w - 4, -1)];
  const art = svg(w, h, `<rect width="${w}" height="${h}" fill="#a9a9a9"/><path d="M0 4H${w}M0 ${h - 4}H${w}" stroke="#444" stroke-width="5"/>${Array.from({ length: 7 }, () => { const x = next() * w; return `<path d="M${x} 0L${x + (next() - 0.5) * 50} ${h}" stroke="${next() > 0.5 ? "#fff" : "#666"}" stroke-width="${1 + next() * 4}"/>`; }).join("")}`);
  const piece = await cut(art, w, h, mask);
  piece.input = await toPng((await plane(piece.input, 0, 0, { ground: "#fff" })).data, piece.alpha.map((a, i) => a * (((i / w) | 0) % h > h - 7 || ((i / w) | 0) < 7 ? 0.95 : 0.72)), w, h);
  return piece;
}
PARTS.mast = async () => print("mast", await mast(), 1360, { quality: 66 });

// ---------- the guitarist with a police dog's head ----------
const DOG = [[90, 178], [98, 116], [140, 60], [176, 28], [250, 22], [300, 52], [400, 50], [540, 74], [590, 42], [664, 26], [722, 62], [752, 130], [744, 220], [708, 300], [730, 350], [734, 440], [700, 560], [690, 640], [600, 684], [480, 722], [380, 746], [318, 736], [268, 650], [226, 590], [232, 500], [190, 440], [160, 350], [172, 290], [172, 228], [108, 226]];
const BODY = [[372, 262], [430, 268], [566, 330], [600, 372], [670, 400], [728, 470], [738, 640], [714, 800], [790, 776], [822, 796], [940, 800], [1140, 820], [1300, 846], [1300, 1000], [1180, 984], [1110, 922], [920, 922], [770, 946], [612, 950], [606, 1080], [130, 1080], [82, 1000], [60, 880], [112, 790], [160, 730], [112, 660], [120, 560], [180, 390], [250, 282]];

async function singer() {
  const w = 1500;
  const h = 1450;
  const g = "emblems/src/img/punk-zine-src-guitarist.jpg";
  const [r, gr, b] = await Promise.all([0, 1, 2].map((channel) => plane(g, 1300, 1080, { channel })));
  // The shirt lives in the red channel; the guitar's own red leaves the black plate and goes to the red one.
  const redness = r.data.map((v, i) => clamp((v - Math.max(gr.data[i], b.data[i]) * 1.15 - 0.16) * 3.2));
  const smooth = blur(redness, 1300, 1080, 3);
  const guitar = smooth.map((v, i) => { const x = i % 1300; const y = (i / 1300) | 0; return (y > 690 && x < 735) || (x > 570 && x < 680 && y > 530) ? smoothstep(0.03, 0.2, v) : 0; });
  const tone = r.data.map((v, i) => Math.pow(clamp(v * 0.75 + gr.data[i] * 1.1 + guitar[i] * 0.2), 0.62) * 1.12);
  const local = blur(tone, 1300, 1080, 30);
  const gray = tone.map((v, i) => clamp(v + (v - local[i]) * 0.9 + 0.04));
  const full = new Float32Array(gray.length).fill(1);
  const figure = await cut(await toPng(gray, full, 1300, 1080), 1300, 1080, BODY, {});
  const dogTone = await plane(`${SOURCE}dog.jpg`, 960, 860);
  const dog = await cut(await toPng(dogTone.data.map((v) => clamp((v - 0.3) * 2)), new Float32Array(960 * 860).fill(1), 960, 860), 960, 860, DOG, {});
  const outline = (list, iw, ih, rim) => cut(svg(iw + 80, ih + 80, `<rect width="100%" height="100%" fill="#fff"/>`), iw + 80, ih + 80, grow(list, rim), {});
  // Scissors never follow the drawing: both cuts keep a rim of white.
  const turn = -13;
  const place = { x: 110, y: 270 };
  const pieces = [
    { piece: await outline(BODY, 1300, 1080, 12), x: place.x - 40, y: place.y - 40, turn },
    { piece: figure, ...place, turn, flat: true },
    { piece: await outline(DOG, 960, 860, 11), x: 170 - 40, y: 60 - 40, turn: -5 },
    { piece: dog, x: 170, y: 60, turn: -5, flat: true },
    { piece: await tapeStrip(230, 70, 12), x: 760, y: 560, turn: 58, flat: true },
  ];
  const sheet = burn(await paste(w, h, pieces), { seed: 12, grain: 0.62, fade: 0.55 });
  const plate = await paste(w, h, [{ piece: { input: await toPng(guitar.map((v) => 1 - v), new Float32Array(guitar.length).fill(1), 1300, 1080), w: 1300, h: 1080 }, x: place.x + 16, y: place.y - 12, turn, flat: true }], { ground: "#fff" });
  const red = photocopy(plate.gray, w, h, { seed: 5, grain: 0.5, fade: 0.1, copies: 1, level: 0.6 }).map((v, i) => (1 - v) * (sheet.alpha[i] > 0.5 ? 1 : 0));
  return { ...sheet, red };
}
/** Pushes a polygon outwards by about `by` pixels and shifts it onto an 80 px larger sheet. */
function grow(list, by) {
  const cx = list.reduce((s, p) => s + p[0], 0) / list.length;
  const cy = list.reduce((s, p) => s + p[1], 0) / list.length;
  const area = list.reduce((s, [x, y], i) => { const [u, v] = list[(i + 1) % list.length]; return s + x * v - u * y; }, 0);
  const side = Math.sign(area);
  return list.map(([x, y], i) => {
    const [ax, ay] = list[(i - 1 + list.length) % list.length];
    const [bx, by2] = list[(i + 1) % list.length];
    const len = Math.hypot(bx - ax, by2 - ay) || 1;
    const push = by * (0.8 + 0.5 * hash(Math.round(cx + i), Math.round(cy), 3));
    return [x + ((by2 - ay) / len) * push * side + 40, y - ((bx - ax) / len) * push * side + 40];
  });
}
PARTS.singer = async () => print("singer", await singer(), 1080, { quality: 66 });

// ---------- the other pictures ----------
/** Ordinary photo to copier fodder: open the shadows, sharpen the middle. */
async function photo(name, w, h, gamma = 0.75, lift = 0) {
  const { data } = await plane(`${SOURCE}${name}.jpg`, w, h);
  const wide = blur(data, w, h, 24);
  return data.map((v, i) => clamp(Math.pow(clamp(v + (v - wide[i]) * 0.7), gamma) + lift));
}
const solid = (n) => new Float32Array(n).fill(1);

PARTS.knees = async () => {
  const w = 700;
  const h = 988;
  const tone = await photo("knees", w, h, 0.6);
  const art = await sharp(await toPng(tone, solid(w * h), w, h)).composite([{ input: svg(w, h, `<rect x="78" y="330" width="96" height="34" fill="#111"/>`) }]).png().toBuffer();
  const piece = await cut(art, w, h, [[26, 30], [240, 18], [470, 34], [680, 22], [668, 420], [682, 760], [660, 964], [330, 950], [20, 968], [34, 560], [18, 260]], { torn: 8, rim: 0.1, seed: 71 });
  await print("knees", burn(await paste(w, h, [{ piece, x: 0, y: 0 }]), { seed: 23, grain: 0.7, fade: 0.6 }), 420, { quality: 66 });
};

PARTS.amp = async () => {
  const w = 1000;
  const h = 723;
  const tone = await photo("amp", w, h, 0.7);
  const smudge = svg(w, h, `<g fill="#bbb"><rect x="70" y="262" width="80" height="80"/><rect x="80" y="250" width="70" height="34"/><rect x="420" y="268" width="100" height="70"/><rect x="520" y="262" width="80" height="26"/></g>`);
  const art = await sharp(await toPng(tone, solid(w * h), w, h)).composite([{ input: smudge }]).png().toBuffer();
  const shape = [[30, 40], [50, 22], [330, 14], [420, 2], [560, 6], [650, 16], [930, 26], [968, 50], [972, 390], [940, 410], [860, 412], [830, 590], [800, 712], [230, 716], [215, 420], [60, 396], [30, 380]];
  const piece = await cut(art, w, h, shape);
  await print("amp", burn(await paste(w, h, [{ piece, x: 0, y: 0 }]), { seed: 31, grain: 0.6, fade: 0.6 }), 560, { quality: 66 });
};

PARTS.oxen = async () => {
  // Top shelf of the plate only: four heads, two batteries and the hands of nobody in particular.
  const crop = await sharp(`${SOURCE}oxen.jpg`).extract({ left: 50, top: 48, width: 1610, height: 408 }).resize(1500, 380, { fit: "fill" }).png().toBuffer();
  const { data } = await plane(crop);
  const wide = blur(data, 1500, 380, 30);
  const art = await toPng(data.map((v, i) => clamp((v - wide[i]) * 1.7 + 0.72)), solid(data.length), 1500, 380);
  const piece = await cut(art, 1500, 380, [[14, 22], [400, 8], [900, 26], [1484, 10], [1490, 200], [1476, 368], [1000, 354], [520, 372], [18, 358], [26, 180]], { torn: 6, rim: 0.08, seed: 91 });
  await print("oxen", burn(await paste(1500, 396, [{ piece, x: 0, y: 0 }]), { seed: 37, grain: 0.42, fade: 0.2 }), 1120);
};

// ---------- blank scraps, stretched under live text ----------
PARTS.scraps = async () => {
  const w = 900;
  const h = 520;
  const shapes = {
    "scrap-torn": { list: [[18, 26], [300, 14], [620, 30], [884, 16], [878, 260], [888, 500], [560, 488], [260, 506], [14, 494], [28, 280]], torn: 7, rim: 0.1 },
    "scrap-cut": { list: [[10, 24], [250, 8], [600, 18], [890, 6], [884, 210], [892, 498], [600, 510], [330, 500], [6, 512], [14, 260]] },
  };
  for (const [name, { list, ...how }] of Object.entries(shapes)) {
    const piece = await cut(svg(w, h, `<rect width="${w}" height="${h}" fill="#fff"/>`), w, h, list, { ...how, seed: 101 });
    await print(name, burn(await paste(w, h, [{ piece, x: 0, y: 0 }]), { seed: 41, grain: 0.3, fade: 0, holes: 0 }), 900, { colours: 8 });
  }
  // Black strip: solid toner, dry in patches near the edges.
  const strip = await cut(svg(w, 200, `<rect width="${w}" height="200" fill="#000"/>`), w, 200, [[8, 16], [300, 6], [640, 14], [890, 4], [884, 100], [892, 190], [420, 182], [6, 194]], { torn: 4, rim: 0.05, seed: 131 });
  const sheet = burn(await paste(w, 200, [{ piece: strip, x: 0, y: 0 }]), { seed: 43, grain: 0.4, fade: 0, holes: 0.5 });
  await print("strip", sheet, 900, { colours: 8 });
};

// ---------- the copier's own marks ----------
/** Tileable toner for the open lid: black with worn patches. And the dust of a clean sheet. */
PARTS.ground = async () => {
  const size = 640;
  const wrap = (x, y, cell, s) => {
    const n = Math.round(size / cell);
    const fx = (x / size) * n;
    const fy = (y / size) * n;
    const i = Math.floor(fx);
    const j = Math.floor(fy);
    const u = smoothstep(0, 1, fx - i);
    const v = smoothstep(0, 1, fy - j);
    const at = (a, b) => hash(a % n, b % n, s);
    const top = at(i, j) + (at(i + 1, j) - at(i, j)) * u;
    return top + (at(i, j + 1) + (at(i + 1, j + 1) - at(i, j + 1)) * u - top) * v;
  };
  const toner = new Float32Array(size * size);
  for (let i = 0; i < toner.length; i++) {
    const x = i % size;
    const y = (i / size) | 0;
    const worn = wrap(x, y, 160, 1) * 0.6 + wrap(x, y, 60, 2) * 0.4;
    const drum = Math.max(0, wrap(x, 0, 5, 3) - 0.9) * 2.2 * wrap(x, y, 120, 4);
    toner[i] = smoothstep(0.86, 0.93, wrap(x, y, 2.6, 5) * 0.8 + worn * 0.26 + drum);
  }
  await print("toner", { toner, w: size, h: size }, size, { colours: 6, quality: 0 });
  const dust = new Float32Array(size * size);
  for (let i = 0; i < dust.length; i++) {
    const x = i % size;
    const y = (i / size) | 0;
    const patch = wrap(x, y, 130, 7);
    dust[i] = smoothstep(0.9, 0.95, wrap(x, y, 2.4, 8) * 0.84 + patch * 0.17);
  }
  await print("dust", { toner: solid(size * size).fill(0), alpha: dust, w: size, h: size }, size, { ink: true, quality: 0 });
};

/** The fold: the sheet lifts off the glass there and the copier sees the dark. */
PARTS.fold = async () => {
  const w = 220;
  const h = 1500;
  const tone = new Float32Array(w * h);
  for (let i = 0; i < tone.length; i++) {
    const x = i % w;
    const y = (i / w) | 0;
    const d = x - 40 - (field(0, y, 300, 1) - 0.5) * 8;
    const grey = d < 0 ? 0 : clamp(Math.pow(d / 150, 0.6) + 0.1);
    tone[i] = Math.abs(d - 3) < 1.6 && field(1, y, 60, 6) > 0.3 ? 1 : grey;
  }
  const toner = photocopy(tone, w, h, { seed: 61, grain: 1.05, fade: 0, copies: 1 });
  await print("fold", { toner, alpha: toner.map((v) => 1 - v), w, h }, 110, { colours: 5, quality: 0 });
};

// ---------- rub-down lettering sheet, half used ----------
PARTS.letters = async () => {
  const w = 900;
  const h = 420;
  const next = rng(77);
  const rows = ["AAABBCCDDD", "FFGGGHHIII", "KLLMMNNOOO", "PQQRRSSTTU"];
  let art = `<rect width="${w}" height="${h}" fill="#fff"/>`;
  rows.forEach((row, r) => {
    let x = 40;
    for (const c of row) {
      const y = 92 + r * 98;
      const gone = next();
      if (gone < 0.34) art += `<path d="M${x} ${y - 34}l${14 + next() * 20} ${10 + next() * 14}M${x + 8} ${y - 10}l${10 + next() * 30} -${next() * 16}" stroke="#555" stroke-width="2.5" fill="none"/>`;
      else art += text(c, x, y, 92, "Franklin Gothic Heavy, Impact", gone < 0.5 ? 'opacity="0.55"' : "");
      x += c === "I" ? 48 : c === "M" ? 96 : 78;
    }
    art += `<path d="M30 ${104 + r * 98}H870" stroke="#777" stroke-width="1.6" stroke-dasharray="7 6"/>`;
  });
  // Cracks where the sheet was folded into a pocket.
  for (let i = 0; i < 9; i++) art += `<path d="M${next() * w} ${next() * h}l${(next() - 0.5) * 200} ${(next() - 0.5) * 120}l${(next() - 0.5) * 90} ${(next() - 0.5) * 90}" stroke="#fff" stroke-width="3" fill="none"/>`;
  const gray = (await plane(svg(w, h, art))).data;
  await print("letters", { toner: photocopy(gray, w, h, { seed: 83, grain: 0.6, fade: 0.3 }), w, h }, 760, { colours: 8 });
};

// ---------- everything written with the felt tip ----------
const NOTES = {
  en: { bubble: ["IT WAS LIKE", "THAT WHEN", "I GOT HERE!"], body: ["THE BODY"], price: ["FREE", "OR SWAP"], gigs: ["GIGS", "(IF WE FIND AN AMP)"], tapes: ["TAPES!"], cows: ["FOUR COWS ONE PLUG, SOUNDCHECK"], lie: ["LIAR!"], band: ["WET", "SERGEANT"] },
  es: { bubble: ["¡YA ESTABA", "ASÍ CUANDO", "LLEGUÉ!"], body: ["EL MUERTO"], price: ["GRATIS", "O CAMBIO"], gigs: ["TOCADAS", "(SI HAY AMPLI)"], tapes: ["¡CASETES!"], cows: ["FOUR COWS ONE PLUG, PRUEBA DE SONIDO"], lie: ["¡MENTIRA!"], band: ["WET", "SERGEANT"] },
};
/** Where each note sits on its sheet; the style sheet uses the same numbers. */
const SLOTS = { bubble: [0, 0, 560, 330], price: [560, 0, 340, 330], gigs: [0, 330, 640, 220], lie: [640, 330, 260, 220], tapes: [0, 550, 440, 150], body: [440, 550, 460, 150], cows: [0, 700, 900, 80], band: [0, 780, 460, 180] };
PARTS.notes = async () => {
  for (const [locale, notes] of Object.entries(NOTES)) {
    let art = `<rect width="900" height="960" fill="#fff"/>`;
    let seed = locale === "en" ? 7 : 19;
    for (const [name, lines] of Object.entries(notes)) {
      const [x, y, w, h] = SLOTS[name];
      const next = rng(seed++);
      const fit = (line, size) => letter([line], 0, 0, size, 1, 1).width;
      const pad = name === "bubble" ? 108 : name === "price" ? 38 : 22;
      const longest = Math.max(...lines.slice(0, name === "gigs" ? 1 : undefined).map((l) => fit(l, 10)));
      const tall = name === "gigs" ? h * 0.52 : (h - pad * (name === "price" ? 3 : name === "bubble" ? 1.5 : 1)) / (lines.length * 1.42);
      const size = Math.min(((w - pad * 2) / longest) * 10, tall);
      const pen = name === "cows" ? 5 : clamp(size * 0.17, 6, 16);
      if (name === "gigs") {
        art += letter([lines[0]], x + 20, y + 16, size, 19, seed).body;
        const small = Math.min(((w - 60) / fit(lines[1], 10)) * 10, 40);
        art += letter([lines[1]], x + 24, y + 52 + size, small, 6, seed + 50).body;
        continue;
      }
      const block = size * (1 + 1.42 * (lines.length - 1));
      lines.forEach((line, i) => {
        const offset = (w - fit(line, size)) / 2 + (name === "bubble" ? 8 : 0);
        art += letter([line], x + Math.max(pad * 0.7, offset), y + (h - block) / 2 + i * size * 1.42 - (name === "bubble" ? 14 : 0), size, pen, seed + i * 11, { slope: name === "tapes" || name === "lie" ? -0.06 : 0 }).body;
      });
      const ring = (cx, cy, rx, ry, from, to) => Array.from({ length: 15 }, (_, i) => { const a = from + ((to - from) * i) / 14; return [cx + Math.cos(a) * rx * (0.97 + next() * 0.06), cy + Math.sin(a) * ry * (0.97 + next() * 0.06)]; });
      if (name === "band") art += stroke([[x + 138, y + 62], [x + 90, y + 40], [x + 20, y + 44]], 8, next) + stroke([[x + 58, y + 14], [x + 16, y + 44], [x + 62, y + 72]], 8, next, "#000", false);
      if (name === "price") art += stroke(ring(x + w / 2, y + h / 2, w / 2 - 16, h / 2 - 16, -2.1, 4.6), 11, next);
      // The balloon's tail points down and to the left, at whoever is talking.
      if (name === "bubble") art += stroke([...ring(x + w / 2 + 12, y + 140, w / 2 - 26, 130, 2.6, 8.2), [x + 14, y + 318], [x + 66, y + 214]], 8, next);
      if (name === "lie") art += stroke([[x + 24, y + h - 50], [x + 130, y + h - 58], [x + w - 20, y + h - 70]], 9, next) + stroke([[x + 40, y + h - 32], [x + 150, y + h - 42], [x + w - 40, y + h - 52]], 8, next);
    }
    const gray = (await plane(svg(900, 960, art))).data;
    const toner = photocopy(gray, 900, 960, { seed: 3, grain: 0.62, fade: 0.1, copies: 1, holes: 1.4 });
    await print(`notes-${locale}`, { toner: solid(gray.length).fill(0), alpha: toner.map((v) => smoothstep(0.12, 0.8, 1 - v)), w: 900, h: 960 }, 760, { ink: true, quality: 0 });
  }
};

const wanted = process.argv.slice(2);
for (const [name, make] of Object.entries(PARTS)) if (!wanted.length || wanted.includes(name)) await make();
