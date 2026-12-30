import type { Metadata } from "next";
import { compositionText, SITE_URL, styleBrief, uniqueAliases } from "@/lib/brief";
import { compareText, getMessages, pageAlternates, pick } from "@/lib/i18n";
import { getStyles } from "@/lib/styles";
import { getPairings, getWireframes } from "@/lib/wireframes";
import { copyFor } from "@/mixer/copy";
import { Mixer } from "@/mixer/Mixer";
import { inLanguage } from "@/mixer/pages";

type Params = { params: Promise<{ locale: string }> };

/** Not in the menu yet, and search engines are told to skip it: see docs/mixer-plan.md. */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const { ui } = copyFor(locale);
  return { title: ui.title, description: ui.lead, robots: { index: false }, alternates: pageAlternates(locale, "mix/") };
}

export default async function MixPage({ params }: Params) {
  const { locale } = await params;
  const { ui } = copyFor(locale);
  const compare = compareText(locale);
  const pages = getWireframes()
    .map((page) => inLanguage(page, locale))
    .sort((a, b) => compare(a.name, b.name));
  const pairings = getPairings();
  const styles = getStyles()
    .map((style) => ({ slug: style.slug, name: pick(style.name, locale)!.value, search: [...Object.values(style.name), ...uniqueAliases(style)].join(" "), brief: styleBrief(style, SITE_URL, locale, false), best: pairings[style.slug], avoid: pick(style.avoid_when, locale)?.value ?? [], hero: pick(style.composition?.hero, locale)?.value, composition: style.composition && `## ${getMessages(locale).style.composition}\n\n${compositionText(style.composition, locale, false)}` }))
    .sort((a, b) => compare(a.name, b.name));

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{ui.title}</h1>
        <p className="lead">{ui.lead}</p>
      </div>
      <Mixer locale={locale} pages={pages} styles={styles} />
    </div>
  );
}
