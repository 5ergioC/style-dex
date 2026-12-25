import type { SampleCopy } from "../Template";
import { random } from "../random";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/** Typewriter text: words sit a little high or low, and a /mistake/ is struck over with x's and left in. */
function Typed({ text, seed }: { text: string; seed: number }) {
  const next = random(seed);
  return text.split(" ").map((word, i) => {
    const wrong = word.match(/^\/(.+)\/$/)?.[1];
    const y = `${((next() - 0.5) * 2.4).toFixed(1)}px`;
    return (
      <span key={i}>
        {i ? " " : null}
        {wrong ? (
          <span className={css.wrong} data-over={"x".repeat(wrong.length)} style={{ top: y }} aria-hidden="true">
            {wrong}
          </span>
        ) : (
          <span className={css.typed} style={{ top: y }}>
            {word}
          </span>
        )}
      </span>
    );
  });
}

/**
 * Punk zine decor: a spread of BZZZT!, the paper of a scene with one amplifier. Every picture and all the felt-tip
 * lettering come out of scripts/art/punk-zine.mjs, already photocopied; typed text stays live text and goes through
 * the #punk-toner filter, which roughens its edges like a third-generation copy.
 */
export function PunkZineDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const lang = locale === "es" ? "es" : "en";
  const note = (name: string) => <i className={css.note} data-note={name} data-lang={lang} aria-hidden="true" />;
  return (
    <>
      <svg className={css.defs} width="0" height="0" aria-hidden="true">
        <filter id="punk-toner" x="-2%" y="-5%" width="104%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="7" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.7" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="punk-toner-big" x="-2%" y="-5%" width="104%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.32" numOctaves="3" seed="3" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="3.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="punk-marker" x="-4%" y="-6%" width="108%" height="112%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.4" numOctaves="3" seed="5" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 14 0 -4.8" result="holes" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="5" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feComposite in="rough" in2="holes" operator="in" />
        </filter>
      </svg>
      <i className={css.dark} aria-hidden="true" />
      <i className={css.fold} aria-hidden="true">
        <b />
        <b />
      </i>
      <i className={css.mast} aria-hidden="true" />
      <p className={css.issue}>
        <strong>{t.issue}</strong>
        <span>
          <Typed text={t.about} seed={3} />
        </span>
      </p>
      <i className={css.singer} aria-hidden="true" />
      {note("bubble")}
      {note("price")}
      {note("band")}
      <i className={css.paper} aria-hidden="true" />
      <i className={css.amp} aria-hidden="true" />
      <svg className={css.chalk} viewBox="0 0 300 220" preserveAspectRatio="none" aria-hidden="true">
        <path d="M10 22C60 6 160 14 226 8C262 5 292 10 290 34C287 70 296 104 288 130C280 142 262 134 256 146C246 170 254 196 240 212C190 208 120 218 72 211C60 190 70 160 62 140C44 128 16 142 10 122C4 92 14 56 9 24" />
        <path d="M14 18C80 12 200 4 288 14M286 40L292 126" />
      </svg>
      {note("body")}
      <i className={css.knees} aria-hidden="true" />
      <p className={css.signed}>
        <Typed text={t.signed} seed={9} />
      </p>
      <div className={css.gigs}>
        {note("gigs")}
        <ul>
          {t.gigs.map((gig, i) => (
            <li key={gig.day} data-off={gig.off ? "" : undefined}>
              <b>{gig.day}</b>
              <span>
                <strong>{gig.who}</strong> <Typed text={gig.where} seed={20 + i} />
              </span>
            </li>
          ))}
        </ul>
        {note("lie")}
      </div>
      <i className={css.oxen} aria-hidden="true" />
      {note("cows")}
      <div className={css.tapes}>
        {note("tapes")}
        {t.tapes.map((tape, i) => (
          <p key={tape.name}>
            <strong>{tape.name}</strong> <Typed text={tape.note} seed={40 + i} />
          </p>
        ))}
      </div>
      <p className={css.swap}>
        <span>
          <Typed text={t.swap} seed={60} />
        </span>
      </p>
      <p className={css.cut} aria-hidden="true">
        {t.cut}
      </p>
    </>
  );
}
