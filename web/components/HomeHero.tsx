import Link from "next/link";
import { format, type Locale } from "@/lib/i18n";
import type { StyleView } from "@/lib/view";
import { Emblem } from "@/samples/Emblem";

/** The three styles fanned in the hero, back to front. Chosen to differ in kind, colour and era. */
const FAN_SLUGS = ["art-deco", "liquid-glass", "neubrutalism"] as const;

type Labels = { title: string; lead: string; browse: string; pick: string; fanLabel: string };

export function HomeHero({ locale, styles, labels }: { locale: Locale; styles: StyleView[]; labels: Labels }) {
  const fan = FAN_SLUGS.map((slug) => styles.find((style) => style.slug === slug)).filter((style): style is StyleView => Boolean(style));

  // One sentence per line, so the headline never breaks mid-sentence on wide screens.
  const sentences = labels.title.match(/[^.!?]+[.!?]+/g)?.map((sentence) => sentence.trim()) ?? [labels.title];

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
      <ul className="hero-fan" aria-label={labels.fanLabel}>
        {fan.map((style) => (
          <li key={style.slug} className="hero-card">
            <Link href={`/${locale}/styles/${style.slug}/`}>
              <span className="hero-card-art">
                <Emblem slug={style.slug} swatches={style.swatches} traits={style.traits.value} />
              </span>
              <span className="hero-card-name">{style.name.value}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
