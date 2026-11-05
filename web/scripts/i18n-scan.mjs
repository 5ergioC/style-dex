// Lists English text that shows up on the built Spanish pages (web/out/<locale>/**/index.html).
// Skipped, because they are expected: code (<pre>, <code>, <script>, <style>), decorative content
// (aria-hidden, <svg>), and any element marked with a lang other than the page's (lang="en" passages
// are deliberate fallbacks). Run `npm run build` first. Usage: node scripts/i18n-scan.mjs [locale] [--strict]
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const args = process.argv.slice(2);
const locale = args.find((a) => !a.startsWith("--")) ?? "es";
const strict = args.includes("--strict");
const out = join(import.meta.dirname, "..", "out");
const root = join(out, locale);

// Function words that are English-only (absent from Spanish), so two of them in one text node mean English.
const ENGLISH = new Set(
  "the and with of to is are this that your you from for by it its be or when which an not was were has have can will into than their they these those then what how".split(" "),
);
const SKIP_TAGS = new Set(["script", "style", "pre", "code", "svg", "template", "noscript"]);
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const ATTRS = ["aria-label", "title", "placeholder", "alt"];

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));

/** License identifiers (SPDX, "CC-BY-4.0") are codes, not prose. */
const LICENSE_ID = /^[·s]*[A-Za-z0-9.+-]+(?:-or-later|-only)?$/;

function looksEnglish(text) {
  if (LICENSE_ID.test(text)) return false;
  const words = text.toLowerCase().match(/[a-z']+/g) ?? [];
  const hits = words.filter((w) => ENGLISH.has(w)).length;
  return hits >= 2 || (words.length >= 2 && words.length <= 4 && hits >= 1);
}

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    else if (name.endsWith(".html")) yield path;
  }
}

/** Walks tags with a stack; yields visible text and translatable attributes outside skipped subtrees. */
function* visibleText(html) {
  const stack = []; // each entry: { tag, skip }
  const skipping = () => stack.some((e) => e.skip);
  const tagRe = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>|([^<]+)/g;
  let m;
  while ((m = tagRe.exec(html))) {
    const [, closing, rawTag, attrs = "", selfClosing, text] = m;
    if (text !== undefined) {
      if (!skipping()) {
        const clean = decode(text).replace(/\s+/g, " ").trim();
        if (clean) yield clean;
      }
      continue;
    }
    if (!rawTag) continue;
    const tag = rawTag.toLowerCase();
    if (closing) {
      const at = stack.map((e) => e.tag).lastIndexOf(tag);
      if (at >= 0) stack.length = at;
      continue;
    }
    const lang = attrs.match(/\blang="([^"]+)"/)?.[1];
    const skip = SKIP_TAGS.has(tag) || /aria-hidden="true"/.test(attrs) || (lang !== undefined && !lang.startsWith(locale));
    if (!skipping() && !skip) {
      for (const name of ATTRS) {
        const value = attrs.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
        if (value) yield `[${name}] ${decode(value)}`;
      }
    }
    if (!VOID.has(tag) && !selfClosing) stack.push({ tag, skip });
  }
}

const found = new Map(); // text -> Set(pages)
let pages = 0;
for (const file of htmlFiles(root)) {
  pages++;
  const html = readFileSync(file, "utf8");
  const body = html.slice(html.indexOf("<body"));
  for (const text of visibleText(body)) {
    if (!looksEnglish(text.replace(/^\[[\w-]+\] /, ""))) continue;
    const page = "/" + relative(out, file).replace(/\\/g, "/").replace(/index\.html$/, "");
    if (!found.has(text)) found.set(text, new Set());
    found.get(text).add(page);
  }
}

console.log(`i18n:scan ${locale}: ${pages} pages, ${found.size} distinct English-looking text(s) outside code and lang="en" passages`);
for (const [text, where] of [...found].sort((a, b) => b[1].size - a[1].size)) {
  const list = [...where];
  console.log(`- "${text.length > 140 ? text.slice(0, 140) + "…" : text}"\n    ${list.length} page(s): ${list.slice(0, 3).join(", ")}${list.length > 3 ? ", …" : ""}`);
}
if (strict && found.size) process.exit(1);
