import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CopyButton } from "@/components/CopyButton";
import { StatusBadge } from "@/components/StatusBadge";
import { TryButton } from "@/components/TryStyle";
import { SITE_URL, styleBrief } from "@/lib/brief";
import { cssHintsOf } from "@/lib/derive";
import { format, getMessages, LOCALES, pick, type Localized } from "@/lib/i18n";
import { getStyle, getStyles } from "@/lib/styles";
import { hasSample } from "@/samples/registry";
import { SampleTemplate } from "@/samples/Template";

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.flatMap((locale) => getStyles().map((s) => ({ locale, slug: s.slug })));

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const style = getStyle(slug);
  if (!style) return {};
  return {
    title: pick(style.name, locale)!.value,
    description: pick(style.summary, locale)!.value,
    alternates: {
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/styles/${slug}/`])),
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

  const untranslated = (field: Localized<unknown> | undefined) =>
    field?.fallback ? <span className="untranslated">{m.common.notTranslated}</span> : null;

  const name = pick(style.name, locale)!;
  const summary = pick(style.summary, locale)!;
  const traits = pick(style.traits, locale)!;
  const useWhen = pick(style.use_when, locale);
  const avoidWhen = pick(style.avoid_when, locale);
  const palette = pick(style.palette?.guidance, locale);
  const typography = pick(style.typography?.guidance, locale);
  const motion = pick(style.motion, locale);
  const prompt = pick(style.prompt, locale);
  const checklist = pick(style.checklist, locale);
  const originNotes = pick(style.origin.notes, locale);
  const aliases = [...style.aliases.en, ...style.aliases.es];
  const tokens = Object.entries(style.tokens);
  const cssHints = cssHintsOf(style);
  const brief = styleBrief(style, SITE_URL);
  const copyLabels = { idle: m.common.copyBrief, done: m.common.copied, failed: m.common.copyFailed };
  const none = <p className="small">{m.common.none}</p>;

  return (
    <div className="wrap">
      <div className="style-head">
        <p className="crumb">
          <Link href={`/${locale}/`}>{m.style.back}</Link>
        </p>
        <h1>
          {name.value}
          {untranslated(name)}
        </h1>
        {aliases.length ? (
          <p className="small">
            {m.style.aliases}: {aliases.join(", ")}
          </p>
        ) : null}
        <div className="style-meta">
          <StatusBadge status={style.status} labels={m.common} />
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
        <p style={{ maxWidth: "48rem", fontSize: "1.125rem" }}>
          {summary.value}
          {untranslated(summary)}
        </p>
        <div className="actions">
          <CopyButton text={brief} labels={copyLabels} />
          <TryButton slug={style.slug} label={m.style.try} />
          <Link className="btn btn-ghost" href={`/${locale}/compare/?s=${style.slug}`}>
            {m.style.compareWith}
          </Link>
          <a className="small" href={`/styles/${style.slug}.md`}>
            {m.style.machine}
          </a>
        </div>
      </div>

      <section className="sample-block" aria-labelledby="live-sample">
        <h2 id="live-sample">{m.style.liveSample}</h2>
        <p className="small">{hasSample(style.slug) ? m.style.liveSampleNote : m.style.noSample}</p>
        <SampleTemplate slug={style.slug} name={name.value} copy={m.sample} idPrefix="page" className="sample-frame" />
      </section>

      <div className="sections">
        <Section title={m.style.traits}>
          <ul className="traits">
            {traits.value.map((trait) => (
              <li key={trait} className="chip">
                {trait}
              </li>
            ))}
          </ul>
          {untranslated(traits)}
        </Section>

        <Section title={m.style.palette}>
          {palette ? (
            <p>
              {palette.value}
              {untranslated(palette)}
            </p>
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
            <ul>
              {useWhen.value.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            none
          )}
          {untranslated(useWhen)}
        </Section>

        <Section title={m.style.avoidWhen}>
          {avoidWhen ? (
            <ul>
              {avoidWhen.value.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            none
          )}
          {untranslated(avoidWhen)}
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
          {style.ratings?.notes ? <p className="small">{style.ratings.notes}</p> : null}
        </Section>

        <Section title={m.style.origin} className="sec sec-third">
          <dl className="dl">
            <dt>{m.style.era}</dt>
            <dd>{style.origin.era}</dd>
            {style.origin.place ? (
              <>
                <dt>{m.style.place}</dt>
                <dd>{style.origin.place}</dd>
              </>
            ) : null}
            {style.origin.year_start ? (
              <>
                <dt>{m.style.since}</dt>
                <dd>{style.origin.year_start}</dd>
              </>
            ) : null}
          </dl>
          {originNotes ? (
            <p>
              {originNotes.value}
              {untranslated(originNotes)}
            </p>
          ) : null}
        </Section>

        <Section title={m.style.motion} className="sec sec-third">
          {motion ? (
            <p>
              {motion.value}
              {untranslated(motion)}
            </p>
          ) : (
            none
          )}
          {typography ? (
            <>
              <h3>{m.style.typography}</h3>
              <p>
                {typography.value}
                {untranslated(typography)}
              </p>
            </>
          ) : null}
        </Section>

        <Section title={m.style.prompt} className="sec sec-wide">
          {prompt ? (
            <div className="prompt-box">
              <pre className="code">{prompt.value}</pre>
              <div className="actions">
                <CopyButton text={prompt.value} labels={{ idle: m.common.copy, done: m.common.copied, failed: m.common.copyFailed }} className="btn btn-ghost" />
                {untranslated(prompt)}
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
            <ul>
              {checklist.value.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            none
          )}
          {untranslated(checklist)}
        </Section>

        <Section title={m.style.examples}>
          {style.examples.length ? (
            <ul className="examples">
              {style.examples.map((ex) => (
                <li key={ex.url}>
                  <a href={ex.url} target="_blank" rel="noopener noreferrer">
                    {ex.title}
                  </a>
                  {ex.note ? <span>{ex.note}</span> : null}
                  <span className="small">
                    {m.style.license}: {ex.license ?? m.style.noLicense}
                    {ex.checked_at ? ` · ${format(m.style.checked, { date: ex.checked_at })}` : ""}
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
                  <dt>{m.style.related}</dt>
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
                    <a href={src.url} target="_blank" rel="noopener noreferrer">
                      {src.title}
                    </a>
                  ) : (
                    <span>{src.title}</span>
                  )}
                  <span className="small">
                    {src.type}
                    {src.license ? ` · ${src.license}` : ""}
                    {src.accessed_at ? ` · ${src.accessed_at}` : ""}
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
            {style.provenance.origin} · {style.provenance.license}
            {style.provenance.note ? `. ${style.provenance.note}` : ""}
          </p>
        </Section>
      </div>
    </div>
  );
}
