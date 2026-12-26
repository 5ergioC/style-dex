import "server-only";
import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import { StyleSchema, type Style } from "@schema/style.schema";

const DATA_DIR = path.join(process.cwd(), "..", "data", "styles");

let cache: Style[] | null = null;

/**
 * Reads and validates every file in data/styles at build time.
 * Throws (and so fails `next build`) when any file does not match the shared schema.
 */
export function getStyles(): Style[] {
  if (cache) return cache;

  const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".json")).sort();
  const styles: Style[] = [];
  const errors: string[] = [];

  for (const file of files) {
    let raw: unknown;
    try {
      raw = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), "utf8"));
    } catch (error) {
      errors.push(`${file}: invalid JSON (${(error as Error).message})`);
      continue;
    }
    const parsed = StyleSchema.safeParse(raw);
    if (!parsed.success) {
      errors.push(`${file}:\n${z.prettifyError(parsed.error)}`);
      continue;
    }
    if (file !== `${parsed.data.slug}.json`) errors.push(`${file}: file name must match slug "${parsed.data.slug}"`);
    styles.push(parsed.data);
  }

  const slugs = new Set(styles.map((s) => s.slug));
  if (slugs.size !== styles.length) errors.push("duplicate slugs in data/styles");
  for (const style of styles) {
    for (const ref of [...style.related, ...style.derived_from]) {
      if (!slugs.has(ref)) errors.push(`${style.slug}: references unknown style "${ref}"`);
    }
  }

  if (errors.length) {
    throw new Error(`Stylonym data does not match schema/style.schema.ts:\n\n${errors.join("\n\n")}`);
  }

  cache = styles.sort((a, b) => a.name.en.localeCompare(b.name.en));
  return cache;
}

export function getStyle(slug: string): Style | undefined {
  return getStyles().find((s) => s.slug === slug);
}
