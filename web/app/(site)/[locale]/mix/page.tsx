import type { Metadata } from "next";
import { SITE_URL, styleBrief } from "@/lib/brief";
import { compareText, pageAlternates, pick } from "@/lib/i18n";
import { getStyles } from "@/lib/styles";
import { copyFor } from "@/mixer/copy";
import { Mixer } from "@/mixer/Mixer";

type Params = { params: Promise<{ locale: string }> };

/** Styles with rules of their own in mixer/mixer.module.css. */
const DRESSED = ["bauhaus", "neubrutalism", "y2k"];

/** Prototype: nothing links here and search engines are told to skip it. */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const { ui } = copyFor(locale);
  return { title: ui.title, description: ui.lead, robots: { index: false }, alternates: pageAlternates(locale, "mix/") };
}

export default async function MixPage({ params }: Params) {
  const { locale } = await params;
  const { ui } = copyFor(locale);
  const compare = compareText(locale);
  const styles = getStyles()
    .map((style) => ({ slug: style.slug, name: pick(style.name, locale)!.value, brief: styleBrief(style, SITE_URL, locale) }))
    .sort((a, b) => compare(a.name, b.name));

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{ui.title}</h1>
        <p className="lead">{ui.lead}</p>
      </div>
      <Mixer locale={locale} styles={styles} dressed={DRESSED} />
    </div>
  );
}
