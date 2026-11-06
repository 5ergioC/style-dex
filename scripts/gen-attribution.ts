import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Lib = { name: string; url: string; license?: string | null };
const root = join(import.meta.dirname, "..");
const dir = join(root, "data", "styles");

const libs = new Map<string, { name: string; url: string; license: string | null; styles: Set<string> }>();
for (const file of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
  const style = JSON.parse(readFileSync(join(dir, file), "utf8"));
  for (const lib of (style.tech?.libraries ?? []) as Lib[]) {
    const key = lib.name.replace(/\s*\(.*$/, "").trim().toLowerCase();
    const entry = libs.get(key) ?? { name: lib.name.replace(/\s*\(.*$/, "").trim(), url: lib.url, license: null, styles: new Set<string>() };
    entry.license ??= lib.license ?? null;
    entry.styles.add(style.slug);
    libs.set(key, entry);
  }
}

const rows = [...libs.values()]
  .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }))
  .map((l) => `| [${l.name}](${l.url}) | ${l.license ?? "not recorded; see its site"} | ${[...l.styles].sort().join(", ")} |`);
const table = ["| Project | License | Styles |", "|---|---|---|", ...rows].join("\n");

const path = join(root, "ATTRIBUTION.md");
const text = readFileSync(path, "utf8");
const start = "<!-- libraries:start -->";
const end = "<!-- libraries:end -->";
const a = text.indexOf(start);
const b = text.indexOf(end);
if (a < 0 || b < a) throw new Error("ATTRIBUTION.md needs the libraries:start and libraries:end markers");
writeFileSync(path, `${text.slice(0, a + start.length)}\n${table}\n${text.slice(b)}`);
console.log(`ATTRIBUTION.md updated: ${rows.length} libraries`);
