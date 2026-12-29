import type { Metadata } from "next";
import { Compare } from "@/components/Compare";
import { getMessages, pageAlternates } from "@/lib/i18n";
import { getStyles } from "@/lib/styles";
import { viewsOf } from "@/lib/view";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale).compare;
  return { title: m.title, description: m.description, alternates: pageAlternates(locale, "compare/") };
}

export default async function ComparePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const m = getMessages(locale);
  const styles = viewsOf(getStyles(), locale);

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{m.compare.title}</h1>
        <p className="lead">{m.compare.lead}</p>
      </div>
      <Compare
        locale={locale}
        styles={styles}
        sampleCopy={m.sample}
        labels={{
          ...m.compare,
          traits: m.style.traits,
          composition: m.style.composition,
          palette: m.style.palette,
          era: m.style.era,
          ratings: m.style.ratings,
          prompt: m.style.prompt,
          copyBrief: m.common.copyBrief,
          copied: m.common.copied,
          copyFailed: m.common.copyFailed,
          draft: m.common.draft,
          notRecorded: m.common.none,
          notTranslated: m.common.notTranslated,
          ratingNames: m.common.ratings,
        }}
      />
    </div>
  );
}
