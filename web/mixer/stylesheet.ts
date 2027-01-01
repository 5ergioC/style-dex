import "server-only";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "@/lib/brief";
import { dataUri } from "./data-uri";

type Rule = { prelude: string; body: string };

const COMMENTS = /\/\*[\s\S]*?\*\//g;

/** The top-level rules of a stylesheet without comments. Braces inside strings do not count. */
function rulesOf(css: string): Rule[] {
  const rules: Rule[] = [];
  let [start, open, depth, quote] = [0, 0, 0, ""];
  for (let i = 0; i < css.length; i++) {
    const char = css[i];
    if (quote) {
      if (char === "\\") i++;
      else if (char === quote) quote = "";
    } else if (char === '"' || char === "'") quote = char;
    else if (char === "{" && depth++ === 0) open = i;
    else if (char === "}" && --depth === 0) {
      rules.push({ prelude: css.slice(start, open).trim(), body: css.slice(open + 1, i) });
      start = i + 1;
    }
  }
  return rules;
}

/** Only what a stylesheet says about one class itself, at any width or preference. */
function rulesFor(css: string, name: string): string {
  return rulesOf(css.replace(COMMENTS, ""))
    .flatMap(({ prelude, body }) => {
      if (/^@(media|container|supports)/.test(prelude)) {
        const inner = rulesFor(body, name);
        return inner ? [`${prelude} {\n${inner}\n}`] : [];
      }
      return prelude.split(/,\s*/).some((selector) => selector === `.${name}`) ? [`.${name} {${body}}`] : [];
    })
    .join("\n\n");
}

/** The drawings go inside the CSS. Pictures are far heavier, so those stay on this site and the copied page links them. */
const withDrawings = (css: string) =>
  css.replace(/url\("\.\.\/drawings\/([\w-]+\.svg)"\)/g, (_, file) => `url("${dataUri(readFileSync(join(process.cwd(), "mixer", "drawings", file), "utf8"))}")`);

/** Outside url() and comments: the copied page has the whole document, so its title is the h1 and its parts are h2. */
const raiseHeadings = (css: string) => css.replace(/url\("[^"]*"\)|\/\*[\s\S]*?\*\/|\bh([34])\b/g, (match, level) => (level ? `h${Number(level) - 2}` : match));

/**
 * The CSS of a page in one style, for someone to take away: the same source files the preview uses, with their readable
 * class names. Written at build time, because the compiled CSS has renamed classes and no comments.
 */
export function stylesheetOf(slug: string): string {
  const read = (...path: string[]) => readFileSync(join(process.cwd(), ...path), "utf8").replaceAll("\r\n", "\n").trim();
  const outfit = join("mixer", "outfits", `${slug}.module.css`);
  const parts = [
    `/* Made with Stylonym (MIT license): ${SITE_URL}/en/styles/${slug}/ */`,
    "*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n}",
    "/* Default values */",
    rulesFor(read("samples", "template.module.css"), "frame"),
    "/* Values of the style */",
    rulesFor(read("samples", slug, "sample.module.css"), "site"),
    read("mixer", "page.module.css"),
    ".frame {\n  border: 0;\n}\n\n.page {\n  min-height: 100vh;\n  align-content: start;\n}",
    existsSync(join(process.cwd(), outfit)) ? withDrawings(read(outfit)) : "",
  ];
  return `${raiseHeadings(parts.filter(Boolean).join("\n\n")).replaceAll('url("/', `url("${SITE_URL}/`)}\n`;
}
