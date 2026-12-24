import Link from "next/link";
import { format, type Locale } from "@/lib/i18n";
import type { StyleView } from "@/lib/view";
import { HeroMosaic } from "./HeroMosaic";

type Labels = { title: string; lead: string; browse: string; pick: string; mosaicLabel: string; allKinds: string; kindsLabel: string };

export function HomeHero({
  locale,
  styles,
  kindLabels,
  labels,
}: {
  locale: Locale;
  styles: StyleView[];
  kindLabels: Record<string, string>;
  labels: Labels;
}) {
  // One sentence per line, so the headline never breaks mid-sentence on wide screens.
  const sentences = labels.title.match(/[^.!?]+[.!?]+/g)?.map((sentence) => sentence.trim()) ?? [labels.title];
  const mosaic = styles.map((style) => ({ slug: style.slug, name: style.name.value, kinds: [...style.kinds] }));

  return (
    <div className="hero">
      <div className="hero-copy">
        <h1>
          {sentences.map((sentence) => (
            <span key={sentence}>{sentence} </span>
          ))}
        </h1>
        <p className="lead">{format(labels.lead, { n: styles.length }, locale)}</p>
        <div className="hero-actions">
          <a className="btn" href="#styles">
            {labels.browse}
          </a>
          <Link className="btn btn-ghost" href={`/${locale}/pick/`}>
            {labels.pick}
          </Link>
        </div>
      </div>
      <HeroMosaic locale={locale} styles={mosaic} kindLabels={kindLabels} labels={labels} />
    </div>
  );
}
