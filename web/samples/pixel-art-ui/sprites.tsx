/**
 * Pixel sprites drawn for Stylonym as character maps: one string per row, one character per pixel, "." is
 * transparent. Each run of equal characters on a row becomes one <rect>, rendered with crispEdges so the
 * sprite scales with hard edges at any size.
 */
const PALETTE: Readonly<Record<string, string>> = {
  K: "#212529",
  G: "#92cc41",
  Y: "#f7d51d",
  R: "#e76e55",
};

export type Rect = { x: number; y: number; w: number; h: number; fill: string };

export function Pixels({ rects }: { rects: readonly Rect[] }) {
  return rects.map((rect) => <rect key={`${rect.x}-${rect.y}-${rect.fill}`} x={rect.x} y={rect.y} width={rect.w} height={rect.h} fill={rect.fill} />);
}

/** Turns a character map into rects with its top left pixel at (left, top). */
export function sprite(rows: readonly string[], left: number, top: number): Rect[] {
  return rows.flatMap((row, y) =>
    [...row.matchAll(/([^.])\1*/g)].map((run) => ({ x: left + run.index, y: top + y, w: run[0].length, h: 1, fill: PALETTE[run[1]] })),
  );
}

const box = (x: number, y: number, w: number, h: number, fill: string): Rect => ({ x, y, w, h, fill });

/** Runa, 8 by 7, standing on the bridge. */
export const HERO = sprite(["..YYYY..", ".YYYYYY.", ".YKKYKK.", ".YYYYYY.", "..RRRR..", ".RRRRRR.", "..R..R.."], 40, 20);

export const SLIME = sprite(["..GGG..", ".GGGGG.", "GGKGKGG", "GGGGGGG"], 52, 24);

/** The bridge scene, 96 by 40: sky, hills from two sine waves, grass, river, planks and two clouds. */
export const SCENE: Rect[] = [
  box(0, 0, 96, 40, "#209cee"),
  ...Array.from({ length: 96 }, (_, x) => {
    const height = 6 + Math.round(4 * Math.sin(x / 7) + 3 * Math.sin(x / 3));
    return box(x, 26 - height, 1, height + 4, "#4aa52e");
  }),
  box(0, 30, 96, 10, "#92cc41"),
  ...Array.from({ length: 24 }, (_, i) => box(i * 4, 30, 2, 1, "#4aa52e")),
  box(30, 31, 40, 9, "#209cee"),
  box(30, 33, 40, 1, "#8fd3ff"),
  box(38, 28, 24, 3, "#8b5a2b"),
  ...Array.from({ length: 8 }, (_, i) => box(38 + i * 3, 28, 1, 3, "#5c3a1b")),
];

export const CLOUDS: Rect[] = [box(12, 4, 6, 2, "#ffffff"), box(10, 6, 10, 2, "#ffffff"), box(70, 8, 8, 2, "#ffffff"), box(68, 10, 12, 2, "#ffffff")];
