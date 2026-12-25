// Interface art of the PC-98 sample: window frames, the title lettering, the harbour map and the item icons.
// Everything is drawn in art pixels and returned as palette indexes (255 is clear).
import { readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { noise2 } from "./raster.mjs";

const GLYPHS = JSON.parse(readFileSync(path.join(import.meta.dirname, "../../samples/pc-98/glyphs.json"), "utf8"));

export function makeUi({ PALETTE, at, mixed, nearest }) {
  const sheet = (width, height, colour = 255) => ({ width, height, px: new Uint8Array(width * height).fill(colour) });
  const put = (s, x, y, c) => {
    if (x >= 0 && y >= 0 && x < s.width && y < s.height) s.px[y * s.width + x] = typeof c === "string" ? at(c) : c;
  };
  const get = (s, x, y) => (x >= 0 && y >= 0 && x < s.width && y < s.height ? s.px[y * s.width + x] : 255);
  const box = (s, x, y, w, h, c) => {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) put(s, i, j, c);
  };
  const ramp = (words) => words.split(" ").map(at);
  /** Small capitals, one art pixel (or `cell`) to a dot. */
  const write = (s, text, x, y, colour, cell = 1) => {
    [...text].forEach((letter, k) => GLYPHS[letter].forEach((row, j) => [...row].forEach((bit, i) => {
      if (bit === "1") box(s, x + (k * 6 + i) * cell, y + j * cell, cell, cell, colour);
    })));
  };
  /** Paints an SVG body whose colours are palette names in braces, such as fill="{gold}". */
  async function paint(s, body) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${s.width}" height="${s.height}" shape-rendering="crispEdges">${body.replace(/\{(\w+)\}/g, (_, name) => PALETTE[name])}</svg>`;
    const raw = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer();
    for (let i = 0; i < s.px.length; i++) if (raw[i * 4 + 3] > 127) s.px[i] = nearest(raw[i * 4], raw[i * 4 + 1], raw[i * 4 + 2]);
    return s;
  }
  /** One-pixel outline around everything already drawn. */
  const outline = (s, colour) => {
    const before = Uint8Array.from(s.px);
    const full = (x, y) => x >= 0 && y >= 0 && x < s.width && y < s.height && before[y * s.width + x] !== 255;
    for (let y = 0; y < s.height; y++) for (let x = 0; x < s.width; x++) {
      if (!full(x, y) && (full(x - 1, y) || full(x + 1, y) || full(x, y - 1) || full(x, y + 1))) put(s, x, y, colour);
    }
    return s;
  };

  /** Outer frame, a 9-slice of 12: painted steel, a twisted rope let into it, plates with a bolt at the corners. */
  function frame() {
    const N = 48;
    const s = sheet(N, N);
    const edge = (x, y) => Math.min(x, y, N - 1 - x, N - 1 - y);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const d = edge(x, y);
      if (d > 11) continue;
      const lit = d === x || d === y ? 1 : 0;
      const along = d === y || d === N - 1 - y ? x : y;
      let c = mixed(ramp("deep cyan"), lit ? 0.25 : 0, x, y);
      if (d === 0 || d === 11) c = at("ink");
      else if (d === 1) c = at(lit ? "cyan" : "navy");
      else if (d === 10) c = at(lit ? "navy" : "cyan");
      else if (d === 3 || d === 8) c = at("ink");
      else if (d > 3 && d < 8) {
        const twist = (along + (d - 4)) % 6;
        c = at(twist === 0 ? "plum" : twist === 1 ? "rust" : twist < 4 ? (d < 6 ? "gold" : "ochre") : d === 4 ? "gold" : "ochre");
      }
      put(s, x, y, c);
    }
    for (const [cx, cy] of [[0, 0], [N - 12, 0], [0, N - 12], [N - 12, N - 12]]) {
      box(s, cx, cy, 12, 12, "ink");
      for (let j = 1; j < 11; j++) for (let i = 1; i < 11; i++) put(s, cx + i, cy + j, i === 1 || j === 1 ? "cyan" : i === 10 || j === 10 ? "navy" : mixed(ramp("cyan deep navy"), (i + j) / 22, i, j));
      box(s, cx + 4, cy + 3, 4, 6, "ink");
      box(s, cx + 3, cy + 4, 6, 4, "ink");
      box(s, cx + 4, cy + 4, 4, 4, "ochre");
      box(s, cx + 4, cy + 4, 2, 2, "white");
      put(s, cx + 7, cy + 7, "rust");
    }
    return s;
  }

  /** Window frame, a 9-slice of 5. */
  function panel(light, body, dark) {
    const N = 20;
    const s = sheet(N, N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const d = Math.min(x, y, N - 1 - x, N - 1 - y);
      if (d > 4) continue;
      const lit = d === x || d === y;
      put(s, x, y, d === 0 || d === 4 ? "ink" : d === 1 ? (lit ? light : dark) : d === 2 ? body : lit ? dark : light);
    }
    for (const [x, y] of [[2, 2], [N - 3, 2], [2, N - 3], [N - 3, N - 3]]) put(s, x, y, "white");
    return s;
  }

  // Strokes of the three characters of 最終便 ("last boat"), each on a 40 x 40 grid.
  const KANJI = [
    "M10 3 H30 V15 H10 Z M10 9 H30 M3 20 H37 M10 20 V35 M20 20 V39 M10 25.500 H20 M10 30.500 H20 M3 36.500 L21 33.500 M24 25 H36 C34 31 29 36 22 39 M26 28 C29 34 33 37 38 39",
    "M12 2 L6 10 L13 11 M17 7 L6 19 L18 18 M14.500 13.500 L19 20.500 M12 19 V39 M7 25 L4 33 M16 25 L19 31 M28 2 C26 8 24 12 20 15 M27 8 H36 C33 16 28 21 20 25 M24.500 12 C28 18 33 21 39 23 M27 26 L33 29.500 M24 33 L34 38",
    "M11 2 C9 8 7 13 2 18 M8 13 V39 M15 6 H38 M18 11.500 H35 V24 H18 Z M18 17.700 H35 M26.500 6 V22 C26 30 21 36 13 39 M18 27 C23 33 30 37 39 39",
  ];

  /** The title: heavy lettering with a dithered metal gradient, a drop shadow, a sweep of swell under it. */
  async function logo() {
    const W = 128;
    const H = 66;
    const strokes = KANJI.map((d, k) => `<path d="${d}" transform="translate(${3 + k * 41.500} 3) scale(0.98)" fill="none" stroke="{white}" stroke-width="3.200" stroke-linejoin="miter"/>`).join("");
    const face = await paint(sheet(W, H), strokes);
    const s = sheet(W, H);
    const on = (x, y) => get(face, x, y) !== 255;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (on(x, y)) {
      for (let j = -1; j < 4; j++) for (let i = -1; i < 4; i++) if (i - j < 3 && j - i < 3) put(s, x + i, y + j, "wine");
    }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (on(x, y)) for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) put(s, x + i, y + j, "ink");
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (on(x, y)) {
      const upper = y < 24;
      const c = upper ? mixed(ramp("sky white"), 1 - (y - 3) / 20, x, y) : mixed(ramp("wine pink rose gold white"), (y - 24) / 20, x, y);
      put(s, x, y, !on(x, y - 1) && !upper ? "white" : c);
    }
    for (let x = 0; x < W; x++) {
      const y = 49 + Math.round(1.6 * Math.sin(x * 0.21));
      put(s, x, y, "cyan");
      put(s, x, y + 1, "deep");
    }
    const word = "LAST BOAT";
    for (let pass = 0; pass < 2; pass++) [...word].forEach((letter, k) => GLYPHS[letter].forEach((row, j) => [...row].forEach((bit, i) => {
      if (bit === "1") box(s, 11 + k * 12 + i * 2 + (pass ? 0 : 1), 54 + j + (pass ? 0 : 1) + (j > 3 ? 1 : 0), 2, j === 3 ? 2 : 1, pass ? (j < 3 ? "white" : "gold") : "wine");
    })));
    return s;
  }

  /** Chart of the harbour: quay blocks, fairway, soundings, the light's sector and the call's bearing. */
  async function chart() {
    const W = 156;
    const X = 21; // the harbour itself starts here; narrow windows crop the open water beside it
    const H = 86;
    const s = sheet(W, H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const shore = 26 + 9 * noise2(x * 0.05, 3) + 3 * noise2(x * 0.2, 7) - (x > 105 ? (x - 105) * 0.5 : 0);
      const depth = (y - shore) / 40;
      put(s, x, y, depth < 0 ? mixed(ramp("rust ochre"), 0.25 + noise2(x * 0.3, y * 0.3) * 0.3, x, y) : depth < 0.05 ? "gold" : mixed(ramp("cyan deep blue navy"), 0.2 + depth * 0.9, x, y));
      if (depth >= 0.05 && (x % 20 === 10 || y % 20 === 14) && (x + y) % 2) put(s, x, y, "sea");
    }
    await paint(s, `<g transform="translate(${X})">
      <path d="M8 20h22v18h-22zM36 18h12v26h-12zM54 20h16v14h-16z" fill="{ink}"/>
      <path d="M9 21h20v15h-20zM37 19h10v23h-10zM55 21h14v11h-14z" fill="{skin}"/>
      <path d="M11 23h7v5h-7zM20 23h7v5h-7zM11 30h7v4h-7zM39 22h6v8h-6zM39 33h6v6h-6zM57 23h4v7h-4zM63 23h4v7h-4z" fill="{wine}"/>
      <path d="M-21 8h156v3h-156z" fill="{ink}"/><path d="M-21 9h156v1h-156z" fill="{gold}"/>
      <path d="M4 62h36v3h-36zM40 60h6v7h-6z" fill="{ink}"/><path d="M5 63h36v1h-36zM41 61h4v5h-4z" fill="{white}"/><path d="M42 62h2v2h-2z" fill="{pink}"/></g>`);
    for (let k = 0; k < 60; k++) {
      const reach = Math.round(k * 0.34);
      for (const side of [-reach, reach]) if (k % 3) put(s, X + 47 + k, 63 + side - Math.round(k * 0.12), "gold");
      for (let j = -reach + 1; j < reach; j++) if ((k + j) % 4 === 0 && k % 2 === 0) put(s, X + 47 + k, 63 + j - Math.round(k * 0.12), "gold");
    }
    for (let k = 0; k < 56; k += 1) if (k % 6 < 4) put(s, X + 44 + k, 38 + Math.round(k * 0.32), "pink");
    await paint(s, `<g transform="translate(${X})"><path d="M97 53h9v2h-1v2h-7v-2h-1z" fill="{ink}"/><path d="M98 53h7v1h-7zM100 50h3v3h-3z" fill="{white}"/><path d="M92 47h3v1h-2v2h-1zM109 47h3v3h-1v-2h-2zM92 58h1v2h2v1h-3zM111 58h1v3h-3v-1h2z" fill="{pink}"/>
      <path d="M41 35h2v2h2v2h-2v2h-2v-2h-2v-2h2z" fill="{pink}"/></g>`);
    write(s, "3", X + 21, 48, "white");
    write(s, "12", X + 86, 76, "sky");
    write(s, "21", X + 60, 76, "sky");
    write(s, "9", X + 80, 33, "sky");
    write(s, "N", X + 103, 15, "ink");
    box(s, X + 105, 24, 1, 9, "ink");
    box(s, X + 104, 25, 3, 1, "ink");
    return s;
  }

  /** Oscilloscope of the incoming call. */
  function trace() {
    const W = 112;
    const H = 50;
    const s = sheet(W, H, at("ink"));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if ((x % 14 === 0 && y % 2 === 0) || (y % 10 === 5 && x % 2 === 0)) put(s, x, y, "deep");
    let last = H / 2;
    for (let x = 0; x < W; x++) {
      const burst = Math.abs(Math.sin(x * 0.052 - 0.35)) ** 1.6 * (x > 67 ? 0.6 : 1) * (0.55 + 0.45 * noise2(x * 0.19, 5));
      const y = Math.round(H / 2 + burst * 20 * Math.sin(x * 1.05) * (0.5 + noise2(x * 0.7, 2)));
      const reach = Math.round(burst * 15);
      for (let j = -reach; j <= reach; j++) if ((x + j) % 2 === 0) put(s, x, H / 2 + j, "deep");
      for (let j = Math.min(last, y); j <= Math.max(last, y); j++) put(s, x, j, "cyan");
      put(s, x, y, "white");
      last = y;
    }
    return s;
  }

  // Item icons, 24 x 24 each.
  const ICONS = [
    // Tide log with ribbon.
    `<path d="M4 4h14l2 2v15h-16z" fill="{pink}"/><path d="M4 4h2v17h-2z" fill="{wine}"/><path d="M8 7h9v5h-9z" fill="{gold}"/><path d="M9 8h6v1h-6zM9 10h4v1h-4z" fill="{rust}"/><path d="M6 19h13v1h-13z" fill="{white}"/><path d="M14 17h3v6l-1.500-1.500l-1.500 1.500z" fill="{cyan}"/><path d="M7 5h10v1h-10z" fill="{rose}"/>`,
    // Brass key with tag.
    `<path d="M4 3h7v2h2v5h-2v2h-7v-2h-2v-5h2zM6 5v5h3v-5z" fill="{gold}" fill-rule="evenodd"/><path d="M10 10h2l8 8v3h-3l-1-2h-2v-2l-5-5z" fill="{ochre}"/><path d="M10 10h1l9 9v1h-1l-9-9z" fill="{gold}"/><path d="M14 3h7v6h-7z" fill="{white}"/><path d="M15 5h5v1h-5zM15 7h3v1h-3z" fill="{sea}"/><path d="M12 5h2v1h-2z" fill="{sky}"/>`,
    // Torch.
    `<path d="M3 15l9-9l5 5l-9 9h-3l-2-2z" fill="{sea}"/><path d="M3 15l9-9l1 1l-9 9z" fill="{sky}"/><path d="M11 5l3-3h2l5 5v2l-3 3z" fill="{blue}"/><path d="M15 2l6 6l1-1v-2l-4-4h-2z" fill="{gold}"/><path d="M9 11h2v2h-2z" fill="{pink}"/><path d="M5 17l3 3l1-1l-3-3z" fill="{navy}"/>`,
    // Cassette.
    `<path d="M2 6h20v13h-20z" fill="{sky}"/><path d="M2 17h20v2h-20z" fill="{sea}"/><path d="M4 8h16v7h-16z" fill="{white}"/><path d="M4 8h16v2h-16z" fill="{pink}"/><path d="M6 11h12v3h-12z" fill="{navy}"/><path d="M7 11h3v3h-3zM14 11h3v3h-3z" fill="{gold}"/><path d="M8 12h1v1h-1zM15 12h1v1h-1z" fill="{ink}"/><path d="M7 16h10v3h-10z" fill="{blue}"/>`,
    // Boat ticket, punched.
    `<path d="M3 5l16-2l2 14l-16 3z" fill="{gold}"/><path d="M3 5l16-2l.4 3l-16 2z" fill="{deep}"/><path d="M6 11l7-1v1l-7 1zM6 14l9-1v1l-9 1z" fill="{rust}"/><path d="M16 9h3v3h-3z" fill="{ink}"/><path d="M7 16l5-.600v1l-5 .600z" fill="{pink}"/>`,
    // Compass.
    `<circle cx="12" cy="13" r="9" fill="{ochre}"/><circle cx="11.500" cy="12.500" r="8" fill="{gold}"/><circle cx="12" cy="13" r="6.500" fill="{navy}"/><path d="M12 7l2 6h-4z" fill="{pink}"/><path d="M12 19l2-6h-4z" fill="{white}"/><path d="M6 13h1v1h-1zM17 13h1v1h-1z" fill="{cyan}"/><path d="M10 1h4v3h-4z" fill="{ochre}"/>`,
    // Mug.
    `<path d="M4 7h13v13h-13z" fill="{white}"/><path d="M13 7h4v13h-4z" fill="{sky}"/><path d="M17 9h4v7h-4v-2h2v-3h-2z" fill="{sky}"/><path d="M5 7h11v2h-11z" fill="{rust}"/><path d="M4 12h13v3h-13z" fill="{sea}"/><path d="M7 2h1v3h-1zM11 1h1v4h-1z" fill="{sky}"/>`,
    // Valve in its box.
    `<path d="M8 3h8v3h1v9h-10v-9h1z" fill="{cyan}"/><path d="M9 5h2v8h-2z" fill="{white}"/><path d="M12 7h3v6h-3z" fill="{ochre}"/><path d="M13 5h1v3h-1z" fill="{pink}"/><path d="M6 15h12v4h-12z" fill="{wine}"/><path d="M6 15h12v1h-12z" fill="{rose}"/><path d="M8 19h1v3h-1zM11 19h2v3h-2zM15 19h1v3h-1z" fill="{gold}"/>`,
  ];
  async function items() {
    const s = sheet(24 * ICONS.length, 24);
    for (const [k, body] of ICONS.entries()) {
      const icon = outline(await paint(sheet(24, 24), body), "ink");
      icon.px.forEach((c, i) => put(s, k * 24 + (i % 24), Math.floor(i / 24), c));
    }
    return s;
  }

  /** Mouse pointer. */
  const pointer = async () => outline(await paint(sheet(14, 19), `<path d="M2 2h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-4v2h1v2h1v2h-2v-2h-1v-2h-1v1h-1v1h-1z" fill="{white}"/>`), "ink");

  return { frame, panel, logo, chart, trace, items, pointer };
}
