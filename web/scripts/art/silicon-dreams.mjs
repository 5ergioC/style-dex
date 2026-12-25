// Art of the silicon-dreams sample and emblem. Run from web/:
//   node scripts/art/silicon-dreams.mjs <KronaOne-Regular.ttf> [folder of finished renders]
// The font (Krona One, SIL OFL 1.1, github.com/google/fonts/tree/main/ofl/kronaone) is only read to model the title
// and stays out of the repository. Without the second argument Blender renders everything first (BLENDER_PATH).
import { spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";

const webRoot = path.resolve(import.meta.dirname, "../..");
const sampleDir = path.join(webRoot, "public/sample-img");
const emblemDir = path.join(webRoot, "emblems/src/img");
const [font, finished] = process.argv.slice(2);
if (!font) throw new Error("Pass the path of KronaOne-Regular.ttf");

const renders = finished ?? mkdtempSync(path.join(tmpdir(), "silicon-dreams-"));
if (!finished) {
  const blender = process.env.BLENDER_PATH ?? "C:/Program Files (x86)/Steam/steamapps/common/Blender/blender.exe";
  const script = path.join(import.meta.dirname, "silicon-dreams.py");
  const { status, error } = spawnSync(blender, ["-b", "--factory-startup", "--python-exit-code", "1", "--python", script, "--", renders, path.resolve(font)], { stdio: "inherit" });
  if (error) throw error;
  if (status !== 0) throw new Error(`Blender ended with code ${status}`);
}

const source = (name) => path.join(renders, `${name}.png`);
const target = (name) => path.join(sampleDir, `silicon-dreams-${name}.webp`);
const lossless = { lossless: true, effort: 6 };

/** The site's small generator (samples/random.ts), so the metal is the same on every run. */
const random = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Lays equal cells side by side (or in rows of `columns`) in one sheet. */
async function sheet(cells, width, height, columns = cells.length) {
  return sharp({ create: { width: width * columns, height: height * Math.ceil(cells.length / columns), channels: 4, background: "#0000" } })
    .composite(cells.map((input, i) => ({ input, left: (i % columns) * width, top: Math.floor(i / columns) * height })))
    .png()
    .toBuffer();
}

// Room 1 gets what a screen of the time would give it: 256 colours and dithering.
const landing = await sharp(source("landing")).png({ palette: true, colours: 256, dither: 0.7 }).toBuffer();
await sharp(landing).webp(lossless).toFile(target("landing"));
for (const name of ["corridor", "lagoon", "game"]) await sharp(source(name)).webp({ quality: 68, effort: 6 }).toFile(target(name));

await sharp(source("landing-tall")).resize(480).webp({ quality: 78, effort: 6 }).toFile(target("landing-tall"));

// The palette of room 1 as 32 x 8 cells, sorted by hue and then by light.
const { data, info } = await sharp(landing).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const used = new Map();
for (let i = 0; i < data.length; i += info.channels) used.set((data[i] << 16) | (data[i + 1] << 8) | data[i + 2], [data[i], data[i + 1], data[i + 2]]);
const hue = ([r, g, b]) => {
  const max = Math.max(r, g, b);
  const span = max - Math.min(r, g, b);
  if (span < 18) return -1;
  const turn = max === r ? (g - b) / span : max === g ? 2 + (b - r) / span : 4 + (r - g) / span;
  return Math.floor(((turn + 6) % 6) * 2.5);
};
const light = ([r, g, b]) => 0.3 * r + 0.59 * g + 0.11 * b;
const colors = [...used.values()].sort((a, b) => hue(a) - hue(b) || light(a) - light(b));
while (colors.length < 256) colors.push([0, 0, 0]);
await sharp(Buffer.from(colors.slice(0, 256).flat()), { raw: { width: 32, height: 8, channels: 3 } }).webp(lossless).toFile(target("palette"));

// Brushed metal that repeats in both directions: every row is a sum of waves with whole periods.
const metal = { width: 256, height: 96, tint: [184, 192, 207] };
const next = random(41);
const rows = Array.from({ length: metal.height }, () => ({ level: (next() - 0.5) * 9, waves: Array.from({ length: 4 }, (_, i) => ({ turns: 1 + i + Math.floor(next() * 3), phase: next() * Math.PI * 2, size: 5 / (i + 1) })) }));
const brushed = Buffer.from(
  rows.flatMap(({ level, waves }) =>
    Array.from({ length: metal.width }, (_, x) => {
      const shade = level + waves.reduce((sum, wave) => sum + wave.size * Math.sin((x / metal.width) * wave.turns * Math.PI * 2 + wave.phase), 0);
      return metal.tint.map((channel) => Math.round(Math.min(255, Math.max(0, channel + shade))));
    }).flat(),
  ),
);
await sharp(brushed, { raw: { width: metal.width, height: metal.height, channels: 3 } }).webp({ quality: 85, effort: 6 }).toFile(target("brushed"));

// Wire views are small and shown enlarged, pixel by pixel, in four steps of phosphor green.
const phosphor = ["#000000", "#0f4a2a", "#2fa866", "#5dff9b"].map((hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)));
async function wire(name, width, height) {
  const lines = await sharp(source(name)).resize(width, height).extractChannel(1).raw().toBuffer();
  const pixels = Buffer.from([...lines].flatMap((value) => phosphor[Math.min(3, Math.floor(value / 52))]));
  return sharp(pixels, { raw: { width, height, channels: 3 } }).png().toBuffer();
}
const views = await Promise.all(["landing", "corridor", "lagoon", "game"].map((name) => wire(`${name}-wire`, 400, 250)));
await sharp(await sheet(views, 400, 250, 1)).removeAlpha().webp(lossless).toFile(target("wires"));
const turn = await Promise.all(Array.from({ length: 24 }, (_, i) => wire(`turn-${String(i).padStart(2, "0")}`, 140, 140)));
await sharp(await sheet(turn, 140, 140)).removeAlpha().webp(lossless).toFile(target("turn"));

// The serpent, cut to the part of the wide picture (1000 x 625) that it uses.
await sharp(source("escape")).extract({ left: 607, top: 223, width: 375, height: 357 }).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(target("serpent"));

await sharp(await sheet([1, 2, 3, 4].map((i) => source(`icon-${i}`)), 176, 176)).webp({ quality: 82, effort: 6 }).toFile(target("icons"));
for (const name of ["frame", "panel", "plate", "plate-red", "marble", "keys", "disc", "knob", "mark"]) await sharp(source(name)).webp({ quality: 88, effort: 6 }).toFile(target(name));

// The emblem has a closer view of room 1 and its own serpent; the console parts are shared with the sample.
await sharp(source("emblem")).resize(800, 500).webp({ quality: 88, effort: 6 }).toFile(path.join(emblemDir, "silicon-dreams-room.webp"));
await sharp(source("emblem-escape")).resize(1000, 625).extract({ left: 607, top: 223, width: 375, height: 357 }).webp({ quality: 88, effort: 6 }).toFile(path.join(emblemDir, "silicon-dreams-serpent.webp"));

console.log(`silicon-dreams: art written from ${renders}`);
