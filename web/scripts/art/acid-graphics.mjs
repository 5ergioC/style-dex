/**
 * Acid graphics: art for the invented club night VITRIOL. Run from web/, in this order (work is any folder):
 *   node scripts/art/acid-graphics.mjs strokes <work>        the lettering as data, for Blender
 *   blender -b --factory-startup --python scripts/art/acid-graphics.py -- <work> word
 *   node scripts/art/acid-graphics.mjs prints <work> <scan>  what is printed on the sleeve and the disc
 *   blender -b --factory-startup --python scripts/art/acid-graphics.py -- <work> release
 *   node scripts/art/acid-graphics.mjs finish <work> <scan>  the published pictures
 *
 * <scan>: figure 10 of Abraham Bosse, "Radier-Büchlein", Nuremberg 1689 (Deutsche Fotothek df_tg_0001344, public
 * domain, https://commons.wikimedia.org/wiki/Category:Manual_of_Etching_by_Abraham_Bosse).
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { noise2 } from "./raster.mjs";

const [, , step, work, scan] = process.argv;
const SITE = "public/sample-img";
const EMBLEM = "emblems/src/img";
const ACID = "#b6ff00";
const SILVER = "#c8ccd4";
const TIP = 0.0035;
const WEIGHT = 1.24;

/** Each letter: blend radius, depth towards the camera, strokes of [x, height, radius]. */
const WORD = {
  V: [0.05, 0, [
    [[-0.62, 1.2, TIP], [-0.22, 1.02, 0.045], [0.08, 0.76, 0.098], [0.27, 0.34, 0.088], [0.36, 0.02, 0.045], [0.4, -0.3, TIP]],
    [[0.37, 0, 0.03], [0.47, 0.26, 0.062], [0.6, 0.62, 0.074], [0.7, 0.9, 0.045], [0.94, 1.27, TIP]],
    [[0.1, 0.66, 0.05], [-0.08, 0.56, 0.028], [-0.34, 0.54, TIP]],
    [[0.6, 0.62, 0.05], [0.5, 0.74, 0.024], [0.45, 0.93, TIP]],
  ]],
  I: [0.05, 0.02, [
    [[0.8, 0.82, TIP], [0.93, 0.7, 0.05], [0.98, 0.45, 0.086], [0.97, 0.18, 0.07], [1.02, 0.02, 0.04], [1.2, -0.1, TIP]],
    [[0.98, 0.36, 0.05], [0.86, 0.26, 0.022], [0.72, 0.24, TIP]],
  ]],
  "I dot": [0.03, 0.05, [[[0.9, 0.9, 0.012], [0.985, 0.955, 0.058], [1.03, 1.02, 0.04], [1.06, 1.17, TIP]]]],
  T: [0.05, -0.02, [
    [[1.56, 1.4, TIP], [1.5, 1.08, 0.036], [1.47, 0.8, 0.066], [1.45, 0.48, 0.092], [1.43, 0.16, 0.066], [1.4, -0.1, 0.034], [1.3, -0.62, TIP]],
    [[1.45, 0.42, 0.05], [1.3, 0.34, 0.024], [1.16, 0.36, TIP]],
  ]],
  "T bar": [0.04, 0.13, [
    [[1.13, 0.62, TIP], [1.2, 0.8, 0.036], [1.42, 0.88, 0.064], [1.75, 0.9, 0.056], [2.2, 0.97, 0.046], [2.75, 1.1, 0.034], [3.36, 1.31, 0.012]],
    [[1.75, 0.9, 0.04], [1.62, 1, 0.022], [1.6, 1.14, TIP]],
  ]],
  R: [0.055, 0, [
    [[1.74, 0.78, 0.02], [1.85, 0.72, 0.058], [1.87, 0.45, 0.088], [1.85, 0.16, 0.066], [1.8, -0.04, 0.03], [1.7, -0.26, TIP]],
    [[1.85, 0.72, 0.045], [2.08, 0.77, 0.056], [2.28, 0.66, 0.074], [2.25, 0.48, 0.06], [2.06, 0.38, 0.04], [1.92, 0.37, 0.03]],
    [[2.04, 0.38, 0.036], [2.2, 0.24, 0.072], [2.36, 0.06, 0.074], [2.54, -0.03, 0.054], [2.7, 0.1, 0.06], [2.74, 0.36, 0.084], [2.71, 0.58, 0.052], [2.57, 0.74, TIP]],
    [[2.33, 0.62, 0.05], [2.44, 0.55, 0.02], [2.56, 0.54, TIP]],
    [[2.52, -0.02, 0.045], [2.6, -0.14, 0.022], [2.78, -0.2, TIP]],
  ]],
  "I dot 2": [0.03, 0.05, [[[2.68, 0.75, 0.012], [2.76, 0.8, 0.05], [2.8, 0.86, 0.03], [2.83, 0.98, TIP]]]],
  "O left": [0.04, 0.06, [
    [[3.6, 1.1, TIP], [3.3, 0.92, 0.044], [3.06, 0.68, 0.08], [3.02, 0.38, 0.094], [3.16, 0.1, 0.062], [3.5, -0.16, TIP]],
    [[3.02, 0.44, 0.05], [2.92, 0.36, 0.02], [2.86, 0.2, TIP]],
  ]],
  "O right": [0.04, -0.03, [
    [[3.02, 1.04, TIP], [3.34, 0.88, 0.04], [3.58, 0.66, 0.08], [3.62, 0.4, 0.092], [3.46, 0.1, 0.06], [3.1, -0.22, TIP]],
    [[3.62, 0.46, 0.05], [3.73, 0.56, 0.02], [3.78, 0.72, TIP]],
  ]],
  L: [0.05, 0.02, [
    [[3.84, 1.42, TIP], [3.93, 1.08, 0.04], [3.99, 0.74, 0.08], [3.99, 0.38, 0.088], [3.98, 0.12, 0.066], [4.16, -0.03, 0.064], [4.46, 0, 0.05], [5.05, 0.2, TIP]],
    [[4, 0.7, 0.05], [4.13, 0.76, 0.024], [4.32, 0.92, TIP]],
    [[4.34, 0, 0.04], [4.4, 0.14, 0.024], [4.52, 0.36, TIP]],
  ]],
  "L tail": [0.05, -0.12, [
    [[4.02, 0.1, 0.03], [3.84, -0.14, 0.05], [3.4, -0.3, 0.05], [2.6, -0.36, 0.058], [1.75, -0.28, 0.046], [0.9, -0.34, 0.03], [-0.3, -0.52, 0.005]],
    [[2.6, -0.36, 0.04], [2.46, -0.46, 0.022], [2.2, -0.56, TIP]],
    [[1.6, -0.28, 0.04], [1.61, -0.38, 0.018], [1.615, -0.47, 0.011], [1.615, -0.53, 0.017], [1.615, -0.57, 0.028], [1.615, -0.585, 0.024]],
    [[2.84, -0.35, 0.04], [2.85, -0.43, 0.016], [2.855, -0.465, 0.021], [2.855, -0.48, 0.018]],
  ]],
  drop: [0.02, -0.1, [[[1.617, -0.685, 0.005], [1.617, -0.735, 0.022], [1.617, -0.755, 0.024]]]],
};

/** Neo-tribal sigil, right half; the left half is its mirror. Drawn back to front. */
const SIGIL = [
  [[0.62, 0.3, TIP], [0.98, 0.16, 0.075], [1.4, 0.3, 0.06], [2.24, -0.16, TIP]],
  [[1.02, 0.1, TIP], [1.36, 0.06, 0.05], [1.62, -0.3, 0.03], [1.5, -0.86, TIP]],
  [[-0.06, 0.02, TIP], [0.34, -0.3, 0.1], [0.86, -0.3, 0.09], [1.16, -0.66, 0.052], [1.06, -1.32, TIP]],
  [[0.5, -0.24, TIP], [0.74, -0.5, 0.055], [0.7, -0.76, 0.032], [0.86, -1.08, TIP]],
  [[-0.04, 0.06, TIP], [0.3, 0.46, 0.115], [0.78, 0.5, 0.11], [1.12, 0.9, 0.06], [0.98, 1.6, TIP]],
  [[0.6, 0.42, TIP], [1.04, 0.56, 0.062], [1.36, 0.78, 0.036], [1.86, 0.82, TIP]],
  [[0.02, 0.3, TIP], [0.36, 0.86, 0.07], [0.27, 1.2, 0.042], [0.5, 1.72, TIP]],
  [[-0.03, -0.3, TIP], [0.32, -0.8, 0.085], [0.44, -1.22, 0.05], [0.2, -1.86, TIP]],
  [[0.26, -0.72, TIP], [0.52, -1.04, 0.045], [0.6, -1.28, 0.026], [0.9, -1.56, TIP]],
];
const SPINE = [[0, 2, TIP], [0, 1.2, 0.03], [0, 0.6, 0.085], [0, 0.05, 0.04], [0, -0.6, 0.09], [0, -1.3, 0.032], [0, -2.1, TIP]];

/** Catmull-Rom through the control points of a stroke. */
function sample(points, steps = 14) {
  const mirrored = (a, b) => a.map((v, i) => 2 * v - b[i]);
  const p = [mirrored(points[0], points[1]), ...points, mirrored(points.at(-1), points.at(-2))];
  const out = [];
  for (let i = 1; i < p.length - 2; i++) {
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      out.push(p[i].map((b, j) => {
        const [a, c, d] = [p[i - 1][j], p[i + 1][j], p[i + 2][j]];
        return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
      }));
    }
  }
  out.push(points.at(-1));
  return out.map(([x, y, r]) => [x, y, Math.max(r, TIP)]);
}

const pt = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** A stroke as closed outline, centre line and engraved chisel marks, mapped to the page by `map`. */
function trace(points, map, weight = 1, marks = 5, steps = 9) {
  const line = sample(points, steps);
  const sides = line.map(([x, y, r], i) => {
    const [ax, ay] = line[Math.max(0, i - 1)];
    const [bx, by] = line[Math.min(line.length - 1, i + 1)];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    const [nx, ny] = [(-(by - ay) / len) * r * weight, ((bx - ax) / len) * r * weight];
    return { left: [x + nx, y + ny], right: [x - nx, y - ny], r };
  });
  const outline = `M${sides.map((s) => pt(map(s.left))).join("L")}L${sides.map((s) => pt(map(s.right))).reverse().join("L")}Z`;
  // Chisel marks: a ridge down the blade and parallel lines on its shaded side, each stopping where the metal narrows.
  const at = (side, t) => [side.right[0] + (side.left[0] - side.right[0]) * t, side.right[1] + (side.left[1] - side.right[1]) * t];
  const hatch = [[0.6, 0.012], [0.46, 0.03], [0.34, 0.044], [0.23, 0.058], [0.12, 0.072]].slice(0, marks).map(([t, least]) => {
    const run = sides.filter((side) => side.r > least);
    return run.length > 3 ? `M${run.map((side) => pt(map(at(side, t)))).join("L")}` : "";
  });
  return { outline, hatch: hatch.join(""), centre: `M${line.map((p) => pt(map(p))).join("L")}` };
}

/** The sigil as engraved line work: `ink` lines over `ground` so near strokes hide far ones. */
function sigil(size, ink, ground, width, marks) {
  const s = size / 4.2;
  const w = 4.5 * s;
  const flip = (sign) => ([x, y]) => [w / 2 + sign * x * s, (2.05 - y) * s];
  const draw = (stroke, sign) => {
    const { outline, hatch } = trace(stroke, flip(sign), 1.1, marks);
    return `<path d="${outline}" fill="${ground}" stroke="${ink}" stroke-width="${width}"/><path d="${hatch}" fill="none" stroke="${ink}" stroke-width="${width * 0.7}"/>`;
  };
  const body = SIGIL.map((stroke) => draw(stroke, 1) + draw(stroke, -1)).join("") + draw(SPINE, 1);
  return { width: Math.round(w), height: Math.round(size), body };
}

const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" stroke-linejoin="round">${body}</svg>`;

/** Lets only the ink of the scan through: paper tone is divided out, then the lines are cut clean. */
async function ink(region, width, color) {
  const cut = sharp(scan).extract(region).greyscale().resize(width, null, { kernel: "lanczos3" });
  const { data, info } = await cut.clone().raw().toBuffer({ resolveWithObject: true });
  const paper = await cut.clone().blur(width / 22).raw().toBuffer();
  const rgb = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const tone = data[i * info.channels] / Math.max(60, paper[i * info.channels] * 0.55 + 85);
    out.set([...rgb, Math.round(255 * Math.min(1, Math.max(0, (0.86 - tone) / 0.2)))], i * 4);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } });
}

const HAND = { left: 62, top: 143, width: 408, height: 245 };
const HAND_UP = { left: 122, top: 408, width: 292, height: 332 };

/** Squared Euclidean distance transform (Felzenszwalb), row then column. */
function distance(mask, w, h) {
  const grid = Float64Array.from(mask, (m) => (m ? 0 : 1e9));
  const pass = (n, at, count) => {
    const f = new Float64Array(n);
    const v = new Int32Array(n);
    const z = new Float64Array(n + 1);
    for (let c = 0; c < count; c++) {
      for (let q = 0; q < n; q++) f[q] = grid[at(c, q)];
      let k = 0;
      v[0] = 0;
      z[0] = -Infinity;
      z[1] = Infinity;
      for (let q = 1; q < n; q++) {
        let s;
        while ((s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * q - 2 * v[k])) <= z[k]) k--;
        v[++k] = q;
        z[k] = s;
        z[k + 1] = Infinity;
      }
      k = 0;
      for (let q = 0; q < n; q++) {
        while (z[k + 1] < q) k++;
        grid[at(c, q)] = (q - v[k]) ** 2 + f[v[k]];
      }
    }
  };
  pass(w, (row, q) => row * w + q, h);
  pass(h, (col, q) => q * w + col, w);
  return grid.map(Math.sqrt);
}

/** The bite: contour lines that spread out from the word like acid under the resist. */
async function bite(source, width) {
  const { data, info } = await sharp(source).resize(width).extractChannel(3).raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const field = distance(data.map((v) => (v > 90 ? 1 : 0)), w, h);
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const d = field[y * w + x];
      const wobble = (noise2(x / 90, y / 90) - 0.5) * 26 + (noise2(x / 26 + 9, y / 26) - 0.5) * 7;
      const e = Math.max(0, d + wobble * Math.min(1, d / 60));
      const spacing = 11;
      const off = Math.abs(((e / spacing + 0.5) % 1) - 0.5) * spacing;
      const level = Math.round(e / spacing);
      const line = level === 0 ? 0 : Math.max(0, Math.min(1, 1.15 - off));
      const fade = Math.max(0, 1 - d / 175) ** 1.1;
      const edge = Math.min(1, y / 70, (h - y) / 70);
      out.set([182, 255, 0, Math.round(255 * line * fade * edge * (level % 5 === 0 ? 1 : 0.62))], (y * w + x) * 4);
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } });
}

/** The word as flat black, trimmed: the label's logo on printed matter. */
async function logo(width, color) {
  const flat = await sharp(path.join(work, "mark.png")).extractChannel(3).toBuffer();
  const { width: w, height: h } = await sharp(flat).metadata();
  const solid = await sharp({ create: { width: w, height: h, channels: 3, background: color } }).joinChannel(flat).png().toBuffer();
  return sharp(await sharp(solid).trim().png().toBuffer()).resize(width);
}

const grotesque = `font-family="Helvetica Neue, Arial, sans-serif"`;
const lines = (x, y, size, gap, rows, extra = "") =>
  rows.map((row, i) => `<text x="${x}" y="${y + i * gap}" font-size="${size}" ${grotesque} ${extra}>${row}</text>`).join("");

/** Bars of an invented code; widths come from the digits so it looks set, not random. */
function bars(x, y, height, unit, digits) {
  let at = x;
  return [...digits].map((digit, i) => {
    const wide = (Number(digit) % 4) + 1;
    const bar = `<rect x="${at}" y="${y}" width="${wide * unit}" height="${height + (i % 9 === 0 ? 14 : 0)}"/>`;
    at += (wide + 1 + (Number(digit) % 3)) * unit;
    return bar;
  }).join("");
}

async function prints() {
  const S = 1600;
  const hand = await (await ink(HAND_UP, 860, "#050505")).png().toBuffer();
  const word = await (await logo(1500, "#050505")).png().toBuffer();
  const wear = Buffer.alloc(S * S * 4);
  for (let i = 0; i < S * S; i++) {
    const x = i % S;
    const y = Math.floor(i / S);
    const ring = Math.exp(-((Math.hypot(x - S / 2, y - S / 2) - 700) ** 2) / 220) * noise2(x / 60, y / 60) * 0.5;
    const rim = Math.min(x, y, S - x, S - y);
    const chip = noise2(x / 70, y / 70) * 0.7 + noise2(x / 14 + 5, y / 14) * 0.35 + noise2(x / 4, y / 4) * 0.2;
    const scuff = Math.max(0, Math.min(1, (chip - 0.66 - rim / 24) * 5));
    const scratch = noise2(x / 2 + y / 1.6, (x - y * 1.2) / 260) > 0.965 ? 0.3 * noise2(x / 80, y / 80) : 0;
    wear.set([246, 250, 236, Math.round(255 * Math.min(0.85, ring + scuff + scratch))], i * 4);
  }
  const base = svg(S, S, `
    <rect width="${S}" height="${S}" fill="${ACID}"/>
    <rect x="0" y="0" width="150" height="${S}" fill="#050505"/>
    <g fill="${ACID}" transform="translate(104 1540) rotate(-90)">${lines(0, 0, 66, 0, ["VTR—014"], 'font-weight="700" letter-spacing="-2"')}
      ${lines(420, -26, 22, 27, ["Three Bites, a compilation in one bath", "Etched, not printed. Rinse before use."])}</g>
    <g fill="${ACID}" transform="translate(40 40)">${bars(0, 0, 62, 2, "3140715926")}</g>
    <g fill="#050505">
      ${lines(196, 1216, 27, 33, ["1 Ulla Brine", "2 Low Kelvin", "3 Dry Point", "4 Ferrous, Tallow", "5 Sister Burr", "6 Marrow Index"], 'font-weight="700"')}
      ${lines(196, 1470, 21, 26, ["Six tracks, 41 minutes", "Edition of 300, numbered by hand", "Vitriol, Halde Works, Kiln Quay 9"])}
      ${bars(620, 1494, 40, 3, "014300613022")}
      ${lines(620, 1470, 21, 0, ["014 / 300"], 'font-weight="700"')}
    </g>
    <g stroke="#050505" stroke-width="3"><path d="M196 1176H470M196 1432H800"/></g>`);
  await sharp(Buffer.from(base))
    .composite([
      { input: await sharp(word).resize(1370).toBuffer(), left: 190, top: 36 },
      { input: hand, left: 640, top: 590 },
      { input: wear, raw: { width: S, height: S, channels: 4 } },
    ])
    .png().toFile(path.join(work, "sleeve.png"));

  const D = 1400;
  const c = D / 2;
  const small = sigil(1250, "#050505", "none", 5);
  await sharp(Buffer.from(svg(D, D, `
    <defs><path id="ring" d="M${c} ${c}m-630 0a630 630 0 1 1 1260 0a630 630 0 1 1 -1260 0"/></defs>
    <g transform="translate(${c - small.width / 2} ${c - 612}) ">${small.body}</g>
    <circle cx="${c}" cy="${c}" r="662" fill="none" stroke="#050505" stroke-width="4"/>
    <circle cx="${c}" cy="${c}" r="592" fill="none" stroke="#050505" stroke-width="3"/>
    <text ${grotesque} font-size="42" font-weight="700" fill="#050505" letter-spacing="1"><textPath href="#ring">VITRIOL VTR—014 THREE BITES — PLAY LOUD, RINSE WELL — ALL RIGHTS DISSOLVED — VITRIOL VTR—014 THREE BITES — SIDE ONE OF ONE — KEEP AWAY FROM COPPER —</textPath></text>`)))
    .png().toFile(path.join(work, "disc.png"));
}

/** Working drawing of the letters: outline, spine, and the circle at every control point. */
function drawing() {
  const scale = 230;
  const W = 1010;
  const H = 400;
  const names = ["R", "I dot 2", "O right", "O left"];
  const map = ([x, y]) => [(x - 1.42) * scale + 20, (1.24 - y) * scale + 20];
  const guides = [["1.10", 1.1], ["0.72", 0.72], ["0.00", 0], ["-0.22", -0.22]].map(([label, y]) => {
    const at = map([0, y])[1].toFixed(1);
    return `<path d="M0 ${at}H${W}" stroke-dasharray="2 5"/><text x="2" y="${at - 4}" class="t">${label}</text>`;
  }).join("");
  const strokes = names.flatMap((name) => WORD[name][2]);
  const traced = strokes.map((s) => trace(s, map, WEIGHT));
  const outlines = traced.map((t) => `<path d="${t.outline}"/>`).join("");
  const nodes = strokes.filter((s) => s.length > 3).flat().filter((p) => p[2] > 0.025).map((p, i) => {
    const [x, y] = map(p);
    const r = p[2] * scale * WEIGHT;
    const label = i % 3 ? "" : `<path d="M${pt([x + r * 0.7, y - r * 0.7])}l10 -10h22"/><text x="${(x + r * 0.7 + 12).toFixed(1)}" y="${(y - r * 0.7 - 13).toFixed(1)}" class="t">${Math.round(p[2] * 1000)}</text>`;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/><path d="M${pt([x - 3, y])}h6M${pt([x, y - 3])}v6"/>${label}`;
  }).join("");
  const right = (3.9 - 1.42) * scale + 20;
  return svg(Math.round(right), H, `<style>.t{font:9px Helvetica Neue,Arial,sans-serif;fill:#c8ccd4;stroke:none}</style>
    <g fill="none" stroke="#5c6168" stroke-width=".8">${guides}</g>
    <g fill="#050505" stroke="${ACID}" stroke-width="3">${outlines}</g><g fill="#050505">${outlines}</g>
    <g fill="none" stroke="#c8ccd4" stroke-width=".7">${nodes}</g>
    <g fill="none" stroke="#ff2bd6" stroke-width="1">${traced.map((t) => `<path d="${t.centre}"/>`).join("")}</g>`);
}

async function finish() {
  const word = path.join(work, "word.png");
  const release = path.join(work, "release.png");
  const site = (name) => path.join(SITE, `acid-graphics-${name}`);
  const emblem = (name) => path.join(EMBLEM, `acid-graphics-${name}`);
  await sharp(word).resize(2000).webp({ quality: 72, alphaQuality: 80 }).toFile(site("word.webp"));
  await (await bite(word, 1400)).webp({ quality: 30, alphaQuality: 50 }).toFile(site("bite.webp"));
  await sharp(release).trim().resize(1040).webp({ quality: 78 }).toFile(site("release.webp"));
  await (await ink(HAND, 620, ACID)).webp({ quality: 70, alphaQuality: 80 }).toFile(site("hand.webp"));
  await (await logo(520, "#050505")).webp({ quality: 60, alphaQuality: 80 }).toFile(site("logo.webp"));
  await writeFile(site("drawing.svg"), drawing());
  const mark = sigil(220, "#050505", SILVER, 0.8, 1);
  await writeFile(site("sigil.svg"), svg(mark.width, mark.height, mark.body));
  await sharp(word).webp({ quality: 88 }).toFile(emblem("word.webp"));
  await (await bite(word, 1500)).webp({ quality: 60, alphaQuality: 60 }).toFile(emblem("bite.webp"));
  await sharp(release).trim().resize(800).webp({ quality: 84 }).toFile(emblem("release.webp"));
}

await mkdir(work, { recursive: true });
if (step === "strokes") await writeFile(path.join(work, "strokes.json"), JSON.stringify({ tip: TIP, weight: WEIGHT, word: WORD }));
else if (step === "prints") await prints();
else if (step === "finish") await finish();
else throw new Error("step must be strokes, prints or finish");
