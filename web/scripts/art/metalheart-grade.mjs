// Grades the renders of metalheart.py and writes the WebP files of the sample and the emblem.
//   node scripts/art/metalheart-grade.mjs <folder with wide.png, tablet.png, phone.png, slab.png, emblem.png, p1..p5.png>
import path from "node:path";
import sharp from "sharp";

const source = process.argv[2];
if (!source) throw new Error("Usage: node scripts/art/metalheart-grade.mjs <folder with the renders>");
const sampleDir = path.resolve("public/sample-img");
const emblemDir = path.resolve("emblems/src/img");

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Contrast curve, light grain and, when `burst` is given, the zoom blur of the period: highlights dragged out from
 * a centre. `burst` is in fractions of the picture: { x, y, reach, floor }, with `floor` where the shell begins.
 */
async function grade(name, { burst, mono = 0 } = {}) {
  const { data, info } = await sharp(path.join(source, `${name}.png`)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const glow = new Float32Array(w * h);
  if (burst) {
    const hot = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) hot[i] = Math.max(0, (data[i * 3 + 1] - 150) / 105);
    const cx = burst.x * w;
    const cy = burst.y * h;
    const steps = 48;
    for (let y = 0; y < h; y++) {
      const room = 1 - smooth(burst.floor - 0.03, burst.floor + 0.01, y / h);
      if (!room) continue;
      for (let x = 0; x < w; x++) {
        const d = Math.hypot(x - cx, y - cy) / (burst.reach * w);
        if (d > 1.6) continue;
        let sum = 0;
        for (let s = 0; s < steps; s++) {
          const k = 1 - (0.42 * s) / steps;
          sum += hot[Math.round(cy + (y - cy) * k) * w + Math.round(cx + (x - cx) * k)] * (1 - s / steps);
        }
        glow[y * w + x] = (sum / steps) * 1.5 * room * Math.exp(-d * d) * smooth(0, 0.18, d);
      }
    }
  }
  const out = Buffer.alloc(w * h * 3);
  let seed = 11;
  for (let i = 0; i < w * h; i++) {
    seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff;
    const grain = (seed / 0x7fffffff - 0.5) * 0.016;
    const rgb = [data[i * 3] / 255, data[i * 3 + 1] / 255, data[i * 3 + 2] / 255];
    const grey = rgb[0] * 0.3 + rgb[1] * 0.55 + rgb[2] * 0.15;
    const steel = [grey * 0.86, grey * 0.98, grey * 1.18];
    for (let c = 0; c < 3; c++) {
      let v = rgb[c] * (1 - mono) + steel[c] * mono;
      v = v * 0.82 + 0.18 * v * v * (3 - 2 * v) * 1.35;
      v = 1 - (1 - Math.min(1, v)) * (1 - Math.min(1, glow[i] * [0.74, 0.88, 1][c]));
      out[i * 3 + c] = Math.max(0, Math.min(255, (v + grain) * 255));
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 3 } });
}

const save = async (image, file, quality) => {
  const { size } = await image.webp({ quality, effort: 6 }).toFile(file);
  console.log(path.basename(file), `${Math.round(size / 1024)} KB`);
};

await save(await grade("wide", { burst: { x: 0.702, y: 0.272, reach: 0.34, floor: 0.45 } }), path.join(sampleDir, "metalheart-wide.webp"), 74);
await save(await grade("tablet", { burst: { x: 0.63, y: 0.44, reach: 0.4, floor: 0.95 } }), path.join(sampleDir, "metalheart-tablet.webp"), 70);
await save(await grade("phone", { burst: { x: 0.54, y: 0.42, reach: 0.6, floor: 0.95 } }), path.join(sampleDir, "metalheart-phone.webp"), 70);
await save(sharp(path.join(source, "slab.png")), path.join(sampleDir, "metalheart-slab.webp"), 82);
for (const [name, mono] of [["p1", 0], ["p2", 1], ["p3", 1], ["p4", 1], ["p5", 1]]) {
  await save(await grade(name, { mono }), path.join(sampleDir, `metalheart-${name}.webp`), 66);
}
await save(await grade("emblem", { burst: { x: 0.65, y: 0.39, reach: 0.4, floor: 0.8 } }), path.join(emblemDir, "metalheart-form.webp"), 86);
