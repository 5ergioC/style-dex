// Draws the sea chart and the moon of the terminal-ui sample as braille text, one string per row and layer:
//   node scripts/art/terminal-ui.mjs          writes samples/terminal-ui/chart.ts and the emblem's drawing
//   node scripts/art/terminal-ui.mjs out.png  also writes a preview, for looking only
// The islands are invented. Relief is a noise height field lit from the north-west and dithered to dots.
import { writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { clamp, noise2, smoothstep } from "./raster.mjs";

const COLS = 92;
const ROWS = 22;
const W = COLS * 2;
const H = ROWS * 4;
/** Dots are 4.5px apart across and 5px down, so heights are stretched to keep shapes round. */
const DOT_ASPECT = 5 / 4.5;

/** Bit of each dot in a braille cell, by [row][column]. */
const BRAILLE = [[0x01, 0x08], [0x02, 0x10], [0x04, 0x20], [0x40, 0x80]];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const fbm = (x, y, octaves = 5) => {
  let sum = 0;
  let amplitude = 0.5;
  for (let i = 0; i < octaves; i++) {
    sum += amplitude * noise2(x + i * 17.3, y + i * 9.1);
    x *= 2.03;
    y *= 2.03;
    amplitude *= 0.5;
  }
  return sum;
};

// x, y, radius across, radius down, turn, height. Negative heights cut bays.
const MASSES = [
  [40, 47, 25, 33, 0.35, 1.15], // Hesk
  [27, 27, 13, 15, -0.5, 0.8],
  [66, 49, 11, 7, 0.1, -1.1], // Hesk Quay's bay
  [22, 62, 7, 9, 0.6, -0.8],
  [98, 19, 8, 6.5, 0.3, 0.75], // Little Gannet
  [107, 25, 3, 3, 0, 0.5],
  [71, 10, 13, 5, -0.35, 0.7], // Tarrow
  [87, 73, 11, 8, 0.5, 0.85], // Mewstane
  [74, 80, 3, 3, 0, 0.45],
  [8, 7, 7, 5, 0, 0.6],
  [5, 84, 13, 7, 0.4, 0.75],
  [181, 2, 48, 25, 0.12, 1.25], // the mainland
  [152, 22, 9, 10, 0.2, -0.7],
  [128, 27, 4, 3, 0, 0.5],
  [120, 78, 16, 14, 0, 0.8],
];

function height(x, y) {
  const wx = x + (fbm(x / 13, y / 13) - 0.5) * 15 + (fbm(x / 5, y / 5 + 60) - 0.5) * 9;
  const wy = y + (fbm(x / 13 + 40, y / 13 + 9) - 0.5) * 13 + (fbm(x / 5 + 20, y / 5) - 0.5) * 8;
  let land = -1;
  let cut = 0;
  for (const [cx, cy, rx, ry, turn, top] of MASSES) {
    const dx = wx - cx;
    const dy = (wy - cy) * DOT_ASPECT;
    const u = (dx * Math.cos(turn) + dy * Math.sin(turn)) / rx;
    const v = (-dx * Math.sin(turn) + dy * Math.cos(turn)) / (ry * DOT_ASPECT);
    const d = Math.hypot(u, v);
    if (top < 0) cut = Math.min(cut, top * smoothstep(1.25, 0.2, d));
    else land = Math.max(land, top * (1 - d));
  }
  const ridge = 1 - Math.abs(fbm(x / 17 + 5, y / 17 + 3) * 2 - 0.97) * 2.4;
  return land + cut + (land > 0 ? land * ridge * 0.9 : 0) + (fbm(x / 6, y / 6) - 0.48) * 0.12;
}

const grid = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => height(x, y)));
const at = (x, y) => grid[clamp(y, 0, H - 1)][clamp(x, 0, W - 1)];
const bayer = (x, y) => BAYER[(y % 4) * 4 + (x % 4)];
const edge = (x, y, level) => at(x, y) > level && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([i, j]) => at(x + i, y + j) <= level);

function land(x, y) {
  if (at(x, y) <= 0) return false;
  if (edge(x, y, 0)) return true;
  const slope = (at(x + 1, y) - at(x - 1, y)) * 1.1 + (at(x, y + 1) - at(x, y - 1)) * 1.3;
  const light = 0.3 + slope * 2.1 + at(x, y) * 0.1;
  return light > bayer(x, y);
}

function water(x, y) {
  const h = at(x, y);
  if (h > 0) return false;
  if (edge(x, y, -0.17)) return true;
  return edge(x, y, -0.42) && (x + y) % 2 === 0;
}

/** The ferry's course from Hesk Quay to the mainland, dashed. */
const COURSE = [[62, 48], [84, 40], [112, 36], [146, 37], [163, 27]];
function course(x, y) {
  if (at(x, y) > -0.05) return false;
  for (let i = 1; i < COURSE.length; i++) {
    const [ax, ay] = COURSE[i - 1];
    const [bx, by] = COURSE[i];
    if (x >= ax && x < bx) return Math.round(ay + ((by - ay) * (x - ax)) / (bx - ax)) === y && x % 6 < 4;
  }
  return false;
}

const pack = (cols, rows, lit) =>
  Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      let bits = 0;
      for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) if (lit(c * 2 + i, r * 4 + j)) bits |= BRAILLE[j][i];
      return bits ? String.fromCodePoint(0x2800 + bits) : " ";
    }).join(""),
  );

// A terminal cell has one colour: where a cell holds land, its water dots are dropped.
const landRows = pack(COLS, ROWS, land);
const free = (rows, ...taken) => rows.map((row, r) => [...row].map((c, i) => (taken.every((layer) => layer[r][i] === " ") ? c : " ")).join(""));
const courseRows = free(pack(COLS, ROWS, course), landRows);
const waterRows = free(pack(COLS, ROWS, water), landRows, courseRows);

const MOON_COLS = 9;
const MOON_ROWS = 4;
const moonRows = pack(MOON_COLS, MOON_ROWS, (x, y) => {
  const u = (x - 8.5) / 8.4;
  const v = ((y - 7.5) / 8.4) * DOT_ASPECT;
  const d = Math.hypot(u, v);
  if (d > 1) return false;
  const seas = fbm(u * 1.9 + 7, v * 1.9 + 2.5, 3);
  return d > 0.86 || seas < 0.49 || (x + y) % 2 === 0;
});

const literal = (rows) => `[\n${rows.map((r) => `  ${JSON.stringify(r)},`).join("\n")}\n]`;
writeFileSync(
  path.resolve("samples/terminal-ui/chart.ts"),
  `// Generated by scripts/art/terminal-ui.mjs. Edit the script, not this file.\nexport const LAND = ${literal(landRows)};\n\nexport const WATER = ${literal(waterRows)};\n\nexport const COURSE = ${literal(courseRows)};\n\nexport const MOON = ${literal(moonRows)};\n`,
);

/** The emblem's drawing: part of the chart above a day of tide, in 16 by 32 pixel cells. */
const CELL = [16, 32];
const EMBLEM = [60, 13];
const emblemDots = (rows, colour) => {
  let d = "";
  rows.slice(0, EMBLEM[1]).forEach((row, r) =>
    [...row].slice(0, EMBLEM[0]).forEach((ch, c) => {
      const bits = ch === " " ? 0 : ch.codePointAt(0) - 0x2800;
      BRAILLE.forEach((pair, j) => pair.forEach((bit, i) => bits & bit && (d += `M${(c * 2 + i + 0.5) * 8} ${(r * 4 + j + 0.5) * 8}h0`)));
    }),
  );
  return `<path d="${d}" stroke="${colour}" stroke-width="5.6" stroke-linecap="round"/>`;
};
const TIDE_TOP = 13;
const TIDE_ROWS = 5;
const tide = Array.from({ length: EMBLEM[0] }, (_, c) => {
  const eighths = Math.round((0.54 + 0.42 * Math.cos((2 * Math.PI * (c - 47)) / 29.8) + 0.03 * Math.cos((Math.PI * (c - 47)) / 29.8)) * TIDE_ROWS * 8);
  const bar = (from, to, colour) => (to > from ? `<path d="M${c * CELL[0]} ${(TIDE_TOP + TIDE_ROWS) * CELL[1] - to * 4}h${CELL[0]}v${(to - from) * 4}h-${CELL[0]}z" fill="${colour}"/>` : "");
  const quay = 34;
  return bar(0, Math.min(eighths, quay), c < 32 ? "#6faae0" : "#31577c") + bar(quay, eighths, "#f286b2");
}).join("");
writeFileSync(
  path.resolve("emblems/src/img/terminal-ui-screen.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="576" fill="none" shape-rendering="auto">${emblemDots(waterRows, "#4d86b8")}${emblemDots(landRows, "#ecd08f")}${emblemDots(courseRows, "#f286b2")}<g shape-rendering="crispEdges">${tide}</g></svg>\n`,
);

const preview = process.argv[2];
if (preview) {
  const dots = [];
  const plot = (rows, colour) =>
    rows.forEach((row, r) =>
      [...row].forEach((ch, c) => {
        const bits = ch === " " ? 0 : ch.codePointAt(0) - 0x2800;
        BRAILLE.forEach((pair, j) => pair.forEach((bit, i) => bits & bit && dots.push(`<circle cx="${(c * 2 + i + 0.5) * 9}" cy="${(r * 4 + j + 0.5) * 10}" r="2.8" fill="${colour}"/>`)));
      }),
    );
  plot(landRows, "#ecd08f");
  plot(waterRows, "#5b93c9");
  plot(courseRows, "#ee7fae");
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * 9}" height="${H * 10}"><rect width="100%" height="100%" fill="#111"/>${dots.join("")}</svg>`)).png().toFile(preview);
}
