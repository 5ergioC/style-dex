// Draws the art of the lain-web sample and emblem. Run from web/:
//   node scripts/art/lain-web.mjs [folder of finished renders]
// Without the folder, Blender renders everything first (BLENDER_PATH). The figure is then inked and flattened like a
// painted cel, and every picture is degraded like a taped video signal. The room, the woman and the texts are original.
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { clamp, noise2, smoothstep } from "./raster.mjs";

const webRoot = path.resolve(import.meta.dirname, "../..");
const sampleDir = path.join(webRoot, "public/sample-img");
const emblemDir = path.join(webRoot, "emblems/src/img");
const finished = process.argv[2];
const work = finished ?? mkdtempSync(path.join(tmpdir(), "lain-web-"));

/** The site's small generator (samples/random.ts), so every run draws the same marks. */
const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---------------------------------------------------------------- what the screens show

const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`);
const scan = (w, h) => `<defs><pattern id="s" width="4" height="6" patternUnits="userSpaceOnUse"><path d="M0 0h4v2.4H0z" fill="#000" opacity=".5"/></pattern></defs><path d="M0 0h${w}v${h}H0z" fill="url(#s)"/>`;

async function textures() {
  const next = random(12);
  const rows = (n, x, y, step, color, width) =>
    Array.from({ length: n }, (_, i) => {
      let at = x;
      let out = "";
      const end = x + width * (0.25 + next() * 0.75);
      while (at < end) {
        const w = 8 + next() * 46;
        out += `<path d="M${at} ${y + i * step}h${w}" stroke="${color}" stroke-width="${step * 0.42}"/>`;
        at += w + 9;
      }
      return out;
    }).join("");
  const wave = (y, height, color) => {
    let d = `M0 ${y}`;
    for (let x = 0; x <= 640; x += 3) d += `L${x} ${y + (noise2(x * 0.09, y) - 0.5) * height * (0.15 + 1.6 * Math.exp(-(((x - 390) / 70) ** 2)))}`;
    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="4"/>`;
  };
  const screens = {
    "screen-a": `<rect width="640" height="480" fill="#4aa9c9"/><rect width="640" height="480" fill="url(#g)"/><rect x="30" y="26" width="400" height="320" fill="#06222e"/><rect x="30" y="26" width="400" height="26" fill="#d8f4ff"/>${rows(13, 48, 78, 20, "#bfefff", 350)}<rect x="330" y="230" width="280" height="210" fill="#d8f4ff"/><rect x="340" y="262" width="260" height="168" fill="#0a3242"/>${rows(6, 356, 286, 22, "#8fdcff", 220)}`,
    "screen-b": `<rect width="640" height="480" fill="#041318"/>${rows(20, 30, 32, 22, "#5fd0e6", 540)}`,
    "screen-c": `<rect width="640" height="480" fill="#050a1c"/><path d="M0 120h640M0 240h640M0 360h640M128 0v480M256 0v480M384 0v480M512 0v480" stroke="#26407c" stroke-width="3"/>${wave(170, 150, "#9adfff")}${wave(330, 210, "#c96a86")}`,
    "screen-d": `<rect width="640" height="480" fill="#1d0a14"/>${rows(9, 60, 70, 40, "#d0607e", 480)}`,
    "screen-e": `<rect width="640" height="480" fill="#0a1626"/><circle cx="320" cy="240" r="170" fill="none" stroke="#7fb8ff" stroke-width="10" stroke-dasharray="14 75"/><path d="M320 240L393 293M320 240L463 193" stroke="#a8d0ff" stroke-width="14" stroke-linecap="round"/>`,
  };
  const shade = `<defs><radialGradient id="g"><stop offset="0" stop-color="#e8fbff" stop-opacity=".55"/><stop offset="1" stop-color="#1b5f7c" stop-opacity=".5"/></radialGradient></defs>`;
  for (const [name, body] of Object.entries(screens)) await sharp(svg(640, 480, shade + body + scan(640, 480))).png().toFile(path.join(work, `${name}.png`));

  // Sky over a town at night: low cloud lit from below, wine near the roofs and navy above.
  const w = 640;
  const h = 480;
  const sky = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const t = 1 - y / h;
      let cloud = 0;
      for (let o = 0, a = 0.5, f = 0.006; o < 5; o++, a /= 2, f *= 2.1) cloud += a * noise2(x * f + 7, y * f * 2.6 + 3);
      const low = smoothstep(0.55, 0.22, t);
      const light = 0.35 + 0.9 * smoothstep(0.35, 0.75, cloud);
      const rgb = [0.05 + 0.34 * low, 0.1 + 0.1 * low, 0.24 + 0.1 * low];
      rgb.forEach((v, c) => (sky[(y * w + x) * 3 + c] = clamp(v * light) * 255));
    }
  await sharp(sky, { raw: { width: w, height: h, channels: 3 } }).png().toFile(path.join(work, "sky.png"));
}

// ---------------------------------------------------------------- pictures as arrays

async function load(name) {
  const { data, info } = await sharp(path.join(work, `${name}.png`)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data: Float32Array.from(data, (v) => v / 255), w: info.width, h: info.height };
}
const image = ({ data, w, h }) => sharp(Buffer.from(Uint8Array.from(data, (v) => clamp(v) * 255)), { raw: { width: w, height: h, channels: 3 } });

/**
 * Paints the figure like an animation cel: the light on each material falls into flat steps, and ink runs where
 * locks of hair and clothes meet. The room behind stays a soft painted background.
 */
function cel(beauty, lines) {
  const { w, h } = beauty;
  const out = Float32Array.from(beauty.data);
  // Paint per material (hair, clothes, skin, things): shadow, half light, light, rim.
  const paints = {
    hair: ["#0b0916", "#231d3a", "#55507f", "#b9e6f5"],
    cloth: ["#090b16", "#161b34", "#2f4872", "#9bdcf0"],
    skin: ["#1a1020", "#4a3247", "#a98c98", "#f0fbff"],
    phones: ["#12060c", "#3a1522", "#7a2f4a", "#ffc4d0"],
    thing: ["#050508", "#12131c", "#33405a", "#c6f1fb"],
  };
  const steps = { hair: [0.014, 0.05, 0.15], cloth: [0.04, 0.15, 0.36], skin: [0.05, 0.15, 0.42], phones: [0.004, 0.012, 0.05], thing: [0.03, 0.1, 0.32] };
  const color = Object.fromEntries(Object.entries(paints).map(([k, list]) => [k, list.map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255))]));
  const kind = (i) => (lines.data[i + 1] < 0.35 ? "hair" : lines.data[i + 1] < 0.65 ? "cloth" : lines.data[i + 1] < 0.9 ? "skin" : lines.data[i + 1] < 0.97 ? "thing" : "phones");
  const inside = (x, y) => x >= 0 && y >= 0 && x < w && y < h && lines.data[(y * w + x) * 3 + 2] > 0.5;
  const luma = (x, y) => {
    // A small average inside the figure keeps the edges of the flat tones clean.
    let sum = 0;
    let n = 0;
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++)
        if (inside(x + dx, y + dy)) {
          const i = ((y + dy) * w + x + dx) * 3;
          sum += 0.25 * beauty.data[i] + 0.5 * beauty.data[i + 1] + 0.25 * beauty.data[i + 2];
          n++;
        }
    return sum / n;
  };
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (!inside(x, y)) continue;
      const i = (y * w + x) * 3;
      const k = kind(i);
      const v = luma(x, y);
      let tone = color[k][0];
      steps[k].forEach((edge, s) => {
        const t = smoothstep(edge * 0.94, edge * 1.06, v);
        tone = tone.map((c, n) => c + (color[k][s + 1][n] - c) * t);
      });
      let ink = 0;
      for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [-1, 1]]) {
        const j = ((y + dy) * w + x + dx) * 3;
        if (!inside(x + dx, y + dy)) ink = Math.max(ink, 0.5);
        else if (Math.abs(lines.data[i] - lines.data[j]) > 0.02 || Math.abs(lines.data[i + 1] - lines.data[j + 1]) > 0.1) ink = Math.max(ink, k === "hair" ? 0.7 : 0.9);
      }
      for (let c = 0; c < 3; c++) out[i + c] = tone[c] * (1 - ink) + [0.012, 0.01, 0.03][c] * ink;
    }
  return { data: out, w, h };
}

/**
 * Taped video: brightness keeps its detail and rings a little at edges, colour is smeared sideways and late, red and
 * blue sit apart, black is lifted towards blue, and grain moves in short horizontal dashes.
 */
function tape(picture, { gain = 1.2, gamma = 0.9, smear = 9, split = 2, grain = 0.05, saturation = 0.8, seed = 5, tracking = [] } = {}) {
  const { data, w, h } = picture;
  const next = random(seed);
  const out = new Float32Array(data.length);
  const lum = new Float32Array(w);
  const cb = new Float32Array(w);
  const cr = new Float32Array(w);
  for (let y = 0; y < h; y++) {
    const slip = Math.round((noise2(y * 0.05, seed) - 0.5) * 1.6 + tracking.reduce((sum, [at, size, shift]) => sum + (Math.abs(y / h - at) < size ? shift * (0.4 + noise2(y * 0.6, 1)) : 0), 0));
    for (let x = 0; x < w; x++) {
      const i = (y * w + clamp(x + slip, 0, w - 1)) * 3;
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]].map((v) => clamp(v * gain) ** gamma);
      lum[x] = 0.299 * r + 0.587 * g + 0.114 * b;
      cb[x] = b - lum[x];
      cr[x] = r - lum[x];
    }
    let hiss = 0;
    let u = cb[0];
    let v = cr[0];
    for (let x = 0; x < w; x++) {
      const at = (a, k) => a[clamp(k, 0, w - 1)];
      u += (at(cb, x) - u) / smear;
      v += (at(cr, x) - v) / smear;
      if (x % 3 === 0) hiss = hiss * 0.55 + (next() - 0.5) * grain * 1.6;
      const sharpen = (k) => at(lum, k) + 0.45 * (at(lum, k) - (at(lum, k - 3) + at(lum, k + 3)) / 2);
      const o = (y * w + x) * 3;
      const [yr, yg, yb] = [sharpen(x + split), sharpen(x), sharpen(x - split)];
      const vv = v * saturation;
      const uu = u * saturation;
      out[o] = yr + vv + hiss;
      out[o + 1] = yg - 0.51 * vv - 0.19 * uu + hiss;
      out[o + 2] = yb + uu + hiss + 0.018;
    }
  }
  return { data: out, w, h };
}

async function reduce(picture, factor) {
  const { w, h } = picture;
  const size = { width: Math.round(w / factor), height: Math.round(h / factor) };
  const data = await image(picture).resize({ ...size, kernel: "lanczos3" }).raw().toBuffer();
  return { data: Float32Array.from(data, (v) => v / 255), w: size.width, h: size.height };
}

// ---------------------------------------------------------------- run

await textures();
if (!finished) {
  const blender = process.env.BLENDER_PATH ?? "C:/Program Files (x86)/Steam/steamapps/common/Blender/blender.exe";
  const { status, error } = spawnSync(blender, ["-b", "--factory-startup", "--python-exit-code", "1", "--python", path.join(import.meta.dirname, "lain-web.py"), "--", work, "2"], { stdio: "inherit" });
  if (error) throw error;
  if (status !== 0) throw new Error(`Blender ended with code ${status}`);
}

const has = (name) => existsSync(path.join(work, `${name}.png`));
const grade = async (name, width, quality, options) => {
  if (!has(name)) return;
  const picture = await load(name);
  await save(tape(await reduce(picture, picture.w / width), options), path.join(sampleDir, `lain-web-${name}.webp`), quality);
};
const save = (picture, file, quality) => image(picture).webp({ quality, effort: 6 }).toFile(file);
if (has("room")) {
  const inked = cel(await load("room"), await load("room-lines"));
  await save(tape(await reduce(inked, inked.w / 1200), { gain: 1.7, gamma: 0.8, tracking: [[0.93, 0.006, 9]] }), path.join(sampleDir, "lain-web-room.webp"), 62);

  // The emblem is seen small: a closer crop of the woman and her screens, graded brighter.
  const crop = { left: 460, top: 470, width: 1440, height: 900 };
  const { data } = await image(inked).extract(crop).raw().toBuffer({ resolveWithObject: true });
  const close = await reduce({ data: Float32Array.from(data, (v) => v / 255), w: crop.width, h: crop.height }, 1.5);
  await save(tape(close, { gain: 1.9, gamma: 0.76, split: 3 }), path.join(emblemDir, "lain-web-room.webp"), 80);
}

await grade("window", 480, 60, { gain: 1.9, gamma: 0.78, saturation: 0.95, seed: 8 });
await grade("node", 480, 60, { gain: 2, gamma: 0.76, seed: 9 });

// Four stills of the same corner in one strip.
if (has("frame-1")) {
  const cell = { w: 336, h: 252 };
  const stills = [];
  for (let i = 0; i < 4; i++) {
    const picture = await load(`frame-${i + 1}`);
    const still = tape(await reduce(picture, picture.w / cell.w), { gain: 1.3, gamma: 0.85, saturation: 0.3, grain: 0.06, smear: 6, seed: 20 + i });
    stills.push({ input: await image(still).png().toBuffer(), left: i * cell.w, top: 0 });
  }
  await sharp({ create: { width: cell.w * 4, height: cell.h, channels: 3, background: "#000" } }).composite(stills).webp({ quality: 58, effort: 6 }).toFile(path.join(sampleDir, "lain-web-frames.webp"));
}

// A memory listing whose bright bytes stand up as somebody in a doorway.
{
  const next = random(412);
  const [columns, rows, dx, dy] = [22, 40, 21, 14];
  const [w, h] = [columns * dx + 18, rows * dy + 14];
  const oval = (x, y, cx, cy, rx, ry) => smoothstep(1.25, 0.75, Math.hypot((x - cx) / rx, (y - cy) / ry));
  const somebody = (x, y) => Math.max(oval(x, y, 0.52, 0.27, 0.085, 0.09), oval(x, y, 0.52, 0.5, 0.15, 0.17), oval(x, y, 0.51, 0.76, 0.12, 0.27), oval(x, y, 0.64, 0.56, 0.045, 0.16));
  let body = "";
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < columns; c++) {
      const light = somebody(c / columns, r / rows);
      const byte = light > 0.35 ? 160 + Math.floor(next() * 95) : next() < 0.72 ? 0 : Math.floor(next() * 90);
      const tone = light > 0.7 ? "#e9d9b8" : light > 0.35 ? "#8f8aa8" : byte ? "#5a3247" : "#262a4c";
      body += `<text x="${10 + c * dx}" y="${17 + r * dy}" fill="${tone}">${byte.toString(16).padStart(2, "0")}</text>`;
    }
  await sharp(svg(w, h, `<rect width="${w}" height="${h}" fill="#000"/><g font-family="Courier New, monospace" font-size="13" font-weight="700">${body}</g>`)).webp({ quality: 70, effort: 6 }).toFile(path.join(sampleDir, "lain-web-dump.webp"));
}
