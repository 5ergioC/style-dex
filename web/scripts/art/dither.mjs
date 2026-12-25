// Ordered dithering to a fixed palette, in the manner of hand-placed PC-98 tone: each colour becomes a mix of
// two palette colours in quarter steps, so tones show as regular checker and dot patterns, not as noise.
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];
const STEPS = 4;
/** Penalty for mixing two colours that are far apart: it keeps the patterns calm. */
const CONTRAST_COST = 0.06;

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const distance = (a, b) => 0.3 * (a[0] - b[0]) ** 2 + 0.59 * (a[1] - b[1]) ** 2 + 0.11 * (a[2] - b[2]) ** 2;

export function ditherToPalette(data, width, height, hexPalette) {
  const palette = hexPalette.map(rgb);
  const cache = new Map();

  const mixFor = (color) => {
    const key = (color[0] << 16) | (color[1] << 8) | color[2];
    const known = cache.get(key);
    if (known) return known;
    let best = null;
    for (const a of palette) {
      for (const b of palette) {
        for (let step = 0; step <= STEPS / 2; step++) {
          const share = step / STEPS;
          const mixed = a.map((v, i) => v + (b[i] - v) * share);
          const cost = distance(mixed, color) + (step ? distance(a, b) * CONTRAST_COST : 0);
          if (!best || cost < best.cost) best = { a, b, share, cost };
        }
      }
    }
    cache.set(key, best);
    return best;
  };

  const out = Buffer.alloc(width * height * 3);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const at = (y * width + x) * 3;
      const { a, b, share } = mixFor([data[at], data[at + 1], data[at + 2]]);
      out.set((BAYER[y % 4][x % 4] + 0.5) / 16 < share ? b : a, at);
    }
  }
  return out;
}
