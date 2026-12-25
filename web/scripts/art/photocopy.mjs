// Punk zine: a photograph pushed through a bad photocopier (hard contrast, coarse dots, toner specks), and a
// sheet of paper with toner dirt that tiles.
import sharp from "sharp";
import { clamp, noise2 } from "./raster.mjs";

const PAPER = [241, 237, 226];
const INK = [17, 17, 17];

export async function photocopy(file, { width, height, gain = 1.6, lift = 0, position = "centre" }) {
  const gray = await sharp(file).resize(width, height, { position }).greyscale().normalise().toColourspace("b-w").raw().toBuffer();
  const out = Buffer.alloc(width * height * 3);
  const cell = 5;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const tone = clamp((gray[y * width + x] / 255 - 0.5) * gain + 0.5 + lift);
      // Dot screen at 45 degrees, roughened by noise as toner is.
      const u = ((x + y) / cell) * Math.PI;
      const v = ((x - y) / cell) * Math.PI;
      const screen = 0.5 + 0.25 * (Math.cos(u) + Math.cos(v)) + (noise2(x * 0.9, y * 0.9) - 0.5) * 0.35;
      const speck = noise2(x * 0.7 + 90, y * 0.7) > 0.972;
      out.set(tone > screen !== speck ? PAPER : INK, (y * width + x) * 3);
    }
  }
  return { data: out, width, height, channels: 3 };
}

/** Transparent tile of toner specks and a few hairs. */
export function tonerDirt(size = 360) {
  const out = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const patch = noise2(x / 45, y / 45, size / 45);
      const fine = noise2(x, y, size);
      const clump = noise2(x / 3, y / 3, size / 3);
      const dark = fine > 0.992 - patch * 0.035 || clump > 0.975 - patch * 0.025;
      out.set([...INK, dark ? 190 : 0], (y * size + x) * 4);
    }
  }
  return { data: out, width: size, height: size };
}
