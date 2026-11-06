// Fails when messages/en.json and any other messages/<locale>.json do not have the same keys,
// or when a string's {placeholders} differ between English and the translation.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(import.meta.dirname, "..", "messages");
const load = (file) => JSON.parse(readFileSync(join(dir, file), "utf8"));

/** Flattens nested messages to "a.b.c" -> string. */
function flatten(node, prefix = "", out = new Map()) {
  for (const [key, value] of Object.entries(node)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object") flatten(value, path, out);
    else out.set(path, String(value));
  }
  return out;
}

const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");

const base = flatten(load("en.json"));
const problems = [];
for (const file of readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "en.json")) {
  const other = flatten(load(file));
  for (const key of base.keys()) if (!other.has(key)) problems.push(`${file}: missing "${key}"`);
  for (const key of other.keys()) if (!base.has(key)) problems.push(`${file}: "${key}" is not in en.json`);
  for (const [key, text] of other) {
    if (base.has(key) && placeholders(text) !== placeholders(base.get(key))) {
      problems.push(`${file}: "${key}" placeholders {${placeholders(text)}} differ from en.json {${placeholders(base.get(key))}}`);
    }
  }
}

if (problems.length) {
  console.error(`i18n:check found ${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  process.exit(1);
}
console.log(`i18n:check ok: ${base.size} keys match in every messages file.`);
