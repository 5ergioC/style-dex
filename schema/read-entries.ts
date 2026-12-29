import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";

/** Reads a folder of JSON files with one entry each and checks them against a schema. Used by `npm run validate` and by the site's build. */
export function readEntries<T extends { slug: string }>(dir: string, schema: z.ZodType<T>): { entries: T[]; errors: string[]; files: number } {
  const files = readdirSync(dir)
    .filter((file) => file.endsWith(".json"))
    .sort();
  const entries: T[] = [];
  const errors: string[] = [];
  for (const file of files) {
    let raw: unknown;
    try {
      raw = JSON.parse(readFileSync(join(dir, file), "utf8"));
    } catch (error) {
      errors.push(`${file}: invalid JSON (${(error as Error).message})`);
      continue;
    }
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      errors.push(`${file}:\n${z.prettifyError(parsed.error)}`);
      continue;
    }
    // File names are unique, so this also rules out two entries with one slug.
    if (file !== `${parsed.data.slug}.json`) errors.push(`${file}: file name must match slug "${parsed.data.slug}"`);
    entries.push(parsed.data);
  }
  return { entries, errors, files: files.length };
}

/** Styles named in `related` and `derived_from` that do not exist. */
export function unknownReferences(styles: { slug: string; related: string[]; derived_from: string[] }[]): string[] {
  const slugs = new Set(styles.map((style) => style.slug));
  return styles.flatMap((style) =>
    [...style.related, ...style.derived_from].filter((ref) => !slugs.has(ref)).map((ref) => `${style.slug}: references unknown style "${ref}"`),
  );
}
