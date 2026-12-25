// Draws the artwork of the alternative styles and writes it to public/sample-img/ and emblems/src/img/.
// Everything is made for StyleDex by the modules in ./art (hand-written SVG, or small ray tracers), except three
// that start from files already in emblems/src/img/: the punk zine musician and the indie web cat (CC0 photos)
// and the neo-gothic griffin (a public-domain engraving). Uses sharp, which Next.js installs.
//   node scripts/draw-alt-art.mjs [name ...]     (all of them take about 20 seconds)
import { copyFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { pc98City, pc98Portrait } from "./art/pc98.mjs";
import { wiredPortrait } from "./art/wired.mjs";
import { blackletter } from "./art/blackletter.mjs";
import { acidLiquid, chromeWord, magentaLiquid, starSpike, tribalOrnament } from "./art/chrome.mjs";
import { wingedEye } from "./art/cutouts.mjs";
import { metalForm } from "./art/metalheart.mjs";
import { photocopy, tonerDirt } from "./art/photocopy.mjs";
import { profilePicture, topEight } from "./art/scene.mjs";
import { juliaPicture, poolWater, seaDolphin } from "./art/seapunk.mjs";
import { siliconScene } from "./art/silicon.mjs";
import { emptyPlayground } from "./art/weirdcore.mjs";
import { ditherToPalette } from "./art/dither.mjs";

const webRoot = path.resolve(import.meta.dirname, "..");
const sampleDir = path.join(webRoot, "public", "sample-img");
const emblemDir = path.join(webRoot, "emblems", "src", "img");

/** Rasterises an SVG at its own size, one image pixel per art pixel, and dithers it to a short palette. */
async function pixelArt(name, { svg, palette, width, height }) {
  const { data } = await sharp(Buffer.from(svg)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const file = path.join(sampleDir, `${name}.png`);
  await sharp(ditherToPalette(data, width, height, palette), { raw: { width, height, channels: 3 } })
    .png({ palette: true, colours: palette.length, dither: 0, compressionLevel: 9 })
    .toFile(file);
  copyFileSync(file, path.join(emblemDir, `${name}.png`));
  console.log(`art: ${name}.png ${width}x${height}, ${palette.length} colours`);
}

async function still(name, { svg, width }) {
  const file = path.join(sampleDir, `${name}.webp`);
  await sharp(Buffer.from(svg)).resize(width).webp({ quality: 84 }).toFile(file);
  copyFileSync(file, path.join(emblemDir, `${name}.webp`));
  console.log(`art: ${name}.webp ${width}px wide`);
}

/** Writes a rendered picture (raw pixels) as WebP, optionally at a smaller size. */
async function picture(name, { data, width, height, channels = 4 }, { quality = 84, size = width } = {}) {
  const file = path.join(sampleDir, `${name}.webp`);
  await sharp(data, { raw: { width, height, channels } }).resize(size).webp({ quality, alphaQuality: 90 }).toFile(file);
  copyFileSync(file, path.join(emblemDir, `${name}.webp`));
  console.log(`art: ${name}.webp ${size}px wide`);
}

/** Two-tone pictures stay PNG: smaller than WebP, and the dots stay sharp. */
async function twoTone(name, { data, width, height, channels = 4 }) {
  const file = path.join(sampleDir, `${name}.png`);
  await sharp(data, { raw: { width, height, channels } }).png({ palette: true, colours: 4, dither: 0, compressionLevel: 9 }).toFile(file);
  copyFileSync(file, path.join(emblemDir, `${name}.png`));
  console.log(`art: ${name}.png ${width}px wide`);
}

const ART = {
  "pc98-portrait": (name) => pixelArt(name, pc98Portrait()),
  "pc98-city": (name) => pixelArt(name, pc98City()),
  "wired-portrait": (name) => still(name, wiredPortrait()),
  "scene-profile": (name) => still(name, { svg: profilePicture(), width: 480 }),
  "scene-friends": (name) => still(name, { svg: topEight(), width: 1280 }),
  // A bad picture on purpose: small, and compressed until it shows.
  playground: async (name) => picture(name, emptyPlayground(), { quality: 38 }),
  "winged-eye": (name) => still(name, { svg: wingedEye(), width: 300 }),
  "pool-water": async (name) => picture(name, poolWater(), { quality: 70 }),
  "sea-dolphin": async (name) => picture(name, seaDolphin()),
  julia: async (name) => picture(name, juliaPicture()),
  "zine-musician": async (name) =>
    twoTone(name, await photocopy(path.join(emblemDir, "male-musician-stocksnap-NEQHET7SVA.jpg"), { width: 480, height: 560, gain: 1.5, lift: 0.05 })),
  "toner-dirt": async (name) => twoTone(name, tonerDirt()),
  // CC0 photo already used by the dithering emblem, resized for the indie web pinboard.
  "gray-cat": async (name) => {
    await sharp(path.join(emblemDir, "gray-cat-stocksnap-OU5O7ZUVH7.jpg")).resize(560).webp({ quality: 78 }).toFile(path.join(sampleDir, `${name}.webp`));
    console.log(`art: ${name}.webp`);
  },
  griffin: async (name) => {
    await sharp(path.join(emblemDir, "griffin-schongauer-cma-1926-466.jpg")).extract({ left: 40, top: 50, width: 920, height: 1000 }).resize(760).webp({ quality: 80 }).toFile(path.join(sampleDir, `${name}.webp`));
    console.log(`art: ${name}.webp`);
  },
  vigilia: async () => {
    writeFileSync(path.join(webRoot, "samples", "neo-gothic", "lettering.json"), `${JSON.stringify(blackletter("igilia"))}\n`);
    console.log("art: neo-gothic/lettering.json");
  },
  "metal-form": async (name) => picture(name, metalForm()),
  "flux-word": async (name) => picture(name, await chromeWord(), { size: 1200 }),
  "flux-ornament": async (name) => picture(name, await tribalOrnament(), { size: 480 }),
  "flux-star": async (name) => picture(name, await starSpike(), { size: 320 }),
  "acid-liquid": async (name) => picture(name, await acidLiquid(), { size: 720 }),
  "magenta-liquid": async (name) => picture(name, await magentaLiquid(), { size: 720 }),
  "silicon-scene": async (name) => picture(name, siliconScene(), { quality: 86 }),
};

const names = process.argv.slice(2);
for (const name of names.length ? names : Object.keys(ART)) {
  if (!ART[name]) throw new Error(`No artwork called "${name}". Known: ${Object.keys(ART).join(", ")}`);
  await ART[name](name);
}
