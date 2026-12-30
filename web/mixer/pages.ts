import type { Wireframe, WireframeBlock } from "@schema/style.schema";
import type { PageBlock as BlockData, PageWireframe as PageData, PanelPart } from "@schema/wireframe.schema";
import { pick, type Locale } from "@/lib/i18n";

/** The same data with its words in one language: every {en, es} becomes a plain value. */
type InOneLanguage<T> = T extends { en: infer V } ? V : T extends (infer U)[] ? InOneLanguage<U>[] : T extends object ? { [K in keyof T]: InOneLanguage<T[K]> } : T;
/** Drawing with no words that a style adds to its first screen. */
export type ShapeBlock = { role: "shape"; form: "block" | "circle" | "triangle"; x: number; y: number; w: number; h: number };
export type PageBlock = (InOneLanguage<BlockData> & { align?: "center" }) | ShapeBlock;
export type PageWireframe = Omit<InOneLanguage<PageData>, "blocks"> & { blocks: PageBlock[] };
export type PanelBlock = Extract<PageBlock, { role: "panel" }>;

export function inLanguage<T>(value: T, locale: Locale): InOneLanguage<T> {
  const walk = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(walk);
    if (!node || typeof node !== "object") return node;
    if ("en" in node) return pick(node as { en: unknown }, locale)!.value;
    return Object.fromEntries(Object.entries(node).map(([key, item]) => [key, walk(item)]));
  };
  return walk(value) as InOneLanguage<T>;
}

const PART_HEIGHT: Record<Exclude<PanelPart, "image">, number> = { title: 0.9, text: 0.9, figure: 1, price: 0.6, action: 0.95, field: 0.95 };

/** The parts of a panel as blocks inside it: the image takes what the other parts leave free. */
function inside(panel: PanelBlock): WireframeBlock[] {
  const lines = panel.holds.reduce((sum, part) => sum + (part === "image" ? 0 : PART_HEIGHT[part]), 0);
  const [x, w] = [panel.x + 0.2, panel.w - 0.4];
  let y = panel.y + 0.1;
  return panel.holds.map((part) => {
    const at = { x, y, h: part === "image" ? panel.h - lines - 0.2 : PART_HEIGHT[part] };
    y += at.h;
    switch (part) {
      case "image":
        return { role: "image", ...at, w };
      case "title":
        return { role: "title", ...at, w: w * 0.7 };
      case "text":
        return { role: "text", ...at, w };
      case "figure":
        return { role: "title", ...at, w: 1 };
      case "price":
        return { role: "text", ...at, w: 1.2 };
      case "action":
        return { role: "action", ...at, w: 1.8 };
      case "field":
        return { role: "action", quiet: true, ...at, w: Math.min(w, 5) };
    }
  });
}

/** The page as grey blocks, for the shared drawing (components/Wireframe.tsx). */
export const drawingOf = ({ rows, blocks }: PageWireframe): Wireframe => ({
  rows,
  blocks: blocks.flatMap((block): WireframeBlock[] => {
    const { x, y, w, h } = block;
    switch (block.role) {
      case "panel":
        return [{ role: "panel", x, y, w, h }, ...inside(block)];
      case "actions":
      case "tags":
        return block.items.map((_, i) => ({ role: "action", quiet: block.role === "tags" || i > 0, x: x + i * 2 + (block.align ? w / 2 - block.items.length : 0), y, w: 2, h: 1 }));
      case "shape":
        return [block];
      case "prose":
        return [...(block.title ? [{ role: "title" as const, x, y, w: w * 0.5, h: 0.9 }] : []), { role: "text", x, y: y + (block.title ? 0.9 : 0), w, h: h - (block.title ? 0.9 : 0) }];
      case "quote":
        return [{ role: "shape", x, y, w: 0.5, h }, { role: "title", x: x + 0.5, y, w: w - 0.5, h }];
      case "list":
        return [{ role: "title", x, y, w: w * 0.8, h: 0.9 }, ...block.items.map((_, i) => ({ role: "text" as const, x, y: y + 0.9 + i * 0.7, w: w * 0.7, h: 0.6 }))];
      case "menu":
        return [{ role: "panel", x, y, w, h }, ...block.items.map((_, i) => ({ role: i ? ("text" as const) : ("title" as const), x: x + 0.3, y: y + 0.3 + i, w: w * 0.7, h: 0.9 }))];
      case "chart": {
        const slot = (w - 0.6) / block.values.length;
        const bars = block.values.map((value, i) => ({ role: "shape" as const, x: x + 0.3 + i * slot, y: y + h - 0.2 - ((h - 1.3) * value) / 100, w: slot * 0.8, h: ((h - 1.3) * value) / 100 }));
        return [{ role: "panel", x, y, w, h }, { role: "title", x: x + 0.2, y: y + 0.1, w: w * 0.5, h: 0.9 }, ...bars];
      }
      case "table": {
        const line = (h - 1.1) / (block.lines.length + 1);
        const rows = [block.columns, ...block.lines].flatMap((cells, i) => [
          { role: "rule" as const, x: x + 0.2, y: y + 1 + i * line, w: w - 0.4, h: 1 },
          ...cells.map((_, j) => ({ role: "text" as const, x: x + 0.2 + (j * (w - 0.4)) / cells.length, y: y + 1 + i * line, w: 1.6, h: line })),
        ]);
        return [{ role: "panel", x, y, w, h }, { role: "title", x: x + 0.2, y: y + 0.1, w: w * 0.4, h: 0.9 }, ...rows];
      }
      default:
        return [{ role: block.role, align: block.align, x, y, w, h }];
    }
  }),
});
