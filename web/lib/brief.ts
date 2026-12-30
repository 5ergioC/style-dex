import type { Composition, Style } from "@schema/style.schema";
import { cssHintsOf } from "./derive";
import { DEFAULT_LOCALE, format, getMessages, localize, pick, type Locale } from "./i18n";

const bullets = (items: string[] | undefined) => (items?.length ? items.map((item) => `- ${item}`).join("\n") : "");

function section(title: string, body: string | undefined): string {
  return body && body.trim() ? `## ${title}\n\n${body.trim()}\n` : "";
}

/** The layout as text: an agent cannot see the drawing, so its blocks are listed with their cells, unless a page already gives them. */
export function compositionText({ status, hero, hierarchy, structure, wireframe }: Composition, locale: Locale, withCells = true): string {
  const { brief: b, style: s } = getMessages(locale);
  const blocks = wireframe.blocks.map(({ role, form, quiet, x, y, w, h, step }) => {
    const cells = format(b.wireframeBlock, { x1: x + 1, x2: x + w, y1: y + 1, y2: y + h }, locale);
    return `${[quiet && "quiet", form, role].filter(Boolean).join(" ")}: ${cells}${step ? ` (${step})` : ""}`;
  });
  return [
    status === "draft" ? `_${b.compositionDraft}_` : "",
    `**${s.hero}.** ${pick(hero, locale)!.value}`,
    `**${s.hierarchy}:**\n\n${pick(hierarchy, locale)!.value.map((item, i) => `${i + 1}. ${item}`).join("\n")}`,
    `**${s.structure}.** ${pick(structure, locale)!.value}`,
    withCells ? `${format(b.wireframe, { rows: wireframe.rows }, locale)}\n\n${bullets(blocks)}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

/** Path of a style's brief file. English keeps the original /styles/<slug>.md. */
export const briefPath = (slug: string, locale: Locale) => (locale === DEFAULT_LOCALE ? `/styles/${slug}.md` : `/${locale}/briefs/${slug}.md`);

/** English and Spanish aliases together, without repeats (many are the same word in both). */
export function uniqueAliases(style: Style): string[] {
  const seen = new Set<string>();
  return [...style.aliases.en, ...style.aliases.es].filter((alias) => {
    const key = alias.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Markdown brief for an AI agent, in the reader's language with English fallback per field.
 * Without the composition for the mixer, where the page already says what goes where.
 * Used by the copy buttons and by the static /styles/<slug>.md (English) and /<locale>/briefs/<slug>.md files.
 */
export function styleBrief(style: Style, siteUrl = "", locale: Locale = DEFAULT_LOCALE, withComposition = true): string {
  const m = getMessages(locale);
  const b = m.brief;
  const t = <T,>(field: { en: T } | undefined) => pick(field, locale)?.value;
  const name = t(style.name)!;
  const aliases = uniqueAliases(style);
  const facts = [
    `- ${b.kinds}: ${style.kinds.map((kind) => m.common.kinds[kind]).join(", ")}`,
    aliases.length ? `- ${b.alsoCalled}: ${aliases.join(", ")}` : "",
    `- ${b.era}: ${style.origin.era}`,
    style.status === "draft" ? `- ${b.status}: ${m.common.draft} (${b.draftNote})` : "",
    siteUrl ? `- ${b.reference}: ${siteUrl}/${locale}/styles/${style.slug}/` : "",
  ].filter(Boolean);
  const other = locale === DEFAULT_LOCALE ? style.name.es : style.name.en;
  const otherLang = locale === DEFAULT_LOCALE ? "es" : DEFAULT_LOCALE;
  const title = `# ${name}${other && other !== name ? ` (${otherLang}: ${other})` : ""}`;
  const header = [title, "", `> ${t(style.summary)}`, "", ...facts].join("\n");

  const tokens = Object.entries(style.tokens);
  const swatches = style.palette?.swatches.length ? format(b.swatches, { list: style.palette.swatches.join(", ") }) : "";
  const parts = [
    header + "\n",
    section(b.prompt, t(style.prompt)),
    section(b.traits, bullets(t(style.traits))),
    section(m.style.composition, withComposition && style.composition ? compositionText(style.composition, locale) : undefined),
    section(b.useWhen, bullets(t(style.use_when))),
    section(b.avoidWhen, bullets(t(style.avoid_when))),
    section(b.palette, [t(style.palette?.guidance), swatches].filter(Boolean).join("\n\n")),
    section(b.typography, t(style.typography?.guidance)),
    section(b.motion, t(style.motion)),
    section(b.tokens, tokens.length ? "```css\n" + tokens.map(([k, v]) => `${k}: ${v};`).join("\n") + "\n```" : ""),
    section(b.cssHints, bullets(cssHintsOf(style))),
    section(b.checklist, t(style.checklist)?.map((item) => `- [ ] ${item}`).join("\n")),
    section(
      b.examples,
      bullets(
        style.examples.map((ex) => {
          const note = localize(ex.note, locale, ex.lang)?.value;
          return `[${ex.title}](${ex.url})${note ? `: ${note}` : ""}`;
        }),
      ),
    ),
    locale === DEFAULT_LOCALE ? "" : `_${b.fallbackNote}_\n`,
  ];
  return parts.filter(Boolean).join("\n").trim() + "\n";
}

/** Public base URL for absolute links in machine-readable files. Empty means relative links. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
