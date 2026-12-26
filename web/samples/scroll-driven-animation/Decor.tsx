import type { CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { article } from "./words";
import css from "./decor.module.css";

/**
 * Scroll-driven animation sample: an article from The Tide Report. Everything that moves is scrubbed by CSS scroll
 * timelines, no JS: the masthead and its reading bar, the photograph wiping open, the section marks and the
 * quote. Without support, or under reduced motion, it is the finished page.
 */
export function TideReportDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(article, locale);
  return (
    <div className={css.article}>
      <div className={css.header} aria-hidden="true">
        <b>{t.paper}</b>
        <span>{t.time}</span>
        <i className={css.progress} />
      </div>
      <div className={css.picture} aria-hidden="true">
        <i />
      </div>
      <p className={css.caption}>{t.caption}</p>
      <blockquote className={css.quote}>{t.quote}</blockquote>
      <div className={css.rail} aria-hidden="true">
        <ol className={css.steps}>
          {t.steps.map((step, i) => (
            <li key={step} style={{ "--from": `${[8, 40, 60, 78][i]}%`, "--to": `${[40, 60, 78, 100][i]}%` } as CSSProperties} data-now={i === 1 ? "" : undefined}>
              <span data-text={step}>{step}</span>
              <i />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
