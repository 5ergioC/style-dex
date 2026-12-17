import { Gallery } from "@/components/Gallery";
import { HomeHero } from "@/components/HomeHero";
import { getMessages, type Locale } from "@/lib/i18n";
import { getStyles } from "@/lib/styles";
import { viewsOf } from "@/lib/view";

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const m = getMessages(locale);
  const styles = viewsOf(getStyles(), locale);

  return (
    <div className="wrap">
      <HomeHero locale={locale as Locale} styles={styles} kindLabels={m.common.kinds} labels={{ ...m.home, pick: m.nav.pick }} />
      <h2 id="styles" className="gallery-heading">
        {m.gallery.title}
      </h2>
      <Gallery
        locale={locale}
        styles={styles}
        kindLabels={m.common.kinds}
        labels={{
          ...m.gallery,
          any: m.common.any,
          draft: m.common.draft,
          verified: m.common.verified,
          notTranslated: m.common.notTranslated,
          decade: m.common.decade,
        }}
      />
    </div>
  );
}
