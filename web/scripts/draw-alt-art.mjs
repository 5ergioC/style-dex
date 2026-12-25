// Draws the original artwork of the alternative styles (PC-98 portrait and night city, Lain web portrait)
// and writes it to public/sample-img/ and emblems/src/img/. Everything is drawn here for StyleDex: shapes are
// SVG written by hand below, then rasterised with sharp (installed by Next.js). Nothing is traced or sampled.
//   node scripts/draw-alt-art.mjs
import { copyFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { pc98City, pc98Portrait } from "./art/pc98.mjs";
import { wiredPortrait } from "./art/wired.mjs";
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

await pixelArt("pc98-portrait", pc98Portrait());
await pixelArt("pc98-city", pc98City());
await still("wired-portrait", wiredPortrait());
