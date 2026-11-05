import { getMessages, localeLabel, LOCALES, DEFAULT_LOCALE } from "@/lib/i18n";

/** Static export has no server redirects: pick a language from the browser, with plain links as fallback. */
const redirect = `(function(){var l=${JSON.stringify(LOCALES)};var p=(navigator.languages||[navigator.language||""]).map(function(x){return x.slice(0,2).toLowerCase()});for(var i=0;i<p.length;i++){if(l.indexOf(p[i])>-1){location.replace("/"+p[i]+"/");return}}location.replace("/${DEFAULT_LOCALE}/")})()`;

export default function RootPage() {
  return (
    <main className="lang-choose">
      <h1>StyleDex</h1>
      <ul style={{ listStyle: "none", padding: 0, display: "flex", gap: "1.5rem", justifyContent: "center" }}>
        {LOCALES.map((locale) => (
          <li key={locale}>
            <a href={`/${locale}/`} lang={locale}>
              {getMessages(locale).root.choose}: {localeLabel(locale)}
            </a>
          </li>
        ))}
      </ul>
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
    </main>
  );
}
