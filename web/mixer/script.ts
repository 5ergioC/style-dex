import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

/** The same source that moves the preview, as JavaScript without its imports and exports. */
const plain = (file: string) =>
  ts
    .transpileModule(readFileSync(join(process.cwd(), "mixer", "motion", `${file}.ts`), "utf8").replaceAll("\r\n", "\n"), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } })
    .outputText.replace(/^export default .*\n/m, "")
    .replace(/^export /gm, "")
    .replaceAll("    ", "  ")
    .trim();

/** The script of a page in a style that moves, for someone to take away. Written at build time, like ./stylesheet.ts. */
export const scriptOf = (slug: string): string => `${plain("play")}\n\n${plain(slug)}\n\nplay(document.querySelector("[data-page]"), motion);\n`;
