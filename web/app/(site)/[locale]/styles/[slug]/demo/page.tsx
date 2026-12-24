import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMessages, LOCALES, pick } from "@/lib/i18n";
import { getStyle } from "@/lib/styles";
import { DEMOS } from "@/samples/demos/registry";

/** Full-screen demo of one style. Only styles listed in samples/demos/registry.ts get this page. */
export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.flatMap((locale) => Object.keys(DEMOS).map((slug) => ({ locale, slug })));

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const style = getStyle(slug);
  if (!style) return {};
  return {
    title: `${pick(style.name, locale)!.value} · demo`,
    description: getMessages(locale).demo.note,
    alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/styles/${slug}/demo/`])) },
  };
}

export default async function DemoPage({ params }: Params) {
  const { locale, slug } = await params;
  const style = getStyle(slug);
  const Demo = DEMOS[slug];
  if (!style || !Demo) notFound();
  const m = getMessages(locale);
  const name = pick(style.name, locale)!.value;

  return (
    <div className="demo-page">
      {/* Marks the first screen, so the header knows when to slide in (components/Header.tsx). */}
      <div className="demo-first-screen" aria-hidden="true" />
      <Link className="demo-back" href={`/${locale}/styles/${slug}/`}>
        ← {m.demo.back}
      </Link>
      <div className="demo-stage">
        <Demo name={name} copy={m.demo} />
      </div>
      <div className="demo-note wrap small">
        <p>{m.demo.note}</p>
        <Link href={`/${locale}/styles/${slug}/`}>← {m.demo.back}</Link>
      </div>
    </div>
  );
}
