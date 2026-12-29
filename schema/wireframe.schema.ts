import { z } from "zod";
import { list, slug, text, WIREFRAME_COLUMNS } from "./style.schema";

/** What a panel can hold, in the order it is stacked. */
export const PANEL_PARTS = ["image", "title", "text", "price", "action", "field"] as const;

const cell = z.number().int().min(0);
/** Position and size in grid cells, counted from the top left. */
const place = { x: cell, y: cell, w: cell.min(1), h: cell.min(1) };

const PageBlockSchema = z.discriminatedUnion("role", [
  z.strictObject({ role: z.literal("nav"), ...place, items: list }),
  z.strictObject({ role: z.literal("title"), ...place, text }),
  z.strictObject({ role: z.literal("text"), ...place, text }),
  /** Buttons: the first is the main one. */
  z.strictObject({ role: z.literal("actions"), ...place, items: list }),
  /** Filters: the first is the one chosen. */
  z.strictObject({ role: z.literal("tags"), ...place, items: list }),
  z.strictObject({ role: z.literal("image"), ...place }),
  /** A box with parts of its own. Every part except the image needs its words; a field takes `title` as its label and `action` as its button. */
  z.strictObject({
    role: z.literal("panel"),
    ...place,
    holds: z.array(z.enum(PANEL_PARTS)).min(1),
    title: text.optional(),
    text: text.optional(),
    price: text.optional(),
    action: text.optional(),
  }),
]);

/** A whole page that belongs to no style. The words say what goes in each place: no made-up companies, people or figures. */
export const PageWireframeSchema = z
  .strictObject({
    slug,
    name: text,
    /** What the page is for. */
    summary: text,
    use_when: list,
    rows: z.number().int().min(4).max(60),
    /** In reading order, which is also the order on a phone, where the page is one column. */
    blocks: z.array(PageBlockSchema).min(1),
    status: z.enum(["draft", "verified"]).default("draft"),
  })
  .superRefine(({ rows, blocks, use_when }, ctx) => {
    const issue = (path: (string | number)[], message: string) => ctx.addIssue({ code: "custom", path, message });
    const sameLength = (path: (string | number)[], items: z.infer<typeof list>) => {
      if (items.es && items.es.length !== items.en.length) issue([...path, "es"], "needs as many lines as the English list");
    };
    sameLength(["use_when"], use_when);
    if (blocks.filter((block) => block.role === "title").length !== 1) issue(["blocks"], "a page needs exactly one title");
    blocks.forEach((block, i) => {
      const path = ["blocks", i];
      if (block.x + block.w > WIREFRAME_COLUMNS || block.y + block.h > rows) issue(path, "block leaves the grid");
      blocks.slice(0, i).forEach((other, j) => {
        const apart = block.x >= other.x + other.w || other.x >= block.x + block.w || block.y >= other.y + other.h || other.y >= block.y + block.h;
        if (!apart) issue(path, `block overlaps block ${j}`);
      });
      if ("items" in block) {
        sameLength([...path, "items"], block.items);
        if (block.items.en.length === 0) issue([...path, "items"], "needs at least one item");
      }
      if (block.role !== "panel") return;
      const needed = new Set(block.holds.flatMap((part) => (part === "image" ? [] : part === "field" ? (["title", "action"] as const) : [part])));
      if (new Set(block.holds).size !== block.holds.length) issue([...path, "holds"], "each part appears once");
      for (const key of ["title", "text", "price", "action"] as const) {
        if (needed.has(key) !== Boolean(block[key])) issue([...path, key], needed.has(key) ? "the panel holds this part but has no words for it" : "the panel does not hold this part");
      }
    });
  });

export type PageWireframe = z.infer<typeof PageWireframeSchema>;
export type PageBlock = PageWireframe["blocks"][number];
export type PanelPart = (typeof PANEL_PARTS)[number];
