import "server-only";
import path from "node:path";
import { readEntries, unknownReferences } from "@schema/read-entries";
import { StyleSchema, type Style } from "@schema/style.schema";

let cache: Style[] | null = null;

/**
 * Reads and validates every file in data/styles at build time.
 * Throws (and so fails `next build`) when any file does not match the shared schema.
 */
export function getStyles(): Style[] {
  if (cache) return cache;
  const { entries, errors } = readEntries(path.join(process.cwd(), "..", "data", "styles"), StyleSchema);
  errors.push(...unknownReferences(entries));
  if (errors.length) throw new Error(`Stylonym data does not match schema/style.schema.ts:\n\n${errors.join("\n\n")}`);
  cache = entries.sort((a, b) => a.name.en.localeCompare(b.name.en));
  return cache;
}

export function getStyle(slug: string): Style | undefined {
  return getStyles().find((s) => s.slug === slug);
}
