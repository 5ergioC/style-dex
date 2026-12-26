import { getMessages, localeLabel, LOCALES, DEFAULT_LOCALE } from "@/lib/i18n";
import { SITE_URL } from "@/lib/brief";

/** Static export has no server redirects: pick a language from the browser, with plain links as fallback. */
const redirect = `(function(){var l=${JSON.stringify(LOCALES)};var p=(navigator.languages||[navigator.language||""]).map(function(x){return x.slice(0,2).toLowerCase()});for(var i=0;i<p.length;i++){if(l.indexOf(p[i])>-1){location.replace("/"+p[i]+"/");return}}location.replace("/${DEFAULT_LOCALE}/")})()`;

/** Google reads the site name from this block, and only on the root address. It needs an absolute URL. */
const siteName = JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "Stylonym", url: `${SITE_URL}/` });

export default function RootPage() {
  return (
    <main className="lang-choose">
      <h1>Stylonym</h1>
      <ul style={{ listStyle: "none", padding: 0, display: "flex", gap: "1.5rem", justifyContent: "center" }}>
        {LOCALES.map((locale) => (
          <li key={locale}>
            <a href={`/${locale}/`} lang={locale}>
              {getMessages(locale).root.choose}: {localeLabel(locale)}
            </a>
          </li>
        ))}
      </ul>
      {SITE_URL && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: siteName }} />}
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
    </main>
  );
}
