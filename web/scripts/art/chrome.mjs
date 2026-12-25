// Acid graphics: shapes cast in liquid metal. A shape is drawn as SVG, bent by slow waves, turned into a height
// map by blurring it, and shaded by where its surface points. The word FLUX and the ornaments are drawn here.
import sharp from "sharp";
import { clamp, hex, mix, noise2, ramp, smoothstep } from "./raster.mjs";

const CHROME = [
  [0, hex("#050505")],
  [0.16, hex("#2a2e38")],
  [0.3, hex("#aab2c0")],
  [0.4, hex("#ffffff")],
  [0.49, hex("#c8ccd4")],
  [0.53, hex("#14161c")],
  [0.62, hex("#4a505e")],
  [0.78, hex("#f2f5fa")],
  [0.9, hex("#8b919c")],
  [1, hex("#ffffff")],
];
const ACID = [
  [0, hex("#0b1400")],
  [0.3, hex("#4f8a00")],
  [0.55, hex("#b6ff00")],
  [0.8, hex("#e6ff8a")],
  [1, hex("#ffffff")],
];
const MAGENTA = [
  [0, hex("#1d0016")],
  [0.35, hex("#8a0f70")],
  [0.6, hex("#ff2bd6")],
  [0.85, hex("#ffb0f0")],
  [1, hex("#ffffff")],
];

const gray = async (buffer, width, height, sigma) => {
  const image = sharp(buffer, { raw: { width, height, channels: 1 } });
  return (sigma ? image.blur(sigma) : image).toColourspace("b-w").raw().toBuffer();
};

/** Casts an SVG silhouette in metal. `bend` is how far, in pixels, the waves push it. */
async function cast({ svg, width, height, bend = 0, tones = CHROME, depth = 1, tint }) {
  const flat = await sharp(Buffer.from(svg)).resize(width, height).extractChannel(3).raw().toBuffer();
  const bent = Buffer.alloc(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const sx = x + bend * (Math.sin(y / 61 + x / 260) + 0.5 * Math.sin(y / 23 + 1));
      const sy = y + bend * (Math.sin(x / 128 + 0.6) * 1.5 + 0.35 * Math.sin(x / 41));
      const ix = Math.floor(sx);
      const iy = Math.floor(sy);
      if (ix < 0 || iy < 0 || ix >= width - 1 || iy >= height - 1) continue;
      const fx = sx - ix;
      const fy = sy - iy;
      const at = iy * width + ix;
      bent[y * width + x] = (flat[at] * (1 - fx) + flat[at + 1] * fx) * (1 - fy) + (flat[at + width] * (1 - fx) + flat[at + width + 1] * fx) * fy;
    }
  }
  const [fine, middle, broad] = await Promise.all([3, 8, 18].map((sigma) => gray(bent, width, height, sigma)));
  const heightAt = (at) => (fine[at] * 0.8 + middle[at] * 1.5 + broad[at] * 2) / 255;
  const out = Buffer.alloc(width * height * 4);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const at = y * width + x;
      if (!bent[at]) continue;
      const nx = (heightAt(at - 1) - heightAt(at + 1)) * 7 * depth;
      const ny = (heightAt(at - width) - heightAt(at + width)) * 7 * depth;
      const flow = noise2(x / 90 + nx, y / 60 + ny) * 0.34;
      const color = ramp(tones, clamp(0.5 - ny * 0.52 + nx * 0.2 + flow - 0.17));
      const edge = smoothstep(0.55, 1.1, Math.hypot(nx, ny));
      const final = tint ? mix(color, tint, edge * 0.55) : color;
      out.set([...final.map((v) => Math.round(clamp(v) * 255)), bent[at]], at * 4);
    }
  }
  return { data: out, width, height };
}

const wrap = (width, height, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" fill="#fff">${body}</svg>`;

/** FLUX: blade-like capitals whose ends run out into spikes. */
export const chromeWord = () =>
  cast({
    width: 1600,
    height: 640,
    bend: 9,
    tint: hex("#b6ff00"),
    svg: wrap(
      1600,
      640,
      `<path d="M118 30 C168 90 180 150 180 210 C250 180 380 150 560 60 C500 150 400 210 290 232 L290 288 C360 282 420 262 490 226 C450 310 370 350 290 356 C290 450 270 540 196 632 C214 520 196 420 188 340 C130 350 80 342 14 300 C80 300 130 288 180 262 C166 180 146 100 118 30Z"/>
       <path d="M560 96 C610 160 640 240 640 330 C640 400 636 440 632 470 C700 478 790 460 890 396 C850 520 740 576 610 566 C560 562 530 556 480 590 C520 520 540 450 540 340 C540 240 556 170 560 96Z"/>
       <path d="M800 40 C856 120 868 200 866 290 C864 400 900 462 960 462 C1024 462 1050 400 1046 290 C1044 190 1060 110 1120 24 C1132 120 1140 200 1140 300 C1140 410 1150 500 1200 600 C1130 580 1096 550 1078 516 C1040 560 996 576 944 574 C830 570 770 480 772 330 C774 220 796 130 800 40Z"/>
       <path d="M1130 60 C1220 100 1290 160 1340 232 C1400 150 1480 80 1590 16 C1540 120 1470 210 1396 300 C1450 400 1520 500 1592 620 C1480 560 1400 480 1338 384 C1270 470 1220 540 1120 612 C1160 510 1220 400 1282 306 C1220 220 1170 150 1130 60Z"/>`,
    ),
  });

/** A neo-tribal ornament: curved blades, mirrored left and right around a spine. */
export const tribalOrnament = () => {
  const half = `<path d="M300 10 C310 90 316 150 304 210 C360 190 420 130 440 40 C470 140 440 230 340 262 C420 262 500 220 580 130 C560 250 470 318 344 306 C400 330 470 334 540 316 C480 380 390 390 320 346 C330 410 324 480 300 590Z"/>`;
  return cast({ width: 600, height: 600, depth: 1.1, svg: wrap(600, 600, `${half}<g transform="matrix(-1 0 0 1 600 0)">${half}</g>`) });
};

/** An eight-point star with long thin rays. */
export const starSpike = () => {
  const points = Array.from({ length: 16 }, (_, i) => {
    const r = i % 2 ? 17 : i % 4 ? 88 : 196;
    const a = (i * Math.PI) / 8;
    return `${200 + r * Math.sin(a)},${200 - r * Math.cos(a)}`;
  }).join(" ");
  return cast({ width: 400, height: 400, depth: 1.4, svg: wrap(400, 400, `<polygon points="${points}"/>`) });
};

const drops = (tones, body) => cast({ width: 900, height: 700, bend: 16, depth: 0.75, tones, svg: wrap(900, 700, body) });
export const acidLiquid = () =>
  drops(ACID, `<path d="M60 380 C40 200 220 90 380 160 C470 200 500 120 620 90 C780 60 880 190 820 320 C780 410 640 380 600 470 C560 560 640 640 540 670 C420 700 400 560 300 550 C180 540 80 520 60 380Z"/><circle cx="780" cy="520" r="62"/><circle cx="170" cy="120" r="40"/>`);
export const magentaLiquid = () =>
  drops(MAGENTA, `<path d="M90 160 C160 40 340 60 400 180 C440 260 560 220 660 260 C820 330 840 540 690 610 C560 660 480 560 440 470 C400 390 300 470 200 410 C90 350 40 250 90 160Z"/><circle cx="640" cy="120" r="52"/><circle cx="250" cy="580" r="70"/>`);
