import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { brandMetadata } from "@/lib/brand";
import { CopyButton } from "@/components/CopyButton";
import { StatusBadge } from "@/components/StatusBadge";
import { Wireframe } from "@/components/Wireframe";
import { TryButton, TryNote } from "@/components/TryStyle";
import { Local, Untranslated } from "@/components/Local";
import { SITE_URL, styleBrief, uniqueAliases } from "@/lib/brief";
import { cssHintsOf } from "@/lib/derive";
import { englishOnly, format, formatDate, getMessages, langAttr, pageAlternates, LOCALES, localize, pick, titleLang } from "@/lib/i18n";
import { getStyle, getStyles } from "@/lib/styles";
import { hasSample } from "@/samples/registry";
import { SampleTemplate } from "@/samples/Template";
import { MORPH_NAME } from "@/lib/morph";
import { hasDemo } from "@/samples/demos/registry";

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.flatMap((locale) => getStyles().map((s) => ({ locale, slug: s.slug })));

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const style = getStyle(slug);
  if (!style) return {};
  const title = pick(style.name, locale)!.value;
  const description = pick(style.summary, locale)!.value;
  const m = getMessages(locale);
  const brand = brandMetadata(locale, `${title} · ${m.meta.title}`, description, m.meta.ogAlt);
  return {
    title: format(m.style.metaTitle, { name: title }, locale),
    description,
    // A child segment replaces the parent openGraph object, so the shared image and site name are restated.
    openGraph: brand.openGraph,
    twitter: brand.twitter,
    alternates: {
      ...pageAlternates(locale, `styles/${slug}/`),
      types: { "text/markdown": `/styles/${slug}.md` },
    },
  };
}

function Section({ title, children, className = "sec" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default async function StylePage({ params }: Params) {
  const { locale, slug } = await params;
  const style = getStyle(slug);
  if (!style) notFound();

  const m = getMessages(locale);
  const r = m.common.ratings as Record<string, string>;
  const all = getStyles();
  const nameOf = (s: string) => {
    const found = all.find((x) => x.slug === s);
    return found ? pick(found.name, locale)!.value : s;
  };

  const nt = m.common.notTranslated;
  const license = (value: string | null) => (value === null ? m.style.noLicense : value === "proprietary" ? m.style.proprietary : value);

  const name = pick(style.name, locale)!;
  const summary = pick(style.summary, locale)!;
  const traits = pick(style.traits, locale)!;
  const useWhen = pick(style.use_when, locale);
  const avoidWhen = pick(style.avoid_when, locale);
  const { composition } = style;
  const hero = pick(composition?.hero, locale);
  const hierarchy = pick(composition?.hierarchy, locale);
  const structure = pick(composition?.structure, locale);
  const palette = pick(style.palette?.guidance, locale);
  const typography = pick(style.typography?.guidance, locale);
  const motion = pick(style.motion, locale);
  const prompt = pick(style.prompt, locale);
  const checklist = pick(style.checklist, locale);
  const originNotes = pick(style.origin.notes, locale);
  const aliases = uniqueAliases(style);
  const tokens = Object.entries(style.tokens);
  const cssHints = cssHintsOf(style);
  const brief = styleBrief(style, SITE_URL, locale);
  const ratingNotes = localize(style.ratings?.notes, locale);
  const era = englishOnly(style.origin.era, locale);
  const place = style.origin.place ? englishOnly(style.origin.place, locale) : undefined;
  const provenanceNote = style.provenance.note ? englishOnly(style.provenance.note, locale) : undefined;
  // The brief text is not on this page, so a failed copy points to the page that shows it.
  const copyLabels = { idle: m.common.copyBrief, done: m.common.copied, failed: m.common.copyBriefFailed };
  const none = <p className="small">{m.common.none}</p>;

  return (
    <div className="wrap">
      <div className="style-head">
        <p className="crumb">
          <Link href={`/${locale}/`}>{m.style.back}</Link>
        </p>
        <h1>
          <Local field={name} locale={locale} note={nt} />
        </h1>
        {aliases.length ? (
          <p className="small">
            {m.style.aliases}: {aliases.join(", ")}
          </p>
        ) : null}
        <div className="style-meta">
          <StatusBadge status={style.status} label={m.common.draft} />
          {style.kinds.map((kind) => (
            <span key={kind} className="chip">
              {m.common.kinds[kind]}
            </span>
          ))}
          {style.tags.map((tag) => (
            <span key={tag} className="chip">
              #{tag}
            </span>
          ))}
        </div>
        {style.status === "draft" ? <p className="notice">{m.common.draftNote}</p> : null}
        <Local as="p" className="style-summary" field={summary} locale={locale} note={nt} />
        <div className="actions">
          <CopyButton text={brief} labels={copyLabels} />
          <TryButton slug={style.slug} label={m.style.try} />
          <Link className="btn btn-ghost" href={`/${locale}/compare/?s=${style.slug}`}>
            {m.style.compareWith}
          </Link>
          <Link className="btn btn-ghost" href={`/${locale}/mix/?style=${style.slug}`}>
            {m.style.mix}
          </Link>
          <Link className="small" href={`/${locale}/styles/${style.slug}/brief/`}>
            {m.style.machine}
          </Link>
        </div>
        <TryNote slug={style.slug}>
          {m.try.note}{" "}
          {hasDemo(style.slug) ? <Link href={`/${locale}/styles/${style.slug}/demo/`}>{m.try.noteDemo}</Link> : m.try.noteSample}
        </TryNote>
        {/* The emblem the visitor clicked morphs into this block (see lib/morph.ts). The thumbnail
            sits underneath as a background so the morph has a picture before the full image loads. */}
        <div
          className="style-emblem"
          style={{ viewTransitionName: MORPH_NAME, backgroundImage: `url(/emblems/thumb/${style.slug}.webp)` }}
          aria-hidden="true"
        >
          <img src={`/emblems/${style.slug}.webp`} alt="" width={960} height={600} fetchPriority="high" decoding="async" />
        </div>
      </div>

      <section className="sample-block" aria-labelledby="live-sample">
        <h2 id="live-sample">{m.style.liveSample}</h2>
        <p className="small">{hasSample(style.slug) ? m.style.liveSampleNote : m.style.noSample}</p>
        {hasDemo(style.slug) ? (
          <p>
            <Link className="btn" href={`/${locale}/styles/${style.slug}/demo/`}>
              {m.demo.open} →
            </Link>
          </p>
        ) : null}
        <SampleTemplate slug={style.slug} name={name.value} copy={m.sample} locale={locale} idPrefix="page" className="sample-frame" />
      </section>

      <div className="sections">
        <Section title={m.style.traits}>
          <ul className="traits" lang={langAttr(traits, locale)}>
            {traits.value.map((trait) => (
              <li key={trait} className="chip">
                {trait}
              </li>
            ))}
          </ul>
          <Untranslated field={traits} locale={locale} note={nt} />
        </Section>

        {composition && hierarchy ? (
          <Section title={m.style.composition} className="sec sec-wide">
            <div className="composition">
              <figure>
                <Wireframe data={composition.wireframe} />
                <figcaption className="small">{m.style.wireframeNote}</figcaption>
              </figure>
              <div className="composition-text">
                <StatusBadge status={composition.status} label={m.common.draft} />
                <h3>{m.style.hero}</h3>
                <Local as="p" field={hero} locale={locale} note={nt} />
                <h3>{m.style.hierarchy}</h3>
                <ol lang={langAttr(hierarchy, locale)}>
                  {hierarchy.value.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
                <Untranslated field={hierarchy} locale={locale} note={nt} />
                <h3>{m.style.structure}</h3>
                <Local as="p" field={structure} locale={locale} note={nt} />
              </div>
            </div>
          </Section>
        ) : null}

        <Section title={m.style.palette}>
          {palette ? (
            <Local as="p" field={palette} locale={locale} note={nt} />
          ) : (
            none
          )}
          {style.palette?.swatches.length ? (
            <ul className="swatches">
              {style.palette.swatches.map((hex) => (
                <li key={hex} className="swatch">
                  <span style={{ background: hex }} aria-hidden="true" />
                  <span>{hex}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </Section>

        <Section title={m.style.useWhen}>
          {useWhen ? (
            <ul lang={langAttr(useWhen, locale)}>
              {useWhen.value.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            none
          )}
          <Untranslated field={useWhen} locale={locale} note={nt} />
        </Section>

        <Section title={m.style.avoidWhen}>
          {avoidWhen ? (
            <ul lang={langAttr(avoidWhen, locale)}>
              {avoidWhen.value.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            none
          )}
          <Untranslated field={avoidWhen} locale={locale} note={nt} />
        </Section>

        <Section title={m.style.ratings} className="sec sec-third">
          <dl className="dl">
            {(["complexity", "performance", "accessibility"] as const).map((key) => (
              <div key={key} style={{ display: "contents" }}>
                <dt>{r[key]}</dt>
                <dd>{style.ratings?.[key] ? r[style.ratings[key]!] : m.common.none}</dd>
              </div>
            ))}
          </dl>
          <Local as="p" className="small" field={ratingNotes} locale={locale} note={nt} />
        </Section>

        <Section title={m.style.origin} className="sec sec-third">
          <dl className="dl">
            <dt>{m.style.era}</dt>
            <Local as="dd" field={era} locale={locale} />
            {style.origin.place ? (
              <>
                <dt>{m.style.place}</dt>
                <Local as="dd" field={place} locale={locale} />
              </>
            ) : null}
            {style.origin.year_start ? (
              <>
                <dt>{m.style.since}</dt>
                <dd>{style.origin.year_start}</dd>
              </>
            ) : null}
          </dl>
          <Local as="p" field={originNotes} locale={locale} note={nt} />
        </Section>

        <Section title={m.style.motion} className="sec sec-third">
          {motion ? (
            <Local as="p" field={motion} locale={locale} note={nt} />
          ) : (
            none
          )}
          {typography ? (
            <>
              <h3>{m.style.typography}</h3>
              <Local as="p" field={typography} locale={locale} note={nt} />
            </>
          ) : null}
        </Section>

        <Section title={m.style.prompt} className="sec sec-wide">
          {prompt ? (
            <div className="prompt-box">
              <pre className="code" lang={langAttr(prompt, locale)}>{prompt.value}</pre>
              <div className="actions">
                <CopyButton text={prompt.value} labels={{ idle: m.common.copy, done: m.common.copied, failed: m.common.copyFailed }} className="btn btn-ghost" />
                <Untranslated field={prompt} locale={locale} note={nt} />
              </div>
            </div>
          ) : (
            none
          )}
        </Section>

        <Section title={m.style.tokens}>
          {tokens.length ? <pre className="code">{tokens.map(([k, v]) => `${k}: ${v};`).join("\n")}</pre> : none}
        </Section>

        <Section title={m.style.cssHints}>
          {cssHints.length ? <pre className="code">{cssHints.join("\n")}</pre> : none}
        </Section>

        <Section title={m.style.checklist}>
          {checklist ? (
            <ul lang={langAttr(checklist, locale)}>
              {checklist.value.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            none
          )}
          <Untranslated field={checklist} locale={locale} note={nt} />
        </Section>

        <Section title={m.style.examples}>
          {style.examples.length ? (
            <ul className="examples">
              {style.examples.map((ex) => (
                <li key={ex.url}>
                  <a href={ex.url} target="_blank" rel="noopener noreferrer" lang={titleLang(ex.lang, locale)}>
                    {ex.title}
                  </a>
                  <Local field={localize(ex.note, locale, ex.lang)} locale={locale} note={nt} />
                  <span className="small">
                    {m.style.license}: {license(ex.license)}
                    {ex.checked_at ? ` · ${format(m.style.checked, { date: formatDate(ex.checked_at, locale) })}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="small">{m.style.examplesEmpty}</p>
          )}
        </Section>

        <Section title={m.style.related}>
          {style.related.length || style.derived_from.length ? (
            <dl className="dl">
              {style.related.length ? (
                <>
                  <dt>{m.style.seeAlso}</dt>
                  <dd>
                    {style.related.map((s, i) => (
                      <span key={s}>
                        {i ? ", " : ""}
                        <Link href={`/${locale}/styles/${s}/`}>{nameOf(s)}</Link>
                      </span>
                    ))}
                  </dd>
                </>
              ) : null}
              {style.derived_from.length ? (
                <>
                  <dt>{m.style.derivedFrom}</dt>
                  <dd>
                    {style.derived_from.map((s, i) => (
                      <span key={s}>
                        {i ? ", " : ""}
                        <Link href={`/${locale}/styles/${s}/`}>{nameOf(s)}</Link>
                      </span>
                    ))}
                  </dd>
                </>
              ) : null}
            </dl>
          ) : (
            none
          )}
        </Section>

        <Section title={m.style.sources}>
          {style.sources.length ? (
            <ul className="examples">
              {style.sources.map((src) => (
                <li key={src.title}>
                  {src.url ? (
                    <a href={src.url} target="_blank" rel="noopener noreferrer" lang={titleLang(src.lang, locale)}>
                      {src.title}
                    </a>
                  ) : (
                    <span lang={titleLang(src.lang, locale)}>{src.title}</span>
                  )}
                  <Local field={localize(src.note, locale, src.lang)} locale={locale} note={nt} />
                  <span className="small">
                    {m.style.sourceTypes[src.type]}
                    {src.license ? ` · ${license(src.license)}` : ""}
                    {src.accessed_at ? ` · ${format(m.style.accessed, { date: formatDate(src.accessed_at, locale) })}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            none
          )}
        </Section>

        <Section title={m.style.provenance}>
          <p className="small">
            {m.style.origins[style.provenance.origin]} · {style.provenance.license}
          </p>
          <Local as="p" className="small" field={provenanceNote} locale={locale} note={nt} />
        </Section>
      </div>
    </div>
  );
}
