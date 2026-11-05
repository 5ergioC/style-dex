import base from "./template.module.css";
import { getSample } from "./registry";

export type SampleCopy = {
  heroTitle: string;
  heroLead: string;
  primary: string;
  secondary: string;
  cardTitle: string;
  cardBody: string;
  specimenHeading: string;
  specimenBody: string;
  label: string;
  placeholder: string;
  helper: string;
};

type Props = {
  slug: string;
  name: string;
  copy: SampleCopy;
  /** Unique per page instance, for label/input ids. */
  idPrefix?: string;
  variant?: "full" | "mini";
  className?: string;
};

/** The one shared sample template (hero, card, button, type specimen, form field), restyled per style. */
export function SampleTemplate({ slug, name, copy, idPrefix = "sample", variant = "full", className }: Props) {
  const sample = getSample(slug);
  const Decor = sample?.Decor;
  const rootClass = [base.root, sample?.root, variant === "mini" ? base.mini : ""].filter(Boolean).join(" ");

  if (variant === "mini") {
    return (
      <div className={[base.frame, className].filter(Boolean).join(" ")} aria-hidden="true">
        <div className={rootClass}>
          {Decor ? <Decor /> : null}
          <span data-part="title">Aa</span>
          <span data-part="button">{copy.primary}</span>
        </div>
      </div>
    );
  }

  const inputId = `${idPrefix}-${slug}-email`;
  const helperId = `${inputId}-help`;
  return (
    <div className={[base.frame, className].filter(Boolean).join(" ")} data-sample={slug}>
      <div className={rootClass}>
        {Decor ? <Decor /> : null}
        <section data-part="hero" aria-label={name}>
          <p data-part="eyebrow">{name}</p>
          <p data-part="title">{copy.heroTitle}</p>
          <p data-part="lead">{copy.heroLead}</p>
          <div data-part="actions">
            <button type="button" data-part="button" data-variant="primary">
              {copy.primary}
            </button>
            <button type="button" data-part="button" data-variant="secondary">
              {copy.secondary}
            </button>
          </div>
        </section>
        <div data-part="grid">
          <article data-part="card">
            <p data-part="card-title">{copy.cardTitle}</p>
            <p data-part="card-body">{copy.cardBody}</p>
          </article>
          <div data-part="specimen">
            <span data-part="glyphs" aria-hidden="true">
              Aa Gg
            </span>
            <span data-part="scale">
              <strong>{copy.specimenHeading}</strong>
              <span>{copy.specimenBody}</span>
              <span data-part="mono">0123456789 {"{ }"} #?!</span>
            </span>
          </div>
          <div data-part="field">
            <label data-part="label" htmlFor={inputId}>
              {copy.label}
            </label>
            <input data-part="input" id={inputId} type="email" placeholder={copy.placeholder} aria-describedby={helperId} autoComplete="off" />
            <small data-part="helper" id={helperId}>
              {copy.helper}
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}
