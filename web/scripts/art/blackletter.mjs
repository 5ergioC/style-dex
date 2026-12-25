// Neo-gothic: the word "Vigilia" (Latin for a night watch) in textura letters. Each letter is a few strokes of a
// broad pen held at a fixed angle, swept into shapes the way a scribe's nib would make them; no font is used.
const NIB = { x: 0.5, y: -0.42 };

/** The area a nib covers along one straight stroke, always wound the same way so overlaps stay filled. */
function sweep([ax, ay], [bx, by]) {
  const p = [
    [ax - NIB.x, ay - NIB.y],
    [ax + NIB.x, ay + NIB.y],
    [bx + NIB.x, by + NIB.y],
    [bx - NIB.x, by - NIB.y],
  ];
  const area = p.reduce((sum, [x, y], i) => sum + x * p[(i + 1) % 4][1] - p[(i + 1) % 4][0] * y, 0);
  return area < 0 ? p.reverse() : p;
}

const minim = (x, top = 0, bottom = 5) => [
  [[x - 0.45, top + 0.1], [x + 0.25, top + 0.75]],
  [[x, top + 0.55], [x, bottom - 0.5]],
  [[x - 0.2, bottom - 0.75], [x + 0.5, bottom - 0.05]],
];
// Heights in nib widths: 0 is the top of a small letter, 5 the line it stands on.
const LETTERS = {
  i: { width: 1.75, strokes: [...minim(0), [[-0.25, -1.75], [0.2, -1.3]]] },
  l: { width: 1.75, strokes: [[[-0.45, -2.9], [0.1, -2.35]], [[0, -2.7], [0, 4.5]], [[-0.2, 4.25], [0.5, 4.95]]] },
  g: {
    width: 3.65,
    strokes: [
      [[0, 0.65], [0, 4.3]],
      [[0, 0.75], [0.75, 0.1]],
      [[0.6, 0.1], [1.9, 0.75]],
      [[1.9, 0.5], [1.9, 6.2]],
      [[-0.1, 4.15], [0.7, 4.95]],
      [[0.7, 4.9], [1.9, 4.1]],
      [[1.9, 6.1], [1.1, 7]],
      [[1.2, 7], [-0.4, 6.35]],
    ],
  },
  a: {
    width: 3.5,
    strokes: [
      [[-0.1, 1.15], [0.8, 0.15]],
      [[0.7, 0.15], [1.9, 0.8]],
      [[1.9, 0.6], [1.9, 4.5]],
      [[1.7, 4.25], [2.4, 4.95]],
      [[1.9, 2.05], [0.1, 2.75]],
      [[0, 2.7], [0, 4.3]],
      [[-0.1, 4.15], [0.7, 4.95]],
      [[0.7, 4.9], [1.8, 4.2]],
    ],
  },
};

/** SVG path data and size for lowercase letters (only the ones drawn above). */
export function blackletter(text, unit = 20) {
  let x = 0.95;
  const parts = [];
  for (const letter of text) {
    const glyph = LETTERS[letter];
    if (!glyph) throw new Error(`blackletter has no "${letter}"`);
    for (const [a, b] of glyph.strokes) {
      const corners = sweep([a[0] + x, a[1] + 3.6], [b[0] + x, b[1] + 3.6]);
      parts.push(`M${corners.map(([px, py]) => `${Math.round(px * unit)} ${Math.round(py * unit)}`).join("L")}Z`);
    }
    x += glyph.width;
  }
  return { path: parts.join(""), width: Math.round((x - 0.45) * unit), height: Math.round(11.2 * unit) };
}
