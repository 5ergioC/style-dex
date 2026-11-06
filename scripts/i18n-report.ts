import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

type Json = Record<string, any>;
const DIR = join(import.meta.dirname, "..", "data", "styles");
const styles: Json[] = readdirSync(DIR).filter((f) => f.endsWith(".json")).sort().map((f) => JSON.parse(readFileSync(join(DIR, f), "utf8")));
const strict = process.argv.includes("--strict");

const present = (v: unknown) => (Array.isArray(v) ? v.length > 0 : Boolean(v));
const get = (o: Json, path: string[]) => path.reduce<any>((cur, k) => (cur == null ? undefined : cur[k]), o);

// Localized fields: need {en, es}. A style only owes a field it has in English.
const LOCALIZED: [string, string[]][] = [
  ["name", ["name"]], ["summary", ["summary"]], ["traits", ["traits"]], ["use_when", ["use_when"]], ["avoid_when", ["avoid_when"]],
  ["palette.guidance", ["palette", "guidance"]], ["typography.guidance", ["typography", "guidance"]], ["motion", ["motion"]],
  ["checklist", ["checklist"]], ["prompt", ["prompt"]], ["origin.notes", ["origin", "notes"]],
];

const problems: string[] = [];
const cover: Record<string, [number, number]> = {};
for (const s of styles) {
  for (const [label, path] of LOCALIZED) {
    const v = get(s, path);
    if (!v?.en || !present(v.en)) continue;
    cover[label] ??= [0, 0];
    cover[label][1]++;
    if (present(v.es)) {
      cover[label][0]++;
      if (label !== "name" && JSON.stringify(v.es) === JSON.stringify(v.en)) problems.push(`${s.slug}: ${label}.es is identical to English`);
    } else problems.push(`${s.slug}: ${label}.es missing`);
  }
  if (!present(s.aliases?.es)) problems.push(`${s.slug}: aliases.es empty`);
  const notes: [string, unknown][] = [
    ["ratings.notes", s.ratings?.notes],
    ...(s.examples ?? []).map((e: Json, i: number): [string, unknown] => [`examples[${i}].note`, e.note]),
    ...(s.sources ?? []).map((e: Json, i: number): [string, unknown] => [`sources[${i}].note`, e.note]),
  ];
  for (const [label, note] of notes) {
    if (typeof note === "string") problems.push(`${s.slug}: ${label} is English-only text (use {"en","es"})`);
    else if (note && !(note as Json).es) problems.push(`${s.slug}: ${label}.es missing`);
  }
}

console.log(`Spanish coverage over ${styles.length} styles`);
for (const [label, [done, owed]] of Object.entries(cover)) console.log(`  ${label.padEnd(22)} ${done}/${owed}`);
console.log(`\n${problems.length} item(s) to fix`);
const byKind = new Map<string, number>();
for (const p of problems) byKind.set(p.replace(/^[^:]+: /, "").replace(/\[\d+\]/, "[n]"), (byKind.get(p.replace(/^[^:]+: /, "").replace(/\[\d+\]/, "[n]")) ?? 0) + 1);
for (const [k, n] of [...byKind].sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log(`  ${String(n).padStart(4)}  ${k}`);
if (strict && problems.length) process.exit(1);
