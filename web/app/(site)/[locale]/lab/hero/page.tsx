import type { Metadata } from "next";
import { HeroLab } from "@/components/HeroLab";
import { getMessages, type Locale } from "@/lib/i18n";
import { getStyles } from "@/lib/styles";
import { viewsOf } from "@/lib/view";

/** Prototype page for a new home hero. Not linked from the site and kept out of search engines. */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getMessages(locale).lab.title, robots: { index: false, follow: false } };
}

export default async function HeroLabPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const m = getMessages(locale);
  const styles = viewsOf(getStyles(), locale).map((style) => ({ slug: style.slug, name: style.name.value }));

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{m.lab.title}</h1>
        <p className="lead">{m.lab.lead}</p>
      </div>
      <HeroLab locale={locale as Locale} styles={styles} labels={m.lab} />
    </div>
  );
}
