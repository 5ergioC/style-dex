// Builds docs/review/review-page/index.html: a local page for Sergio to review entries before they are
// marked verified. One entry per screen: emblem, live sample, English and Spanish side by side, examples
// with their check dates, and a checklist to answer in chat. It is not part of the site build.
//   node docs/review/tools/build-review-page.mjs
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..", "..", "..");
const out = path.join(root, "docs", "review", "review-page");
const batches = JSON.parse(readFileSync(path.join(import.meta.dirname, "batches.json"), "utf8"));

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const loc = (v, lang) => (v == null ? "" : typeof v === "string" ? (lang === "en" ? v : "") : (v[lang] ?? ""));
const list = (items) => (items?.length ? `<ul>${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : `<p class="none">None</p>`);

const styles = Object.fromEntries(
  readdirSync(path.join(root, "data", "styles"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const d = JSON.parse(readFileSync(path.join(root, "data", "styles", f), "utf8"));
      return [d.slug, d];
    }),
);

function entry(slug, n, total, batchName) {
  const d = styles[slug];
  if (!d) throw new Error(`Unknown slug in batches.json: ${slug}`);
  const aliases = (lang) => (d.aliases?.[lang] ?? []).join(", ");
  const examples = (d.examples ?? [])
    .map(
      (e) => `<li><a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.title)}</a>
        <span class="meta">checked ${esc(e.checked_at ?? "never")} · licence ${esc(e.license ?? "none")}</span>
        <span class="note">${esc(loc(e.note, "en"))}</span></li>`,
    )
    .join("");
  return `<section class="entry" id="${slug}">
  <header>
    <p class="count">${esc(batchName)} · ${n} of ${total} · <code>${slug}</code> · status: ${esc(d.status)}</p>
    <h2>${esc(loc(d.name, "en"))} <span class="es">${esc(loc(d.name, "es"))}</span></h2>
  </header>
  <div class="visuals">
    <figure><img src="../../../web/public/emblems/${slug}.webp" alt="Emblem"><figcaption>Gallery emblem</figcaption></figure>
    <figure><img src="../img/samples/${slug}-1280.webp" alt="Live sample at 1280 px"><figcaption>Live sample, 1280 px</figcaption></figure>
  </div>
  <div class="cols">
    <div><h3>English</h3>
      <p class="label">Aliases</p><p>${esc(aliases("en")) || "None"}</p>
      <p class="label">Summary</p><p>${esc(loc(d.summary, "en"))}</p>
      <p class="label">Traits</p>${list(d.traits?.en)}
      <p class="label">Origin</p><p>${esc(loc(d.origin?.notes, "en"))}</p>
    </div>
    <div lang="es"><h3>Español</h3>
      <p class="label">Alias</p><p>${esc(aliases("es")) || "Ninguno"}</p>
      <p class="label">Resumen</p><p>${esc(loc(d.summary, "es"))}</p>
      <p class="label">Rasgos</p>${list(d.traits?.es)}
      <p class="label">Origen</p><p>${esc(loc(d.origin?.notes, "es"))}</p>
    </div>
  </div>
  <h3>Examples</h3><ol class="examples">${examples}</ol>
  <p class="meta">${(d.sources ?? []).length} sources · provenance: ${esc(d.provenance?.note)}</p>
  <div class="check">
    <p><strong>Answer in chat</strong>, for example "${esc(slug)}: ok" or "${esc(slug)}: summary ES, change …"</p>
    <label><input type="checkbox"> English name, summary and traits are right</label>
    <label><input type="checkbox"> Spanish name, summary and traits are right</label>
    <label><input type="checkbox"> Emblem and live sample look like the style</label>
    <label><input type="checkbox"> At least one example shows the style today</label>
  </div>
</section>`;
}

const sections = [];
const toc = [];
for (const batch of batches) {
  toc.push(`<li><strong>${esc(batch.name)}</strong>: ${batch.slugs.map((s) => `<a href="#${s}">${esc(loc(styles[s]?.name, "en"))}</a>`).join(", ")}</li>`);
  batch.slugs.forEach((slug, i) => sections.push(entry(slug, i + 1, batch.slugs.length, batch.name)));
}

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>StyleDex review</title>
<style>
  :root { --bg: #fafaf8; --fg: #161616; --muted: #5a5a5a; --line: #dcdcd6; --accent: #1f4ed8; }
  * { box-sizing: border-box; }
  html { scroll-snap-type: y proximity; }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 16px/1.5 system-ui, "Segoe UI", sans-serif; }
  .intro, .entry { min-height: 100vh; scroll-snap-align: start; padding: 32px max(16px, 5vw); border-bottom: 1px solid var(--line); }
  h1 { margin: 0 0 8px; font-size: 32px; }
  h2 { margin: 4px 0 16px; font-size: 30px; }
  h2 .es { color: var(--muted); font-weight: 400; margin-left: 12px; }
  h3 { margin: 24px 0 8px; font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
  .count, .meta, .label, figcaption { font-size: 13px; color: var(--muted); }
  .label { margin: 12px 0 2px; font-weight: 600; }
  .visuals { display: grid; grid-template-columns: 2fr 3fr; gap: 16px; align-items: start; }
  figure { margin: 0; }
  figure img { display: block; width: 100%; border: 1px solid var(--line); }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
  .cols p, .cols ul { margin: 0; }
  .examples li { margin-bottom: 10px; }
  .examples .meta, .examples .note { display: block; }
  .examples .note { font-size: 14px; color: #333; }
  .check { margin-top: 24px; padding: 16px; border: 1px solid var(--line); background: #fff; display: grid; gap: 6px; }
  .check p { margin: 0 0 6px; }
  a { color: var(--accent); }
  .none { color: var(--muted); }
  @media (max-width: 760px) { .visuals, .cols { grid-template-columns: 1fr; } }
</style>
</head>
<body>
<section class="intro">
  <h1>StyleDex review</h1>
  <p>Local page for reviewing entries before they become <em>verified</em>. It is not part of the site. One entry per screen; scroll or use the links. For each entry, answer in chat which parts are fine and what to change. Only the entries you approve by name will be marked verified, with your name and today's date.</p>
  <ul>${toc.join("")}</ul>
</section>
${sections.join("\n")}
</body>
</html>`;

mkdirSync(out, { recursive: true });
writeFileSync(path.join(out, "index.html"), html);
console.log(`review page: ${sections.length} entries`);
