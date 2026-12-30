import { z } from "zod";
import { list, slug, text, WIREFRAME_COLUMNS } from "./style.schema";

/** What a panel can hold, in the order it is stacked. */
export const PANEL_PARTS = ["image", "title", "text", "figure", "price", "action", "field"] as const;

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
    /** One number, large. Written as "00": the page never shows made-up figures. */
    figure: text.optional(),
    price: text.optional(),
    action: text.optional(),
  }),
  /** Running text: one item per paragraph. */
  z.strictObject({ role: z.literal("prose"), ...place, title: text.optional(), paragraphs: list }),
  z.strictObject({ role: z.literal("quote"), ...place, text, source: text }),
  /** Links under a heading, such as the contents of an article. */
  z.strictObject({ role: z.literal("list"), ...place, title: text, items: list }),
  /** Side menu: the first is the page being seen. */
  z.strictObject({ role: z.literal("menu"), ...place, items: list }),
  /** Bars, 0 to 100. They are only a shape: the page prints no values. */
  z.strictObject({ role: z.literal("chart"), ...place, title: text, labels: list, values: z.array(z.number().int().min(0).max(100)).min(2) }),
  z.strictObject({ role: z.literal("table"), ...place, title: text, columns: list, lines: z.array(list).min(1) }),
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
      const lists = { items: "items" in block && block.items, paragraphs: "paragraphs" in block && block.paragraphs, labels: "labels" in block && block.labels, columns: "columns" in block && block.columns };
      for (const [key, value] of Object.entries(lists)) {
        if (!value) continue;
        sameLength([...path, key], value);
        if (value.en.length === 0) issue([...path, key], "needs at least one item");
      }
      if (block.role === "chart" && block.labels.en.length !== block.values.length) issue([...path, "values"], "needs one value per label");
      if (block.role === "table") {
        block.lines.forEach((line, j) => {
          sameLength([...path, "lines", j], line);
          if (line.en.length !== block.columns.en.length) issue([...path, "lines", j], "needs one cell per column");
        });
      }
      if (block.role !== "panel") return;
      const needed = new Set(block.holds.flatMap((part) => (part === "image" ? [] : part === "field" ? (["title", "action"] as const) : [part])));
      if (new Set(block.holds).size !== block.holds.length) issue([...path, "holds"], "each part appears once");
      for (const key of ["title", "text", "figure", "price", "action"] as const) {
        if (needed.has(key) !== Boolean(block[key])) issue([...path, key], needed.has(key) ? "the panel holds this part but has no words for it" : "the panel does not hold this part");
      }
    });
  });

/** The two or three wireframes that suit each style best, best first. An opinion drawn from its `use_when` and `avoid_when`, not a sourced fact. */
export const PairingsSchema = z.record(slug, z.array(slug).min(2).max(3));

/** Styles without a recommendation, and recommendations of something that does not exist or is repeated. */
export function pairingProblems(pairings: z.infer<typeof PairingsSchema>, styles: string[], wireframes: string[]): string[] {
  return [
    ...styles.filter((style) => !pairings[style]).map((style) => `pairings.json: no wireframes for "${style}"`),
    ...Object.entries(pairings).flatMap(([style, picks]) => [
      ...(styles.includes(style) ? [] : [`pairings.json: unknown style "${style}"`]),
      ...picks.filter((pick) => !wireframes.includes(pick)).map((pick) => `pairings.json: ${style} names unknown wireframe "${pick}"`),
      ...(new Set(picks).size === picks.length ? [] : [`pairings.json: ${style} repeats a wireframe`]),
    ]),
  ];
}

export type PageWireframe = z.infer<typeof PageWireframeSchema>;
export type PageBlock = PageWireframe["blocks"][number];
export type PanelPart = (typeof PANEL_PARTS)[number];
