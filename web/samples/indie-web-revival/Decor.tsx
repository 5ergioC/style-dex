import type { SampleCopy } from "../Template";
import css from "./decor.module.css";

/** Colours of each 88x31 badge: ground, ink. They repeat if a language needs more badges. */
const BADGE_COLORS: [string, string][] = [
  ["#ffe830", "#160f45"],
  ["#000000", "#7dffb2"],
  ["#ffffff", "#5a2ca0"],
  ["#ff7ac8", "#2a0a2e"],
  ["#160f45", "#ffe830"],
  ["#7dffb2", "#0b2a1a"],
  ["#5a2ca0", "#ffffff"],
  ["#ffb35c", "#321400"],
];

/** Moth: drawn for StyleDex, the owner's portrait. */
function Moth() {
  return (
    <svg className={css.moth} viewBox="0 0 200 150">
      <path d="M100 62C80 18 30 6 8 26c-8 26 14 56 52 60-22 4-32 26-20 46 24 10 50-14 60-46 10 32 36 56 60 46 12-20 2-42-20-46 38-4 60-34 52-60-22-20-72-8-92 36z" fill="#ffe830" stroke="#160f45" strokeWidth="4" strokeLinejoin="round" />
      <path d="M88 64C70 36 40 26 24 34c0 18 22 36 52 40zM112 64c18-28 48-38 64-30 0 18-22 36-52 40z" fill="#ff7ac8" />
      <circle cx="46" cy="50" r="9" fill="#160f45" />
      <circle cx="154" cy="50" r="9" fill="#160f45" />
      <circle cx="56" cy="112" r="6" fill="#5a2ca0" />
      <circle cx="144" cy="112" r="6" fill="#5a2ca0" />
      <path d="M100 44c-12 0-14 14-12 34 2 24 6 48 12 56 6-8 10-32 12-56 2-20 0-34-12-34z" fill="#ffffff" stroke="#160f45" strokeWidth="4" />
      <path d="M94 46C86 28 78 20 66 18M106 46c8-18 16-26 28-28" fill="none" stroke="#160f45" strokeWidth="4" strokeLinecap="round" />
      <circle cx="95" cy="58" r="3" />
      <circle cx="105" cy="58" r="3" />
      <path d="M90 84h20M91 98h18M93 112h14" stroke="#160f45" strokeWidth="3" />
    </svg>
  );
}

/**
 * Indie web decor: a pinboard of things Moth likes (CC0 photos already used on this site, cut into shapes), a
 * manifesto, invented 88x31 badges and an invented webring. The badges and ring names are plain text, not
 * links: they stand for sites that do not exist.
 */
export function IndieWebRevivalDecor({ copy }: { copy: SampleCopy }) {
  const [previous, random, next] = copy.indieRing.split("|");
  return (
    <>
      <div className={css.board} aria-hidden="true">
        <i className={css.pin} data-pin="cat" />
        <i className={css.pin} data-pin="flowers" />
        <i className={css.pin} data-pin="fog" />
        <i className={css.pin} data-pin="cup" />
        <Moth />
      </div>
      <div className={css.about}>
        <div className={css.manifesto}>
          <p className={css.hello}>{copy.indieHello}</p>
          <p>{copy.indieManifesto}</p>
        </div>
        <div className={css.links}>
          <ul className={css.badges}>
            {copy.indieBadges.split("|").map((words, i) => {
              const [background, color] = BADGE_COLORS[i % BADGE_COLORS.length];
              return (
                <li key={words} style={{ background, color }}>
                  {words}
                </li>
              );
            })}
          </ul>
          <p className={css.ring}>
            <span>← {previous}</span>
            <b>{copy.geoWebring}</b>
            <span>⁂ {random}</span>
            <span>{next} →</span>
          </p>
        </div>
      </div>
    </>
  );
}
