import { Gallery } from "@/components/Gallery";
import { getMessages } from "@/lib/i18n";
import { getStyles } from "@/lib/styles";
import { viewsOf } from "@/lib/view";

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const m = getMessages(locale);
  const styles = viewsOf(getStyles(), locale);

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{m.gallery.title}</h1>
        <p className="lead">{m.gallery.lead}</p>
      </div>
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
