import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";
import "../../globals.css";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/SiteFooter";
import { TryStyleProvider } from "@/components/TryStyle";
import { getMessages, isLocale, localeLabel, LOCALES } from "@/lib/i18n";
import { llmsPath } from "@/lib/links";
import { getStyles } from "@/lib/styles";
import { brandMark, brandMetadata } from "@/lib/brand";
import { assertSkinMap } from "@/lib/skins";
import { themeScript } from "@/lib/theme";

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const m = getMessages(locale);
  return {
    ...brandMetadata(locale, m.meta.title, m.meta.description, m.meta.ogAlt),
    title: { default: `${m.meta.title} · ${m.gallery.title}`, template: `%s · ${m.meta.title}` },
    description: m.meta.description,
    alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/`])) },
  };
}

export default async function LocaleLayout({ children, params }: Params & { children: ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);
  assertSkinMap(getStyles().map((s) => s.slug));
  const names = Object.fromEntries(getStyles().map((s) => [s.slug, (s.name as Record<string, string>)[locale] ?? s.name.en]));

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="alternate" type="text/plain" href={llmsPath(locale)} title="llms.txt" />
      </head>
      {/* The try-style script (components/TryStyle.tsx) may add a class before hydration. */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          {m.nav.skip}
        </a>
        <TryStyleProvider names={names} labels={m.try}>
          <Header
            locale={locale}
            locales={LOCALES.map((code) => ({ code, label: localeLabel(code) }))}
            labels={m.nav}
            markSvg={brandMark()}
          />
          <main id="main" tabIndex={-1}>
            {/* Every navigation crossfades the page; named elements (the emblem) morph instead. The "page"
                class lets globals.css turn off the size morph between pages of different heights. */}
            <ViewTransition default="page">{children}</ViewTransition>
          </main>
          <SiteFooter locale={locale} m={m} markSvg={brandMark({ defs: false })} />
        </TryStyleProvider>
      </body>
    </html>
  );
}
