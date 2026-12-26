import type { Metadata } from "next";
import type { ReactNode } from "react";
import { briefPath } from "@/lib/brief";
import { format, getMessages, languageLinks } from "@/lib/i18n";
import { llmsPath, REPO_LINKS, stylesJsonPath } from "@/lib/links";
import { getStyles } from "@/lib/styles";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const a = getMessages(locale).about;
  return { title: a.title, description: a.lead, alternates: { languages: languageLinks("about/") } };
}

/** The style used as the example brief link in the "For agents" section. */
const EXAMPLE_SLUG = "neubrutalism";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="about-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

const External = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} rel="noopener noreferrer">
    {children}
  </a>
);

export default async function AboutPage({ params }: Params) {
  const { locale } = await params;
  const a = getMessages(locale).about;
  const styles = getStyles();
  const counts = { count: styles.length, verified: styles.filter((s) => s.status === "verified").length };
  const example = styles.find((s) => s.slug === EXAMPLE_SLUG) ?? styles[0];

  const sections = [
    { id: "what", title: a.whatTitle },
    { id: "built", title: a.builtTitle },
    { id: "data", title: a.dataTitle },
    { id: "review", title: a.reviewTitle },
    { id: "licenses", title: a.licensesTitle },
    { id: "agents", title: a.agentsTitle },
    { id: "contribute", title: a.contributeTitle },
    { id: "report", title: a.reportTitle },
  ];

  return (
    <div className="wrap about">
      <div className="page-head">
        <h1>{a.title}</h1>
        <p className="lead">{a.lead}</p>
      </div>

      <div className="about-layout">
        <nav className="about-toc" aria-labelledby="about-toc-title">
          <h2 id="about-toc-title">{a.toc}</h2>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="about-body">
          <Section id="what" title={a.whatTitle}>
            <p>{format(a.what, counts, locale)}</p>
          </Section>

          <Section id="built" title={a.builtTitle}>
            <p>{a.built}</p>
            <p>
              <External href={REPO_LINKS.repo}>{a.repo}</External>
            </p>
          </Section>

          <Section id="data" title={a.dataTitle}>
            <p>{a.data}</p>
          </Section>

          <Section id="review" title={a.reviewTitle}>
            <p>{format(a.review, counts, locale)}</p>
          </Section>

          <Section id="licenses" title={a.licensesTitle}>
            <p>{a.licenses}</p>
            <ul className="about-links">
              <li>
                <External href={REPO_LINKS.attribution}>{a.attribution}</External>
              </li>
              <li>
                <External href={REPO_LINKS.license}>{a.license}</External>
              </li>
            </ul>
          </Section>

          <Section id="agents" title={a.agentsTitle}>
            <p>{a.agents}</p>
            <ul className="about-links about-code">
              <li>
                <a href={llmsPath(locale)}>
                  <code>{llmsPath(locale)}</code>
                </a>
              </li>
              <li>
                <a href={stylesJsonPath(locale)}>
                  <code>{stylesJsonPath(locale)}</code>
                </a>
              </li>
              <li>
                <a href={briefPath(example.slug, locale)}>
                  <code>{briefPath(example.slug, locale)}</code>
                </a>
              </li>
            </ul>
          </Section>

          <Section id="contribute" title={a.contributeTitle}>
            <p>{a.contribute}</p>
            <p>
              <External href={REPO_LINKS.contributing}>{a.contributing}</External>
            </p>
          </Section>

          <Section id="report" title={a.reportTitle}>
            <p>{a.report}</p>
            <p>
              <External href={REPO_LINKS.issues}>{a.issue}</External>
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}
