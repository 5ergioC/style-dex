// Builds research/review-sheet.md: one section per style with names, summary and
// traits in English and Spanish, examples with their check status, and the status of
// each Spanish name taken from research/glossary-es.md.
// Usage (from the repo root): node research/tools/review-sheet.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..", "..");
const stylesDir = join(root, "data", "styles");
const glossaryPath = join(root, "research", "glossary-es.md");
const outPath = join(root, "research", "review-sheet.md");

const cell = (text) => String(text ?? "").replace(/\|/g, "\\|").replace(/\n+/g, " ");
const text = (value, lang) => (typeof value === "string" ? (lang === "en" ? value : "") : value?.[lang] ?? "");

/** Map Spanish style name -> evidence label, from the glossary name tables. */
function readNameEvidence() {
  const evidence = new Map();
  let section = "";
  for (const line of readFileSync(glossaryPath, "utf8").split("\n")) {
    if (line.startsWith("## ")) section = line;
    if (!line.startsWith("| ") || line.startsWith("| Inglés") || line.startsWith("|---")) continue;
    const cols = line.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim());
    if (cols.length < 3) continue;
    const esName = cols[1];
    if (!esName || esName === "—") continue;
    if (section.startsWith("## 1.")) evidence.set(esName, cols[4] ?? "");
    else if (section.startsWith("## 3.")) evidence.set(esName, cols[3] ?? "");
    else if (section.startsWith("## 4.")) evidence.set(esName, "borrador");
  }
  return evidence;
}

function batchOf(style) {
  const note = style.provenance?.note ?? "";
  if (style.provenance?.origin === "ui-ux-pro-max") return { order: 0, label: "Semilla (ui-ux-pro-max)" };
  if (/Batch 3/i.test(note)) return { order: 3, label: "Tanda 3" };
  if (/Batch 2/i.test(note)) return { order: 2, label: "Tanda 2" };
  return { order: 1, label: "Tanda 1 (investigación)" };
}

const nameEvidence = readNameEvidence();
const styles = readdirSync(stylesDir)
  .filter((file) => file.endsWith(".json"))
  .map((file) => JSON.parse(readFileSync(join(stylesDir, file), "utf8")))
  .map((style) => ({ style, batch: batchOf(style), evidence: nameEvidence.get(style.name.es) ?? "sin registrar en el glosario" }))
  .sort((a, b) => a.batch.order - b.batch.order || a.style.slug.localeCompare(b.style.slug));

const isDraftName = (evidence) => /borrador|sin registrar/.test(evidence);
const isWeakName = (evidence) => /débil|parcial/.test(evidence);
const exampleStatus = (example) => (example.checked_at ? `abierto ${example.checked_at}` : "**sin abrir**");

const lines = [];
const out = (line = "") => lines.push(line);

out("# Hoja de revisión de StyleDex");
out();
out(`Generada a partir de \`data/styles/\` (${styles.length} estilos) y de \`research/glossary-es.md\`, con \`node research/tools/review-sheet.mjs\`. Si cambian los datos, se vuelve a generar; no hay que editarla a mano.`);
out();
out("Para cada estilo: nombre, resumen y rasgos en inglés y en español, y los ejemplos con su estado (fecha en que se abrió el enlace). Todo el texto en español es borrador hasta que lo revises. Marca las casillas al revisar; para pasar un estilo a `verified` hay que rellenar `review` en su JSON.");
out();
out("Estado del nombre en español (columna *Evidencia* del glosario): **con fuente**, **decisión** (tuya), **borrador** (elección mía sin fuente) y **débil o parcial** (fuente de un solo uso o que cubre solo parte del nombre).");
out();

// Summary of names to review
const drafts = styles.filter((s) => isDraftName(s.evidence));
const weak = styles.filter((s) => isWeakName(s.evidence));
out(`## Nombres en español en borrador (${drafts.length})`);
out();
out("| Estilo | Inglés | Español (borrador) | Tanda |");
out("|---|---|---|---|");
for (const { style, batch } of drafts) out(`| \`${style.slug}\` | ${cell(style.name.en)} | ${cell(style.name.es)} | ${batch.label} |`);
out();
out(`## Nombres con fuente débil o parcial (${weak.length})`);
out();
out("| Estilo | Inglés | Español | Evidencia |");
out("|---|---|---|---|");
for (const { style, evidence } of weak) out(`| \`${style.slug}\` | ${cell(style.name.en)} | ${cell(style.name.es)} | ${cell(evidence)} |`);
out();

// Index
out("## Índice");
out();
out("| # | Estilo | Inglés | Español | Nombre ES | Ejemplos abiertos | Tanda |");
out("|---|---|---|---|---|---|---|");
styles.forEach(({ style, batch, evidence }, i) => {
  const opened = style.examples.filter((e) => e.checked_at).length;
  out(`| ${i + 1} | [\`${style.slug}\`](#${style.slug}) | ${cell(style.name.en)} | ${cell(style.name.es)} | ${cell(evidence)} | ${opened}/${style.examples.length} | ${batch.label} |`);
});
out();

// One section per style
styles.forEach(({ style, batch, evidence }, i) => {
  out(`## ${style.slug}`);
  out();
  out(`**${i + 1}. ${style.name.en}** · **${style.name.es}** · nombre ES: ${evidence} · ${batch.label} · kinds: ${style.kinds.join(", ")}`);
  out();
  out("- [ ] Inglés revisado");
  out("- [ ] Español revisado");
  out();
  out("| | English | Español |");
  out("|---|---|---|");
  out(`| Nombre | ${cell(style.name.en)} | ${cell(style.name.es)} |`);
  out(`| Alias | ${cell(style.aliases.en.join("; "))} | ${cell(style.aliases.es.join("; "))} |`);
  out(`| Resumen | ${cell(text(style.summary, "en"))} | ${cell(text(style.summary, "es"))} |`);
  const traitCount = Math.max(style.traits.en.length, style.traits.es?.length ?? 0);
  for (let t = 0; t < traitCount; t++) out(`| Rasgo ${t + 1} | ${cell(style.traits.en[t])} | ${cell(style.traits.es?.[t])} |`);
  out();
  out("Ejemplos:");
  out();
  for (const example of style.examples) {
    const lang = example.lang ? `, título en ${example.lang}` : "";
    out(`- [${cell(example.title)}](${example.url}): ${example.type}, licencia ${example.license ?? "n/a"}${lang}; ${exampleStatus(example)}`);
  }
  if (!style.examples.length) out("- **Sin ejemplos.**");
  out();
});

writeFileSync(outPath, lines.join("\n").replace(/\n+$/, "\n"));
console.log(`review-sheet.md: ${styles.length} styles, ${drafts.length} draft names, ${weak.length} weak names`);
