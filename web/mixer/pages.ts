import type { Wireframe, WireframeBlock } from "@schema/style.schema";

/** What a block of a page holds. "panel" is a box with parts of its own; the rest stand alone on the page. */
export type Part = "image" | "title" | "text" | "price" | "action" | "field";
export type PageBlock = {
  role: "nav" | "title" | "text" | "actions" | "tags" | "image" | "panel";
  /** Key of its text in ./copy.ts. Images have none. */
  copy?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  holds?: Part[];
};
export type PageWireframe = { slug: "landing" | "store" | "portfolio"; rows: number; blocks: PageBlock[] };

const product = (n: number, x: number, y: number): PageBlock => ({ role: "panel", copy: `product${n}`, x, y, w: 4, h: 4, holds: ["image", "title", "price", "action"] });

/** Whole pages that belong to no style, on 12 columns. Blocks are listed in reading order, which is also their order on a phone. */
export const PAGE_WIREFRAMES: PageWireframe[] = [
  {
    slug: "landing",
    rows: 13,
    blocks: [
      { role: "nav", x: 0, y: 0, w: 12, h: 1 },
      { role: "title", copy: "landingTitle", x: 0, y: 1, w: 7, h: 3 },
      { role: "text", copy: "landingLead", x: 0, y: 4, w: 6, h: 1 },
      { role: "actions", copy: "landingActions", x: 0, y: 5, w: 6, h: 1 },
      { role: "image", x: 7, y: 1, w: 5, h: 5 },
      { role: "panel", copy: "reason1", x: 0, y: 7, w: 4, h: 2, holds: ["title", "text"] },
      { role: "panel", copy: "reason2", x: 4, y: 7, w: 4, h: 2, holds: ["title", "text"] },
      { role: "panel", copy: "reason3", x: 8, y: 7, w: 4, h: 2, holds: ["title", "text"] },
      { role: "panel", copy: "signup", x: 0, y: 10, w: 12, h: 2, holds: ["title", "field"] },
    ],
  },
  {
    slug: "store",
    rows: 13,
    blocks: [
      { role: "nav", x: 0, y: 0, w: 12, h: 1 },
      { role: "title", copy: "storeTitle", x: 0, y: 1, w: 12, h: 2 },
      { role: "tags", copy: "storeTags", x: 0, y: 3, w: 12, h: 1 },
      product(1, 0, 4),
      product(2, 4, 4),
      product(3, 8, 4),
      product(4, 0, 8),
      product(5, 4, 8),
      product(6, 8, 8),
    ],
  },
  {
    slug: "portfolio",
    rows: 13,
    blocks: [
      { role: "nav", x: 0, y: 0, w: 12, h: 1 },
      { role: "title", copy: "portfolioTitle", x: 0, y: 1, w: 8, h: 3 },
      { role: "text", copy: "portfolioLead", x: 9, y: 1, w: 3, h: 3 },
      { role: "panel", copy: "project1", x: 0, y: 4, w: 7, h: 6, holds: ["image", "title"] },
      { role: "panel", copy: "project2", x: 7, y: 4, w: 5, h: 3, holds: ["image", "title"] },
      { role: "panel", copy: "project3", x: 7, y: 7, w: 5, h: 3, holds: ["image", "title"] },
      { role: "text", copy: "portfolioAbout", x: 0, y: 11, w: 7, h: 1 },
      { role: "actions", copy: "portfolioActions", x: 7, y: 11, w: 5, h: 1 },
    ],
  },
];

/** The parts of a panel as blocks inside it: the image takes what the lines of text leave free. */
function inside(panel: PageBlock): WireframeBlock[] {
  const parts = panel.holds ?? [];
  const heightOf = (part: Part) => (part === "action" || part === "field" ? 0.95 : part === "price" ? 0.6 : 0.9);
  const lines = parts.filter((part) => part !== "image").reduce((sum, part) => sum + heightOf(part), 0);
  const box = { x: panel.x + 0.2, w: panel.w - 0.4 };
  let y = panel.y + 0.1;
  return parts.map((part) => {
    const h = part === "image" ? panel.h - lines - 0.2 : heightOf(part);
    const block: WireframeBlock =
      part === "image" ? { role: "image", ...box, y, h }
      : part === "title" ? { role: "title", x: box.x, w: box.w * 0.7, y, h }
      : part === "action" ? { role: "action", x: box.x, w: 1.8, y, h }
      : part === "field" ? { role: "action", quiet: true, x: box.x, w: 5, y, h }
      : { role: "text", x: box.x, w: part === "price" ? 1.2 : box.w, y, h };
    y += h;
    return block;
  });
}

/** The page as grey blocks, for the shared drawing (components/Wireframe.tsx). */
export const drawingOf = ({ rows, blocks }: PageWireframe): Wireframe => ({
  rows,
  blocks: blocks.flatMap((block): WireframeBlock[] => {
    const { x, y, w, h } = block;
    if (block.role === "panel") return [{ role: "panel", x, y, w, h }, ...inside(block)];
    if (block.role === "actions") return [{ role: "action", x, y, w: 2, h: 1 }, { role: "action", quiet: true, x: x + 2, y, w: 2, h: 1 }];
    if (block.role === "tags") return [0, 2, 4, 6].map((left) => ({ role: "action" as const, quiet: true, x: x + left, y, w: 2, h: 1 }));
    return [{ role: block.role, x, y, w, h }];
  }),
});
