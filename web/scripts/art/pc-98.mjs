// Art of the PC-98 sample: a harbour radio room at night in 16 colours, one art pixel at a time.
//   node scripts/art/pc-98.mjs [folder with the Blender passes]
// pc-98.py models the room and gives ids, normals and light. This file does what a pixel artist would do with
// them: picks a short colour ramp per material, mixes neighbours with 25, 50 and 75% patterns, draws one-pixel
// coloured outlines, and paints the view outside. The figure comes from pc-98-figure.mjs, the frames and
// lettering from pc-98-ui.mjs. Everything is saved at its own size and only ever scaled by whole numbers.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { FIGURE, PARTS, drawings } from "./pc-98-figure.mjs";
import { makeUi } from "./pc-98-ui.mjs";
import { clamp, noise2, smoothstep } from "./raster.mjs";

const BLENDER = process.env.BLENDER_PATH ?? "C:/Program Files (x86)/Steam/steamapps/common/Blender/blender.exe";
const here = import.meta.dirname;
const W = 432;
const H = 288;

/** Sixteen colours, each one of the 4096 a 12-bit palette can hold. */
export const PALETTE = {
  ink: "#111122", navy: "#222255", blue: "#223388", sea: "#4466cc", sky: "#88aaee", white: "#ffffff",
  plum: "#441144", wine: "#882255", pink: "#ff3366", rose: "#dd7766", skin: "#ffccaa",
  deep: "#116677", cyan: "#44ddcc", rust: "#995533", ochre: "#dd9944", gold: "#ffdd88",
};
export const NAMES = Object.keys(PALETTE);
const RGB = NAMES.map((n) => [1, 3, 5].map((i) => parseInt(PALETTE[n].slice(i, i + 2), 16)));
export const at = (name) => {
  const i = NAMES.indexOf(name);
  if (i < 0) throw new Error(`No palette colour "${name}"`);
  return i;
};
const ramp = (words) => words.split(" ").map(at);

/** 2x2 order: gives clean 25%, 50% (checker) and 75% patterns. */
const ORDER = [0.125, 0.625, 0.875, 0.375];

/** Colour of a ramp at `tone` (0 to 1) for this pixel, mixed only in quarter steps. */
export function mixed(colours, tone, x, y) {
  const place = clamp(tone) * (colours.length - 1);
  const low = Math.min(colours.length - 2, Math.floor(place));
  const part = Math.round((place - low) * 4) / 4;
  return colours[part > ORDER[(y & 1) * 2 + (x & 1)] ? low + 1 : low];
}

// Per material: ramp under the night light, ramp under the lamp, outline colour, tone gain.
const MATERIAL = {
  wall: ["ink navy navy blue sea", "plum wine rust ochre gold", "ink", 1],
  trim: ["ink navy blue sea sky", "plum rust ochre gold", "ink", 1],
  steel: ["ink navy blue sea sky white", "plum wine rose skin white", "ink", 1.05],
  teal: ["ink navy deep deep cyan white", "ink deep deep cyan gold white", "ink", 1],
  wood: ["ink plum wine rust rose", "plum rust ochre gold white", "ink", 1],
  paper: ["navy blue sea sky white", "wine rust ochre gold white", "ink", 1.35],
  cream: ["navy blue sea sky white", "plum wine ochre gold white", "ink", 1.15],
  brass: ["ink plum rust ochre gold", "plum rust ochre gold white", "ink", 1.2],
  dark: ["ink ink navy blue sea", "ink ink plum wine rose", "ink", 1],
  red: ["plum plum wine pink rose", "plum wine pink pink skin", "ink", 1.1],
  floor: ["ink navy navy blue", "ink plum wine rust", "ink", 1],
  book1: ["ink plum wine", "plum wine pink", "ink", 1],
  book2: ["ink navy deep", "ink deep cyan", "ink", 1],
  book3: ["ink navy blue", "plum rust ochre", "ink", 1],
  cable: ["ink navy blue sea", "ink plum wine rose", "ink", 1],
  screen: ["cyan cyan white"], amber: ["ochre gold white"], green: ["deep cyan"], pinkglow: ["pink rose"], lampglow: ["gold white white"],
};
const GLOW = new Set(["screen", "amber", "green", "pinkglow", "lampglow"]);

function passes(folder) {
  if (!existsSync(path.join(folder, "cool.png"))) {
    mkdirSync(folder, { recursive: true });
    const run = spawnSync(BLENDER, ["-b", "--factory-startup", "--python", path.join(here, "pc-98.py"), "--", folder], { stdio: "inherit" });
    if (run.status !== 0) throw new Error("Blender did not finish the room passes");
  }
  const load = (name, depth) => sharp(path.join(folder, `${name}.png`)).removeAlpha().toColourspace(depth === 16 ? "rgb16" : "srgb").raw({ depth: depth === 16 ? "ushort" : "uchar" }).toBuffer();
  return Promise.all([load("ids", 8), load("normals", 8), load("warm", 16), load("cool", 16)]).then(([ids, normals, warm, cool]) => ({
    ids, normals,
    warm: new Uint16Array(warm.buffer, warm.byteOffset, W * H * 3),
    cool: new Uint16Array(cool.buffer, cool.byteOffset, W * H * 3),
    materials: JSON.parse(readFileSync(path.join(folder, "materials.json"), "utf8")),
  }));
}

/** The view through the window: moon, layered cloud, far shore, breakwater light, cranes, sea, the ferry. */
function outside(x, y) {
  const horizon = 148;
  const r = Math.hypot(x - 90, y - 78);
  if (y < horizon) {
    if (r < 14) {
      const crater = noise2(x * 0.17 + 3, y * 0.17, 0);
      return mixed(ramp("sky gold white white"), 0.95 - crater * 0.62 - smoothstep(4, 20, x - 86 + (y - 76) * 0.6) * 0.3, x, y);
    }
    const cloud = noise2(x * 0.022 + 5, y * 0.095 + 2) * 0.62 + noise2(x * 0.06, y * 0.21 + 9) * 0.38;
    const edge = smoothstep(0.47, 0.72, cloud);
    const height = (y - 40) / (horizon - 40);
    const halo = Math.max(0, 1 - (r - 14) / 58);
    const sky = 0.10 + height * 0.52 + halo * 0.34;
    const lit = halo * 0.5 + 0.22 + height * 0.28;
    return mixed(ramp("ink navy blue sea sky"), edge > 0.4 ? lit * 0.62 + (cloud - 0.6) * 0.5 : sky, x, y);
  }
  // Sea: rows of broken swell that widen toward the viewer, and the moon's road on it.
  const depth = (y - horizon) / 46;
  const row = Math.floor((y - horizon) / (1 + depth * 1.6));
  const swell = noise2(x * (0.16 - depth * 0.07) + row * 7.3, row * 3.1);
  const road = Math.max(0, 1 - Math.abs(x - 90) / (8 + depth * 24));
  const glint = noise2(x * 0.24 + row * 5.7, row * 9.1);
  if (road > 0 && row % 2 === 0 && glint < 0.12 + road * 0.42) return at(glint < road * 0.34 ? "white" : "sky");
  return mixed(ramp("ink navy blue sea"), 0.52 - depth * 0.32 + (swell > 0.66 ? 0.3 : 0), x, y);
}

function drawOutside(put) {
  const fill = (x0, y0, w, h, c) => {
    for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) put(x, y, at(c));
  };
  const line = (x0, y0, x1, y1, c) => {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) put(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), at(c));
  };
  // Far shore: hills, then sheds and tanks with their lamps and reflections.
  for (let x = 0; x < W; x++) {
    const hill = Math.round(9 + 7 * noise2(x * 0.03, 4) + 3 * noise2(x * 0.11, 8));
    for (let k = 0; k < hill; k++) put(x, 147 - k, k > hill - 2 ? at("blue") : mixed(ramp("ink navy"), k / hill, x, 147 - k));
  }
  let x = 0;
  for (let k = 0; x < W; k++) {
    const seed = noise2(k * 5.3, 1);
    const w = 7 + Math.floor(seed * 14);
    const h = 3 + Math.floor(noise2(k * 3.7, 6) * 8);
    fill(x, 148 - h, w, h, "ink");
    if (seed > 0.45) line(x, 147 - h, x + w - 1, 147 - h, "blue");
    for (let i = 1; i < w - 1; i += 3) if (noise2(x + i, k) > 0.52) {
      const lamp = noise2(i, x) > 0.72 ? "pink" : noise2(i, x + 3) > 0.6 ? "cyan" : "gold";
      put(x + i, 148 - Math.max(2, h - 2), at(lamp));
      for (let d = 0; d < 7; d += 2) put(x + i, 150 + d, at(lamp === "gold" ? "rust" : lamp === "pink" ? "wine" : "deep"));
    }
    x += w + (seed > 0.7 ? 5 : 0);
  }
  // Two quay cranes.
  for (const [cx, s] of [[138, 1], [170, 0.74]]) {
    const top = Math.round(148 - 52 * s);
    const p = (v) => Math.round(v * s);
    for (const dx of [0, p(12)]) {
      line(cx + dx, 148, cx + dx, 148 - p(30), "ink");
      line(cx + dx + 1, 148, cx + dx + 1, 148 - p(30), "blue");
    }
    for (let k = 0; k < 4; k++) line(cx + (k % 2 ? p(12) : 0), 148 - p(k * 7.5), cx + (k % 2 ? 0 : p(12)), 148 - p((k + 1) * 7.5), "ink");
    fill(cx - 2, 148 - p(34), p(12) + 5, 3, "ink");
    line(cx - p(34), 148 - p(35), cx + p(24), 148 - p(35), "ink");
    line(cx - p(34), 148 - p(37), cx + p(24), 148 - p(37), "ink");
    for (let k = -34; k < 24; k += 4) line(cx + p(k), 148 - p(35), cx + p(k + 2), 148 - p(37), "ink");
    line(cx + p(6), 148 - p(36), cx + p(6), top, "ink");
    line(cx + p(6), top, cx - p(30), 148 - p(37), "ink");
    line(cx + p(6), top, cx + p(22), 148 - p(37), "ink");
    line(cx - p(22), 148 - p(34), cx - p(22), 148 - p(16), "navy");
    put(cx + p(6), top - 1, at("pink"));
    put(cx - p(34), 148 - p(38), at("pink"));
  }
  // Breakwater and its light.
  for (let k = 0; k < 34; k++) fill(k, 152 + Math.round(noise2(k * 0.5, 2) * 2), 1, 5, k % 5 === 0 ? "navy" : "ink");
  fill(16, 128, 5, 25, "sky");
  fill(16, 128, 2, 25, "white");
  fill(16, 134, 5, 4, "pink");
  fill(16, 143, 5, 4, "pink");
  fill(20, 128, 1, 25, "blue");
  fill(15, 126, 7, 2, "ink");
  fill(17, 122, 3, 4, "gold");
  fill(16, 120, 5, 2, "ink");
  // The boat that should not be there: every window lit.
  const [fx, fy] = [186, 152];
  for (let k = 0; k < 7; k++) fill(fx + Math.floor(k / 2), fy + k, 40 - k, 1, k < 2 ? "white" : k === 3 ? "pink" : "navy");
  fill(fx + 5, fy - 5, 30, 5, "sky");
  fill(fx + 8, fy - 10, 22, 5, "white");
  fill(fx + 10, fy - 13, 9, 3, "sky");
  fill(fx + 23, fy - 17, 5, 7, "pink");
  fill(fx + 23, fy - 17, 5, 2, "ink");
  line(fx + 13, fy - 21, fx + 13, fy - 14, "sky");
  for (let k = 6; k < 34; k += 3) put(fx + k, fy - 3, at("gold"));
  for (let k = 9; k < 29; k += 3) put(fx + k, fy - 8, at("rust"));
  for (let k = 0; k < 40; k++) for (let d = 0; d < 11; d += 2) if (noise2(k * 0.6, d * 3.1) > 0.36 + d * 0.035) put(fx + k, fy + 8 + d, at(k % 5 === 0 ? "gold" : "sky"));
}

/** A room picture as palette indexes. */
async function room(folder) {
  const { ids, normals, warm, cool, materials } = await passes(folder);
  const art = new Uint8Array(W * H);
  const view = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) view[y * W + x] = outside(x, y);
  drawOutside((x, y, c) => {
    if (x >= 0 && y >= 0 && x < W && y < H) view[y * W + x] = c;
  });

  const material = (i) => materials[ids[i * 3 + 2]];
  const same = (i, j) => ids[i * 3] === ids[j * 3] && ids[i * 3 + 1] === ids[j * 3 + 1];
  const bend = (i, j) => Math.abs(normals[i * 3] - normals[j * 3]) + Math.abs(normals[i * 3 + 1] - normals[j * 3 + 1]) + Math.abs(normals[i * 3 + 2] - normals[j * 3 + 2]);

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const kind = material(i);
      if (kind === "glass") {
        art[i] = view[i];
        continue;
      }
      const [night, lamp, edge, gain] = MATERIAL[kind];
      if (GLOW.has(kind)) {
        art[i] = mixed(ramp(night), 0.35 + 0.4 * noise2(x * 0.2, y * 0.2), x, y);
        continue;
      }
      const w = warm[i * 3] / 65535;
      // Darker to the right, so that the figure stands clear of the racks.
      const c = (cool[i * 3] / 65535) * (1 - 0.62 * smoothstep(330, 400, x));
      const tone = Math.pow(clamp((w * 1.25 + c * 1.1) * gain), 0.62);
      const palette = ramp(w * 1.1 > c ? lamp : night);
      let colour = mixed(palette, tone, x, y);
      // Outlines: one pixel, on the near side of an id change; folds inside an object get a darker or lit line.
      const right = x + 1 < W ? i + 1 : i;
      const below = y + 1 < H ? i + W : i;
      if (!same(i, right) || !same(i, below)) colour = tone > 0.62 ? palette[Math.max(0, Math.round(tone * (palette.length - 1)) - 2)] : at(edge);
      else if (bend(i, right) > 90 || bend(i, below) > 90) colour = palette[Math.min(palette.length - 1, Math.round(tone * (palette.length - 1)) + 1)];
      art[i] = colour;
    }
  }
  return art;
}

export async function save(art, width, height, file, zoom = 1, clear = -1) {
  const out = Buffer.alloc(width * zoom * height * zoom * 4);
  for (let y = 0; y < height * zoom; y++) for (let x = 0; x < width * zoom; x++) {
    const c = art[Math.floor(y / zoom) * width + Math.floor(x / zoom)];
    const o = (y * width * zoom + x) * 4;
    if (c === clear || c === 255) continue;
    out.set(RGB[c], o);
    out[o + 3] = 255;
  }
  const image = sharp(out, { raw: { width: width * zoom, height: height * zoom, channels: 4 } });
  await (file.endsWith(".png") ? image.png({ palette: true }) : image.webp({ lossless: true, effort: 6 })).toFile(file);
}

/** Nearest palette entry of an exact colour. */
const nearest = (r, g, b) => RGB.reduce((best, c, i) => {
  const d = (c[0] - r) ** 2 + (c[1] - g) ** 2 + (c[2] - b) ** 2;
  return d < best[1] ? [i, d] : best;
}, [0, Infinity])[0];

/** The figure as palette indexes; 255 is clear. */
async function figure() {
  const { width, height } = FIGURE;
  const read = (svg) => sharp(svg).ensureAlpha().raw().toBuffer();
  const [base, tone, ink, detail] = await Promise.all([read(drawings.base), read(drawings.tone), read(drawings.ink), read(drawings.detail)]);
  const parts = Object.values(PARTS);
  const art = new Uint8Array(width * height).fill(255);
  const solid = (i) => base[i * 4 + 3] > 127;
  for (let i = 0; i < width * height; i++) {
    const x = i % width;
    const y = Math.floor(i / width);
    const [colours, edge] = parts[solid(i) ? base[i * 4 + 1] >> 4 : 1];
    // Teal marks are strands: they stay inside the hair.
    const mark = detail[i * 4 + 3] > 127 ? nearest(...detail.subarray(i * 4, i * 4 + 3)) : undefined;
    if (ink[i * 4] < 118) art[i] = at(edge);
    else if (solid(i) && mark !== undefined && (mark !== at("deep") || colours === PARTS.hair[0])) art[i] = mark;
    else if (solid(i)) art[i] = mixed(ramp(colours), tone[i * 4] / 255, x, y);
  }
  // Cold rim from the instrument screens behind: two pixels inside the right-hand silhouette.
  for (let y = 0; y < height; y++) {
    let x = width - 1;
    while (x > 0 && !solid(y * width + x)) x--;
    if (x < 150 || x === width - 1) continue;
    const rim = at(parts[base[(y * width + x) * 4 + 1] >> 4][2]);
    art[y * width + x - 1] = rim;
    if (y % 2) art[y * width + x - 2] = rim;
  }
  return art;
}

/** Copies one picture over another, skipping clear pixels. */
export function paste(target, tw, th, source, sw, sh, dx, dy) {
  for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
    const c = source[y * sw + x];
    if (c !== 255 && x + dx >= 0 && x + dx < tw && y + dy >= 0 && y + dy < th) target[(y + dy) * tw + x + dx] = c;
  }
}

const folder = process.argv[2] ?? path.join(tmpdir(), "pc-98-passes");
const web = path.resolve(here, "../..");
const samples = path.join(web, "public", "sample-img");
const emblems = path.join(web, "emblems", "src", "img");

const scene = await room(folder);
paste(scene, W, H, await figure(), FIGURE.width, FIGURE.height, 174, 0);
const ui = makeUi({ PALETTE, at, mixed, nearest });
const [logo, chart, items, pointer] = await Promise.all([ui.logo(), ui.chart(), ui.items(), ui.pointer()]);

for (const folderOut of [samples, emblems]) {
  await save(scene, W, H, path.join(folderOut, "pc-98-scene.webp"));
  await save(logo.px, logo.width, logo.height, path.join(folderOut, "pc-98-logo.webp"));
}
for (const [name, art] of [["chart", chart], ["trace", ui.trace()], ["items", items], ["pointer", pointer]]) await save(art.px, art.width, art.height, path.join(samples, `pc-98-${name}.webp`));
// Frames are used as border images, which browsers do not all keep sharp: they are saved at their final sizes.
const frame = ui.frame();
for (const zoom of [1, 2]) await save(frame.px, 48, 48, path.join(samples, `pc-98-frame-${zoom}x.png`), zoom);
await save(frame.px, 48, 48, path.join(emblems, "pc-98-frame-2x.png"), 2);
for (const [name, ...colours] of [["steel", "cyan", "deep", "navy"], ["brass", "gold", "ochre", "rust"]]) {
  const art = ui.panel(...colours);
  await save(art.px, 20, 20, path.join(samples, `pc-98-${name}.png`), 2);
  if (name === "brass") await save(art.px, 20, 20, path.join(emblems, `pc-98-${name}.png`), 2);
}
