import type { Wireframe, WireframeBlock } from "@schema/style.schema";
import type { PageBlock as BlockData, PageWireframe as PageData, PanelPart } from "@schema/wireframe.schema";
import { pick, type Locale } from "@/lib/i18n";

/** The same data with its words in one language: every {en, es} becomes a plain value. */
type InOneLanguage<T> = T extends { en: infer V } ? V : T extends (infer U)[] ? InOneLanguage<U>[] : T extends object ? { [K in keyof T]: InOneLanguage<T[K]> } : T;
export type PageWireframe = InOneLanguage<PageData>;
export type PageBlock = InOneLanguage<BlockData>;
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

const PART_HEIGHT: Record<Exclude<PanelPart, "image">, number> = { title: 0.9, text: 0.9, price: 0.6, action: 0.95, field: 0.95 };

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
        return block.items.map((_, i) => ({ role: "action", quiet: block.role === "tags" || i > 0, x: x + i * 2, y, w: 2, h: 1 }));
      default:
        return [{ role: block.role, x, y, w, h }];
    }
  }),
});
