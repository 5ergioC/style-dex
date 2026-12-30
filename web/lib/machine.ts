import "server-only";
import type { Style } from "@schema/style.schema";
import { briefPath, SITE_URL, styleBrief } from "./brief";
import { DEFAULT_LOCALE, getMessages, LOCALES, localize, pick, type Locale } from "./i18n";
import { getStyle, getStyles } from "./styles";
import { getPairings, getWireframes } from "./wireframes";
import { inLanguage } from "@/mixer/pages";

/** Locales that get their own /<locale>/ machine-readable files; English keeps the root paths. */
export const translatedLocales = () => LOCALES.filter((locale) => locale !== DEFAULT_LOCALE);

const prefix = (locale: Locale) => (locale === DEFAULT_LOCALE ? "" : `/${locale}`);
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const stripName = (summary: string, name: string) => summary.replace(new RegExp(`^${escapeRegExp(name)}\\s*:\\s*`), "");

/** llms.txt (https://llmstxt.org) in one language: what the site is and where the agent-readable files live. */
export function llmsTxt(locale: Locale): string {
  const m = getMessages(locale).machine;
  const lines = [
    "# Stylonym",
    "",
    `> ${m.lead}`,
    "",
    m.note,
    "",
    `## ${m.data}`,
    "",
    `- [styles.json](${SITE_URL}${prefix(locale)}/styles.json): ${m.json}`,
    "",
    `## ${m.styles}`,
    "",
    ...getStyles().map((s) => {
      const name = pick(s.name, locale)!.value;
      const summary = stripName(pick(s.summary, locale)!.value, name);
      return `- [${name}](${SITE_URL}${briefPath(s.slug, locale)}): ${summary}${s.status === "draft" ? ` (${m.draft})` : ""}`;
    }),
    "",
    `## ${m.otherLanguages}`,
    "",
    ...LOCALES.filter((l) => l !== locale).map((l) => `- [${l}](${SITE_URL}${prefix(l)}/llms.txt)`),
    "",
  ];
  return lines.join("\n");
}

/** Every localized field resolved to one language (English fallback), for a per-language styles.json. */
function localizedStyle(style: Style, locale: Locale) {
  const t = <T,>(field: { en: T } | undefined) => pick(field, locale)?.value;
  return {
    ...style,
    name: t(style.name),
    summary: t(style.summary),
    traits: t(style.traits),
    composition: style.composition && {
      ...style.composition,
      hero: t(style.composition.hero),
      hierarchy: t(style.composition.hierarchy),
      structure: t(style.composition.structure),
    },
    use_when: t(style.use_when),
    avoid_when: t(style.avoid_when),
    palette: style.palette && { ...style.palette, guidance: t(style.palette.guidance) },
    typography: style.typography && { guidance: t(style.typography.guidance) },
    motion: t(style.motion),
    checklist: t(style.checklist),
    prompt: t(style.prompt),
    origin: { ...style.origin, notes: t(style.origin.notes) },
    tech: style.tech && { ...style.tech, notes: t(style.tech.notes) },
    ratings: style.ratings && { ...style.ratings, notes: localize(style.ratings.notes, locale)?.value },
    examples: style.examples.map((ex) => ({ ...ex, note: localize(ex.note, locale, ex.lang)?.value })),
    sources: style.sources.map((src) => ({ ...src, note: localize(src.note, locale, src.lang)?.value })),
  };
}

/** styles.json. English keeps the full multilingual records; other languages get one-language records. */
export function stylesJson(locale: Locale): string {
  const styles = getStyles();
  const [wireframes, pairings] = [getWireframes(), getPairings()];
  const body = {
    name: "Stylonym",
    language: locale,
    description: getMessages(locale).machine.description,
    license: { code: "MIT", content: "CC BY 4.0", note: "Entries with provenance.origin = ui-ux-pro-max keep the MIT notice of that dataset." },
    count: styles.length,
    styles: styles.map((style) => ({
      ...(locale === DEFAULT_LOCALE ? style : localizedStyle(style, locale)),
      urls: {
        page: `${SITE_URL}/${locale}/styles/${style.slug}/`,
        markdown: `${SITE_URL}${briefPath(style.slug, locale)}`,
      },
      /** Wireframes that suit it, best first. */
      wireframes: pairings[style.slug],
    })),
    /** Whole pages that belong to no style, on a grid of 12 columns. */
    wireframes: locale === DEFAULT_LOCALE ? wireframes : wireframes.map((wireframe) => inLanguage(wireframe, locale)),
  };
  return JSON.stringify(body, null, 2);
}

/** The brief for "<slug>.md" in a language, or null for an unknown slug. */
export function briefFile(file: string, locale: Locale): string | null {
  const style = getStyle(file.replace(/\.md$/, ""));
  return style ? styleBrief(style, SITE_URL, locale) : null;
}

export const textResponse = (body: string | null, type: string) =>
  body === null ? new Response("Not found", { status: 404 }) : new Response(body, { headers: { "Content-Type": `${type}; charset=utf-8` } });
