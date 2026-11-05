import { Gallery } from "@/components/Gallery";
import { getMessages } from "@/lib/i18n";
import { getStyles } from "@/lib/styles";
import { oneLine, toView } from "@/lib/view";

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const m = getMessages(locale);
  const styles = getStyles().map((style) => {
    const view = toView(style, locale);
    return { ...view, line: oneLine(view) };
  });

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
        sampleCopy={m.sample}
        labels={{
          ...m.gallery,
          any: m.common.any,
          draft: m.common.draft,
          verified: m.common.verified,
          notTranslated: m.common.notTranslated,
        }}
      />
    </div>
  );
}
