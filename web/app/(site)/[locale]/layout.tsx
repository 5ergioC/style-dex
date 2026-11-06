import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../../globals.css";
import { Header } from "@/components/Header";
import { TryStyleProvider } from "@/components/TryStyle";
import { DEFAULT_LOCALE, getMessages, isLocale, localeLabel, LOCALES } from "@/lib/i18n";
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
    title: { default: m.meta.title, template: `%s · ${m.meta.title}` },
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
        <link rel="alternate" type="text/plain" href={locale === DEFAULT_LOCALE ? "/llms.txt" : `/${locale}/llms.txt`} title="llms.txt" />
      </head>
      <body>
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
            {children}
          </main>
          <footer className="site-footer">
            <div className="wrap">
              <div>
                <p>{m.footer.credit}</p>
                <p>{m.footer.license}</p>
              </div>
              <nav aria-label={m.footer.machine}>
                <ul>
                  <li>
                    <a href={locale === DEFAULT_LOCALE ? "/llms.txt" : `/${locale}/llms.txt`}>{m.footer.llms}</a>
                  </li>
                  <li>
                    <a href={locale === DEFAULT_LOCALE ? "/styles.json" : `/${locale}/styles.json`}>{m.footer.json}</a>
                  </li>
                  <li>
                    <a href="https://github.com/5ergioC/style-dex" rel="noopener noreferrer">
                      {m.footer.source}
                    </a>
                  </li>
                  <li>
                    <Link href={`/${locale}/pick/`}>{m.nav.pick}</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </footer>
        </TryStyleProvider>
      </body>
    </html>
  );
}
