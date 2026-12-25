import base from "./template.module.css";
import { getSample } from "./registry";
import { wordsFor } from "./words";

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
  /** Hints and labels used by the interaction samples' decor. */
  cursorHint: string;
  magnetHint: string;
  scrollHint: string;
  parallaxHint: string;
  panHint: string;
  reduced: string;
  swap: string;
  scrollyLabel: string;
  step1: string;
  step2: string;
  step3: string;
  /** Infinite canvas sample: board hint and toolbar labels. */
  canvasHint: string;
  canvasTools: string;
  canvasZoomIn: string;
  canvasZoomOut: string;
  canvasZoomReset: string;
  canvasFit: string;
  /** Geocities and Windows 95 samples: decor labels. */
  geoConstruction: string;
  geoVisitors: string;
  geoWebring: string;
  winStart: string;
  winComputer: string;
  winTrash: string;
  /** Classic Mac sample: menu bar and desktop icon labels. */
  macFile: string;
  macEdit: string;
  macView: string;
  macSpecial: string;
  macDisk: string;
  macTrash: string;
  /** Material You sample: name of the seed colour picker. */
  seedColor: string;
  /** Pop art and hand-drawn samples: decor words. */
  popArtPow: string;
  handDrawnNote: string;
  /** Net art sample: the words of its links, what they do, and the description of the drawing. */
  netHere: string;
  netNotHere: string;
  netAgain: string;
  netRedraw: string;
  netMaze: string;
  /** PC-98 sample: the game title in pixel lettering. */
  pc98Title: string;
  /** Lain web sample: the lines in its decorative windows. */
  lainUsers: string;
  lainSlogan: string;
  /** Indie web sample: greeting, manifesto, badge words and webring neighbours ("|" separates items). */
  indieHello: string;
  indieManifesto: string;
  indieBadges: string;
  indieRing: string;
  /** Scene MySpace sample: mood line, interests ("name: value" items separated by "|"), friends heading. */
  sceneMood: string;
  sceneInterests: string;
  sceneInterestRows: string;
  sceneFriends: string;
  /** Weirdcore, seapunk and punk zine samples: their one loud line, and the zine's strip. */
  weirdLine: string;
  seaSlogan: string;
  zineWord: string;
  zineStrip: string;
};

type Props = {
  slug: string;
  name: string;
  copy: SampleCopy;
  locale: string;
  /** Keep the shared texts even if the style has its own, so samples can be compared side by side. */
  sharedWords?: boolean;
  /** Unique per page instance, for label/input ids. */
  idPrefix?: string;
  className?: string;
};

/** The one shared sample template (hero, card, button, type specimen, form field), restyled per style. */
export function SampleTemplate({ slug, name, copy: sharedCopy, locale, sharedWords = false, idPrefix = "sample", className }: Props) {
  const sample = getSample(slug);
  const Decor = sample?.Decor;
  const copy = sample?.words && !sharedWords ? { ...sharedCopy, ...wordsFor(sample.words, locale) } : sharedCopy;
  const rootClass = [base.root, sample?.root].filter(Boolean).join(" ");

  const inputId = `${idPrefix}-${slug}-email`;
  const helperId = `${inputId}-help`;
  return (
    <div className={[base.frame, className].filter(Boolean).join(" ")} data-sample={slug}>
      <div className={rootClass}>
        {Decor ? <Decor copy={copy} locale={locale} /> : null}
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
