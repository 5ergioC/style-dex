/**
 * Pixel sprites drawn for StyleDex as character maps: one string per row, one character per pixel, "." is
 * transparent. Each run of equal characters on a row becomes one <rect>, rendered with crispEdges so the
 * sprite scales with nearest-neighbour edges at any size.
 */
export type SpritePalette = Readonly<Record<string, string>>;

const PALETTE: SpritePalette = {
  K: "#212529",
  W: "#ffffff",
  B: "#209cee",
  G: "#92cc41",
  Y: "#f7d51d",
  R: "#e76e55",
  D: "#c0442b",
  O: "#c98a1b",
  S: "#495057",
};

type SpriteProps = { rows: readonly string[]; className?: string; palette?: SpritePalette };

/** Also used by the cybercore sample, with its own palette. */
export function Sprite({ rows, className, palette = PALETTE }: SpriteProps) {
  const width = Math.max(...rows.map((row) => row.length));
  const runs: { x: number; y: number; w: number; fill: string }[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const key = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === key) end += 1;
      const fill = palette[key];
      if (fill) runs.push({ x, y, w: end - x, fill });
      x = end;
    }
  });
  return (
    <svg className={className} viewBox={`0 0 ${width} ${rows.length}`} shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      {runs.map((run) => (
        <rect key={`${run.x}-${run.y}`} x={run.x} y={run.y} width={run.w} height="1" fill={run.fill} />
      ))}
    </svg>
  );
}

export const HEART = [".KK.KK.", "KRRKRRK", "KRWRRRK", "KRRRRRK", ".KRRRK.", "..KRK..", "...K..."];

export const HEART_EMPTY = [".KK.KK.", "KSSKSSK", "KSSSSSK", "KSSSSSK", ".KSSSK.", "..KSK..", "...K..."];

export const COIN = ["..KKKK..", ".KYYYYK.", "KYWYYYOK", "KYWYYYOK", "KYWYYYOK", "KYYYYYOK", ".KYOOOK.", "..KKKK.."];

/** An 8 x 10 hero: red cap, face, blue tunic, boots. */
export const HERO = [
  "..RRRR..",
  ".RRRRRR.",
  ".KWWWWK.",
  ".WKWWKW.",
  "..WWWW..",
  ".BBBBBB.",
  "WBBBBBBW",
  "..BBBB..",
  "..K..K..",
  ".KK..KK.",
];

export const BLOCK = [
  "KKKKKKKKKKKK",
  "KYYYYYYYYYOK",
  "KYOYYYYYYOOK",
  "KYYYWWWWYYOK",
  "KYYWWYYWWYOK",
  "KYYYYYYWWYOK",
  "KYYYYYWWYYOK",
  "KYYYYWWYYYOK",
  "KYYYYYYYYYOK",
  "KYOYYWWYYOOK",
  "KYOOOOOOOOOK",
  "KKKKKKKKKKKK",
];
