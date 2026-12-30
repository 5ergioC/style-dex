import { format, plural, type Locale } from "@/lib/i18n";
import { WIREFRAME_COLUMNS } from "@schema/style.schema";
import { copyFor } from "./copy";
import type { PageBlock, PageWireframe } from "./pages";

const quoted = (words: string[]) => words.map((word) => `"${word}"`).join(", ");
const span = (start: number, size: number) => (size === 1 ? `${start + 1}` : `${start + 1}-${start + size}`);

/** What a block is and the words it holds, for someone who cannot see the drawing. */
function contentOf(block: PageBlock, locale: Locale): string {
  const { brief: b } = copyFor(locale);
  switch (block.role) {
    case "panel":
      return block.holds
        .map((part) => {
          if (part === "image") return b.image;
          if (part === "field") return format(b.field, { action: block.action! }, locale);
          return `${b[part]} ${quoted([block[part]!])}`;
        })
        .join(" + ");
    case "title":
    case "text":
      return quoted([block.text]);
    case "nav":
    case "actions":
    case "tags":
    case "menu":
      return quoted(block.items);
    case "prose":
      return [...(block.title ? [`${b.title} ${quoted([block.title])}`] : []), quoted(block.paragraphs)].join(" + ");
    case "quote":
      return `${quoted([block.text])} + ${b.source} ${quoted([block.source])}`;
    case "list":
      return `${b.title} ${quoted([block.title])} + ${quoted(block.items)}`;
    case "chart":
      return `${b.title} ${quoted([block.title])} + ${format(b.bars, { n: block.values.length }, locale)}`;
    case "table":
      return `${b.title} ${quoted([block.title])} + ${format(b.columns, { list: quoted(block.columns), n: block.lines.length }, locale)}`;
    case "shape":
      return b.forms[block.form];
    case "image":
      return "";
  }
}

/** The whole page as text for an agent: what it is for, where each block goes and what it holds. */
export function pageBrief(page: PageWireframe, locale: Locale): string {
  const { brief: b } = copyFor(locale);
  const blocks = page.blocks.map((block, i) => {
    const centered = "align" in block && block.align ? ` (${b.centered})` : "";
    const cells = `${plural(b.columnSpan, block.w, locale, { span: span(block.x, block.w) })}, ${plural(b.rowSpan, block.h, locale, { span: span(block.y, block.h) })}`;
    const content = contentOf(block, locale);
    return `${i + 1}. **${b.roles[block.role]}**${centered}, ${cells}${content ? `: ${content}` : ""}`;
  });
  return [
    `# ${format(b.page, { name: page.name }, locale)}`,
    page.summary,
    format(b.grid, { columns: WIREFRAME_COLUMNS, rows: page.rows }, locale),
    b.phone,
    b.words,
    blocks.join("\n"),
    b.precedence,
  ].join("\n\n");
}
