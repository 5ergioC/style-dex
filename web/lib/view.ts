import type { Kind, Style, Wireframe } from "@schema/style.schema";
import { styleBrief, SITE_URL } from "./brief";
import { allAliases, decadeOf, moodsOf, techOf, type Mood, type Tech } from "./derive";
import { compareText, pick, type Locale, type Localized } from "./i18n";

/** Serializable, localized summary of a style for client components (gallery, compare, picker). */
export type StyleView = {
  slug: string;
  name: Localized<string>;
  nameEn: string;
  kinds: Kind[];
  tags: string[];
  summary: Localized<string>;
  traits: Localized<string[]>;
  composition?: { wireframe: Wireframe; hierarchy: Localized<string[]>; status: "draft" | "verified" };
  era: Localized<string>;
  decade: string | null;
  moods: Mood[];
  /** True when moods were inferred from traits because the entry records none. */
  moodsInferred: boolean;
  complexity?: string;
  performance?: string;
  accessibility?: string;
  tech: Tech;
  status: "draft" | "verified";
  swatches: string[];
  palette?: Localized<string>;
  prompt?: Localized<string>;
  related: string[];
  brief: string;
  /** Lowercased names and aliases in every language, for search. */
  search: string;
};

export function toView(style: Style, locale: Locale): StyleView {
  const names = [style.name.en, style.name.es, ...allAliases(style)].filter(Boolean) as string[];
  return {
    slug: style.slug,
    name: pick(style.name, locale)!,
    nameEn: style.name.en,
    kinds: style.kinds,
    tags: style.tags,
    summary: pick(style.summary, locale)!,
    traits: pick(style.traits, locale)!,
    composition: style.composition && {
      wireframe: style.composition.wireframe,
      hierarchy: pick(style.composition.hierarchy, locale)!,
      status: style.composition.status,
    },
    era: pick({ en: style.origin.era }, locale)!,
    decade: decadeOf(style.origin.era),
    moods: moodsOf(style).moods,
    moodsInferred: moodsOf(style).inferred,
    complexity: style.ratings?.complexity,
    performance: style.ratings?.performance,
    accessibility: style.ratings?.accessibility,
    tech: techOf(style),
    status: style.status,
    swatches: style.palette?.swatches ?? [],
    palette: pick(style.palette?.guidance, locale),
    prompt: pick(style.prompt, locale),
    related: style.related,
    brief: styleBrief(style, SITE_URL, locale),
    search: names.join(" | ").toLowerCase(),
  };
}

/** First sentence of the summary, without the leading "Name:" the seed data adds. */
export function oneLine(view: Pick<StyleView, "summary" | "nameEn" | "name">): string {
  const text = view.summary.value.replace(new RegExp(`^(${escape(view.nameEn)}|${escape(view.name.value)})\\s*:\\s*`, "i"), "");
  const first = text.split(/(?<=\.)\s/)[0];
  return first.charAt(0).toUpperCase() + first.slice(1);
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Views of every style in the locale, sorted by their name in that locale. */
export function viewsOf(styles: Style[], locale: Locale): (StyleView & { line: string })[] {
  const compare = compareText(locale);
  return styles
    .map((style) => {
      const view = toView(style, locale);
      return { ...view, line: oneLine(view) };
    })
    .sort((a, b) => compare(a.name.value, b.name.value));
}
