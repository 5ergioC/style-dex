import Link from "next/link";
import type { Messages } from "@/lib/i18n";
import { aboutPath, llmsPath, REPO_LINKS, stylesJsonPath } from "@/lib/links";
import { TriedLogo } from "./TriedLogo";

type Props = {
  locale: string;
  m: Messages;
  /** Brand mark without its <defs> (the header's copy defines them), so ids are not duplicated. */
  markSvg: string;
};

type FooterLink = { label: string; href: string; external?: boolean };

function Column({ id, title, links }: { id: string; title: string; links: FooterLink[] }) {
  return (
    <nav className="footer-col" aria-labelledby={id}>
      <h2 id={id} className="footer-heading">
        {title}
      </h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            {link.external ? (
              <a href={link.href} rel="noopener noreferrer">
                {link.label}
              </a>
            ) : /\.(txt|json|md)$/.test(link.href) ? (
              <a href={link.href}>{link.label}</a>
            ) : (
              <Link href={link.href}>{link.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Site footer: brand, three link columns and a bottom bar. No analytics, no cookies, no third-party script. */
export function SiteFooter({ locale, m, markSvg }: Props) {
  const f = m.footer;
  return (
    <footer className="site-footer" aria-label={f.label}>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link href={`/${locale}/`} className="brand" aria-label={m.nav.home}>
            <TriedLogo svg={markSvg} size="2.25rem" />
            <span aria-hidden="true">StyleDex</span>
          </Link>
          <p>{f.tagline}</p>
        </div>
        <Column
          id="footer-explore"
          title={f.explore}
          links={[
            { label: m.nav.gallery, href: `/${locale}/` },
            { label: m.nav.compare, href: `/${locale}/compare/` },
            { label: m.nav.pick, href: `/${locale}/pick/` },
          ]}
        />
        <Column
          id="footer-project"
          title={f.project}
          links={[
            { label: f.about, href: aboutPath(locale) },
            { label: f.contribute, href: aboutPath(locale, "contribute") },
            { label: f.source, href: REPO_LINKS.repo, external: true },
            { label: f.report, href: REPO_LINKS.issues, external: true },
            { label: f.licenses, href: aboutPath(locale, "licenses") },
          ]}
        />
        <Column
          id="footer-agents"
          title={f.agents}
          links={[
            { label: f.llms, href: llmsPath(locale) },
            { label: f.json, href: stylesJsonPath(locale) },
            // The about page explains the per-style Markdown paths and links an example.
            { label: f.markdown, href: aboutPath(locale, "agents") },
          ]}
        />
      </div>
      <div className="wrap footer-bar">
        <p>{f.copyright}</p>
        <p>{f.licenseLine}</p>
        <p>{f.thirdParty}</p>
      </div>
    </footer>
  );
}
