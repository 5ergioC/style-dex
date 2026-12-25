// PC-98 art: "Nao", a rain courier with a headset, and the city she works in. Original character and place.
const INK = "#0a0a1f";
const PALETTE = [
  INK, "#171c4a", "#1f3a8a", "#3f6ad0", "#3fe0d0", "#b4f5ee", "#f4f4ff", "#ff2e63",
  "#a81c5a", "#54184f", "#ffe08a", "#e8955c", "#ffdcc8", "#f0a596", "#93486a", "#2a1238",
];

/** One anime eye. `side` is 1 for the eye on the right of the picture, -1 for the left one. */
function eye(cx, cy, side) {
  const x = (v) => cx + v * side;
  return `
    <path d="M${x(-14)} ${cy - 3} Q${x(-6)} ${cy - 13} ${x(5)} ${cy - 12} Q${x(13)} ${cy - 9} ${x(14)} ${cy + 1} Q${x(10)} ${cy + 11} ${x(0)} ${cy + 12} Q${x(-9)} ${cy + 11} ${x(-14)} ${cy - 3}Z" fill="#f4f4ff"/>
    <ellipse cx="${x(0)}" cy="${cy}" rx="9" ry="12" fill="#1f3a8a"/>
    <path d="M${x(-8)} ${cy + 3} Q${x(0)} ${cy + 15} ${x(8)} ${cy + 3} Q${x(0)} ${cy + 7} ${x(-8)} ${cy + 3}Z" fill="#3fe0d0"/>
    <ellipse cx="${x(0)}" cy="${cy - 1}" rx="4" ry="6" fill="${INK}"/>
    <rect x="${cx - 6}" y="${cy - 8}" width="5" height="6" fill="#f4f4ff"/>
    <rect x="${cx + 3}" y="${cy + 4}" width="3" height="3" fill="#f4f4ff"/>
    <path d="M${x(-15)} ${cy - 1} Q${x(-7)} ${cy - 14} ${x(5)} ${cy - 13} Q${x(14)} ${cy - 11} ${x(19)} ${cy - 3} L${x(15)} ${cy - 2} L${x(16)} ${cy + 3} Q${x(11)} ${cy - 8} ${x(3)} ${cy - 9} Q${x(-6)} ${cy - 9} ${x(-15)} ${cy - 1}Z" fill="${INK}"/>
    <path d="M${x(-4)} ${cy + 13} Q${x(4)} ${cy + 14} ${x(10)} ${cy + 9}" fill="none" stroke="#93486a" stroke-width="1.5"/>
    <path d="M${x(-9)} ${cy - 17} Q${x(3)} ${cy - 20} ${x(13)} ${cy - 14}" fill="none" stroke="#93486a" stroke-width="1.5"/>
    <path d="M${x(-12)} ${cy - 25} Q${x(2)} ${cy - 31} ${x(17)} ${cy - 23}" fill="none" stroke="#171c4a" stroke-width="2.5"/>`;
}

export function pc98Portrait() {
  const width = 144;
  const height = 176;
  const rain = Array.from({ length: 26 }, (_, i) => {
    const x = (i * 53) % 250;
    const y = (i * 89) % 260;
    return `<path d="M${x} ${y} l-5 20" stroke="#3f6ad0" stroke-width="1.7"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 240 293" shape-rendering="crispEdges">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${INK}"/><stop offset=".55" stop-color="#1f3a8a"/><stop offset="1" stop-color="#a81c5a"/></linearGradient>
    <linearGradient id="hair" x1="0" y1="0" x2="1" y2=".5"><stop offset="0" stop-color="#1f3a8a"/><stop offset=".45" stop-color="#171c4a"/><stop offset="1" stop-color="${INK}"/></linearGradient>
    <linearGradient id="coat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff2e63"/><stop offset=".5" stop-color="#e02a60"/><stop offset="1" stop-color="#54184f"/></linearGradient>
    <linearGradient id="face" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffdcc8"/><stop offset=".62" stop-color="#ffdcc8"/><stop offset="1" stop-color="#f0a596"/></linearGradient>
  </defs>
  <rect width="240" height="293" fill="url(#bg)"/>
  <g fill="${INK}"><rect x="0" y="120" width="34" height="173"/><rect x="200" y="96" width="40" height="197"/><rect x="30" y="160" width="20" height="133"/></g>
  <g fill="#ffe08a"><rect x="8" y="132" width="5" height="5"/><rect x="18" y="132" width="5" height="5"/><rect x="8" y="148" width="5" height="5"/><rect x="18" y="164" width="5" height="5"/><rect x="210" y="110" width="5" height="5"/><rect x="222" y="126" width="5" height="5"/><rect x="210" y="142" width="5" height="5"/><rect x="222" y="158" width="5" height="5"/></g>
  ${rain}
  <!-- back of the hair: a blunt bob, longer on one side -->
  <path d="M120 30 C70 26 46 62 46 112 C46 150 42 178 34 200 C50 206 66 204 78 196 L166 192 C176 198 190 196 200 186 C194 168 194 146 194 112 C194 62 170 28 120 30Z" fill="${INK}"/>
  <path d="M50 118 C48 154 46 176 38 197 C50 202 62 200 72 193 C62 172 60 142 62 116Z" fill="#1f3a8a"/>
  <!-- neck and shirt -->
  <path d="M100 184 L100 228 L142 228 L142 182Z" fill="#f0a596"/>
  <path d="M100 196 Q122 214 142 192 L142 204 Q124 222 100 208Z" fill="#93486a"/>
  <path d="M92 222 L121 250 L150 222 L160 293 L82 293Z" fill="#171c4a"/>
  <!-- raincoat: hood folded behind, tall collar, zip and reflective tape -->
  <path d="M60 232 C70 208 90 206 102 210 L98 236 L121 293 L4 293 C8 256 30 242 60 232Z" fill="url(#coat)"/>
  <path d="M182 230 C172 206 152 204 140 208 L145 236 L121 293 L236 293 C232 256 212 240 182 230Z" fill="url(#coat)"/>
  <path d="M102 210 C84 204 66 212 58 234 C72 224 88 224 98 238Z" fill="#ffdcc8" fill-opacity="0"/>
  <path d="M102 209 L88 218 L108 268 L121 293 L98 236Z M140 207 L156 217 L134 268 L121 293 L145 236Z" fill="#a81c5a"/>
  <path d="M60 233 C40 244 30 262 28 293 M182 231 C204 242 212 262 214 293" fill="none" stroke="#54184f" stroke-width="2.5"/>
  <path d="M33 262 L72 254 L74 266 L31 275Z M170 254 L209 261 L212 274 L168 266Z" fill="#b4f5ee"/>
  <!-- face: narrow jaw, soft shadow under the fringe -->
  <path d="M70 104 C68 140 74 162 92 180 Q110 198 121 199 Q134 197 150 180 C167 162 173 138 171 104 C168 70 74 70 70 104Z" fill="url(#face)"/>
  <path d="M71 104 Q120 128 170 104 L170 92 L71 92Z" fill="#f0a596"/>
  <path d="M121 199 Q134 197 150 180 C167 162 173 138 171 104 L165 118 C164 146 154 172 121 199Z" fill="#f0a596"/>
  ${eye(95, 143, -1)}
  ${eye(147, 143, 1)}
  <path d="M78 164 l10 0 M82 168 l10 0 M150 164 l10 0 M148 168 l10 0" stroke="#ff2e63" stroke-width="1.7"/>
  <path d="M121 158 l3 7 l-4 1" fill="none" stroke="#93486a" stroke-width="1.7"/>
  <path d="M112 180 Q122 186 133 178" fill="none" stroke="#a81c5a" stroke-width="2.2"/>
  <path d="M117 187 l9 0" stroke="#f0a596" stroke-width="1.7"/>
  <!-- fringe: side-swept, four locks, and the two locks beside the face -->
  <path d="M120 28 C74 26 50 60 50 108 C50 132 56 152 60 176 C68 160 70 142 70 124 C78 116 84 108 88 98 C86 110 86 118 84 126 C98 118 108 106 114 92 C116 106 114 116 112 124 C126 116 134 104 138 90 C144 102 148 112 160 120 C158 112 158 106 158 100 C166 110 170 118 172 128 C172 146 176 160 184 172 C190 154 192 132 192 110 C192 60 166 28 120 28Z" fill="url(#hair)"/>
  <path d="M74 66 C64 82 60 98 60 116 C66 96 78 80 96 70 C110 62 128 60 146 66 C130 50 92 48 74 66Z" fill="#3fe0d0"/>
  <path d="M80 72 C72 82 68 92 66 102 C76 86 88 78 102 73 C112 70 126 69 136 70 C120 58 94 58 80 72Z" fill="#b4f5ee"/>
  <path d="M88 98 C92 84 102 76 112 74 M138 90 C140 82 146 78 150 78 M114 92 C116 84 122 78 128 76" fill="none" stroke="#3f6ad0" stroke-width="1.7"/>
  <!-- headset: band, ear cup, microphone -->
  <path d="M52 112 C48 58 80 20 122 20 C164 20 194 58 189 112" fill="none" stroke="${INK}" stroke-width="10"/>
  <path d="M52 112 C48 58 80 20 122 20 C164 20 194 58 189 112" fill="none" stroke="#f4f4ff" stroke-width="5"/>
  <path d="M150 28 C172 40 192 70 189 112" fill="none" stroke="#3f6ad0" stroke-width="5"/>
  <rect x="39" y="108" width="22" height="42" fill="${INK}"/><rect x="42" y="111" width="16" height="36" fill="#ff2e63"/><rect x="42" y="111" width="5" height="36" fill="#ffdcc8"/>
  <rect x="180" y="108" width="20" height="42" fill="${INK}"/><rect x="182" y="111" width="15" height="36" fill="#a81c5a"/>
  <path d="M50 149 C52 176 68 190 92 191" fill="none" stroke="${INK}" stroke-width="6"/>
  <path d="M50 149 C52 176 68 190 92 191" fill="none" stroke="#f4f4ff" stroke-width="2.5"/>
  <rect x="88" y="185" width="15" height="11" fill="${INK}"/><rect x="90" y="187" width="11" height="7" fill="#3fe0d0"/>
  </svg>`;
  return { svg, palette: PALETTE, width, height };
}

/** Small deterministic generator, so the city is the same on every run. */
function seeded(seed) {
  let state = seed;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** Night skyline over water. 480x150 art pixels; the left and right edges meet, so it repeats sideways. */
export function pc98City() {
  const width = 480;
  const height = 150;
  const shore = 122;
  const next = seeded(98);
  const pick = (from, to) => from + Math.floor(next() * (to - from + 1));
  const parts = [];
  const rect = (x, y, w, h, fill) => parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`);

  // Stars, only in the dark part of the sky.
  for (let i = 0; i < 70; i++) {
    const x = pick(0, width - 1);
    if (Math.abs(x - 300) > 22) rect(x, pick(0, 44), 1, 1, next() < 0.25 ? "#f4f4ff" : "#3f6ad0");
  }

  // Far row: hazy blocks without detail. Then the middle and near rows with windows.
  const row = ([minW, maxW], [minH, maxH], body, side, windows, chance) => {
    let x = 0;
    while (x < width) {
      let w = pick(minW, maxW);
      if (width - (x + w) < minW) w = width - x;
      const h = pick(minH, maxH);
      const top = shore - h;
      rect(x, top, w, h, body);
      if (side) rect(x + w - 3, top, 3, h, side);
      if (w > 16 && next() < 0.55) rect(x + pick(3, w - 8), top - pick(3, 6), 5, 6, body);
      if (w > 18 && next() < 0.4) {
        const mast = x + pick(5, w - 6);
        const mastHeight = pick(8, 18);
        rect(mast, top - mastHeight, 1, mastHeight, body);
        rect(mast, top - mastHeight, 1, 1, "#ff2e63");
      }
      if (windows) {
        for (let wy = top + 4; wy < shore - 4; wy += 4) {
          const lit = next() < 0.18 ? 0.95 : chance;
          for (let wx = x + 3; wx < x + w - 5; wx += 4) {
            if (next() < lit) rect(wx, wy, 2, 2, windows[pick(0, windows.length - 1)]);
          }
        }
      }
      x += w;
    }
  };
  row([18, 34], [38, 66], "#54184f", null, null, 0);
  row([20, 40], [30, 82], "#171c4a", "#1f3a8a", ["#ffe08a", "#e8955c", "#3f6ad0"], 0.26);

  // Neon signs: invented marks, not letters.
  const sign = (x, y, color, rows) => {
    const w = rows[0].length + 4;
    rect(x, y, w, rows.length + 4, color);
    rect(x + 1, y + 1, w - 2, rows.length + 2, INK);
    rows.forEach((line, dy) => [...line].forEach((c, dx) => c === "#" && rect(x + 2 + dx, y + 2 + dy, 1, 1, color)));
  };
  row([26, 52], [16, 46], INK, null, ["#ffe08a", "#ffe08a", "#3fe0d0"], 0.3);
  sign(66, 66, "#ff2e63", ["#####", "..#..", "#####", "..#..", ".#.#.", ".....", "#...#", "#####", "#...#", ".....", ".###.", "#...#", ".###."]);
  sign(218, 78, "#3fe0d0", ["#.###.#.#", "#.#.#.###", "###.#.#.#"]);
  sign(352, 60, "#3fe0d0", ["..#..", "#####", "#.#.#", ".....", "####.", "...#.", "#####", ".....", "#.#.#", "#####", "..#.."]);
  sign(420, 86, "#ff2e63", ["###.#.###", "#.###.#..", "###.#.###"]);

  // Water: the skyline's light, broken into short horizontal strokes that thin out with depth.
  rect(0, shore, width, 1, "#3fe0d0");
  const water = [];
  for (let y = shore + 2; y < height; y += 2) {
    for (let i = 0; i < 30 - (y - shore); i++) {
      const color = ["#ffe08a", "#ff2e63", "#3fe0d0", "#3f6ad0", "#3f6ad0"][pick(0, 4)];
      water.push(`<rect x="${pick(0, width - 12)}" y="${y}" width="${pick(2, 11)}" height="1" fill="${color}"/>`);
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" shape-rendering="crispEdges">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${INK}"/><stop offset=".42" stop-color="#1f3a8a"/><stop offset=".72" stop-color="#a81c5a"/><stop offset="1" stop-color="#ff2e63"/></linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3a8a"/><stop offset="1" stop-color="${INK}"/></linearGradient>
  </defs>
  <rect width="${width}" height="${shore}" fill="url(#sky)"/>
  <circle cx="300" cy="32" r="19" fill="#ffe08a"/><path d="M304 20 h9 v2 h-9z M299 36 h15 v2 h-15z M292 42 h16 v2 h-16z" fill="#e8955c"/>
  <rect y="${shore}" width="${width}" height="${height - shore}" fill="url(#sea)"/>
  ${parts.join("")}${water.join("")}
  </svg>`;
  return { svg, palette: PALETTE, width, height };
}
