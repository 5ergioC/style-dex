import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/CopyButton";
import { briefPath, SITE_URL, styleBrief } from "@/lib/brief";
import { format, getMessages, LOCALES, pick } from "@/lib/i18n";
import { getStyle, getStyles } from "@/lib/styles";

/**
 * A readable page for a style's agent brief: what it is, how to use it, the Markdown itself with
 * a copy button, and a link to the plain .md file that agents can fetch.
 */
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.flatMap((locale) => getStyles().map((s) => ({ locale, slug: s.slug })));

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const style = getStyle(slug);
  if (!style) return {};
  const m = getMessages(locale);
  return {
    title: format(m.briefPage.title, { name: pick(style.name, locale)!.value }, locale),
    description: m.briefPage.lead,
    alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/styles/${slug}/brief/`])) },
  };
}

/** Each Markdown line gets a class by its kind, so headings and list items read at a glance. */
function lineKind(line: string): string {
  if (line.startsWith("#")) return "md-h";
  if (/^\s*[-*] /.test(line)) return "md-li";
  if (line.startsWith(">")) return "md-quote";
  return "md-p";
}

export default async function BriefPage({ params }: Params) {
  const { locale, slug } = await params;
  const style = getStyle(slug);
  if (!style) notFound();
  const m = getMessages(locale);
  const t = m.briefPage;
  const name = pick(style.name, locale)!.value;
  const brief = styleBrief(style, SITE_URL, locale);
  const lines = brief.split("\n");
  const raw = briefPath(slug, locale);

  return (
    <div className="wrap brief-page">
      <p className="crumb">
        <Link href={`/${locale}/styles/${slug}/`}>← {t.back}</Link>
      </p>
      <h1>{format(t.title, { name }, locale)}</h1>
      <p className="lead">{t.lead}</p>

      <div className="brief-how">
        <h2>{t.howTitle}</h2>
        <ol>
          <li>{t.how1}</li>
          <li>{t.how2}</li>
          <li>{t.how3}</li>
        </ol>
      </div>

      <section className="brief-doc" aria-labelledby="brief-what">
        <div className="brief-bar">
          <h2 id="brief-what">{t.whatTitle}</h2>
          <span className="small">
            {raw.split("/").pop()} · {format(t.lines, { n: lines.length }, locale)}
          </span>
          <div className="brief-actions">
            <CopyButton text={brief} labels={{ idle: m.common.copyBrief, done: m.common.copied, failed: m.common.copyFailed }} />
          </div>
        </div>
        <pre className="brief-md" lang={locale}>
          <code>
            {lines.map((line, i) => (
              <span key={i} className={lineKind(line)}>
                {line || " "}
                {"\n"}
              </span>
            ))}
          </code>
        </pre>
      </section>

      <p className="brief-raw">
        <a className="btn btn-ghost" href={raw}>
          {t.raw}
        </a>{" "}
        <span className="small">{t.rawNote}</span>
      </p>
    </div>
  );
}
