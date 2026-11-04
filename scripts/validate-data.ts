import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { StyleSchema, type Style } from "../schema/style.schema";

const DIR = join(import.meta.dirname, "..", "data", "styles");
const files = readdirSync(DIR).filter((f) => f.endsWith(".json")).sort();

const styles = new Map<string, Style>();
const errors: string[] = [];

for (const file of files) {
  let raw: unknown;
  try {
    raw = JSON.parse(readFileSync(join(DIR, file), "utf8"));
  } catch (e) {
    errors.push(`${file}: invalid JSON (${(e as Error).message})`);
    continue;
  }
  const parsed = StyleSchema.safeParse(raw);
  if (!parsed.success) {
    errors.push(`${file}:\n${z.prettifyError(parsed.error)}`);
    continue;
  }
  const style = parsed.data;
  if (file !== `${style.slug}.json`) errors.push(`${file}: file name must match slug "${style.slug}"`);
  if (styles.has(style.slug)) errors.push(`${file}: duplicate slug "${style.slug}"`);
  styles.set(style.slug, style);
}

for (const style of styles.values()) {
  for (const ref of [...style.related, ...style.derived_from]) {
    if (!styles.has(ref)) errors.push(`${style.slug}: references unknown style "${ref}"`);
  }
}

const verified = [...styles.values()].filter((s) => s.status === "verified").length;
console.log(`${styles.size} styles read (${verified} verified, ${styles.size - verified} draft) from ${files.length} files`);

if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n\n${errors.join("\n\n")}`);
  process.exit(1);
}
console.log("OK: every file matches the schema");
