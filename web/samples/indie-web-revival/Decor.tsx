import type { CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { BUTTONS, HEADINGS, ICONS } from "./lettering";
import { page } from "./words";

type Locale = keyof typeof HEADINGS;

/** A heading in pixel type: real text for readers, drawn from the word sheet for the eye. */
function Heading({ name, locale }: { name: keyof (typeof HEADINGS)["en"]; locale: Locale }) {
  const [top, width, height, text] = HEADINGS[locale][name];
  return <i role="img" aria-label={text} className={css.heading} data-locale={locale} style={{ width, height, "--top": `${-top}px` } as CSSProperties} />;
}

function Icon({ name }: { name: string }) {
  return <i aria-hidden="true" className={css.icon} style={{ "--at": (ICONS as readonly string[]).indexOf(name) } as CSSProperties} />;
}

function Badge({ index }: { index: number }) {
  const name = BUTTONS[index];
  return <i role="img" lang={/Búho|Sopa|Siesta/.test(name) ? "es" : "en"} aria-label={name} className={css.badge} style={{ "--row": index } as CSSProperties} />;
}

function Moth({ name, words }: { name: string; words: string[] }) {
  const [common, latin, note] = words;
  return (
    <li className={css.moth} data-moth={name}>
      <img src={`/sample-img/indie-web-revival-${name}.webp`} alt="" loading="lazy" decoding="async" />
      <p>
        <b>{common}</b>
        <em>{latin}</em>
        <span>{note}</span>
      </p>
    </li>
  );
}

/**
 * "Not Your Sweater", Wren's moth log: the porch at night with the knitted site name, a side column, the drawer
 * of specimens (Holland, The Moth Book), the log, the guestbook, house rules, a webring and a wall of
 * 88x31 buttons. The neighbours and the ring are invented, so nothing here is a link.
 */
export function IndieWebRevivalDecor({ locale: requested = "en" }: { copy: SampleCopy; locale?: string }) {
  const locale: Locale = requested in HEADINGS ? (requested as Locale) : "en";
  const words = wordsFor(page, locale);
  const { luna, ...others } = words.moths;
  const [previous, random, next] = words.ring;
  return (
    <>
      <div className={css.porch} aria-hidden="true">
        <i className={css.lamp} />
        <i className={css.title} data-locale={locale} />
      </div>

      <div className={css.side}>
        <div className={css.nav}>
          <Heading name="nav" locale={locale} />
          <ul>
            {words.nav.map(([icon, label, note]) => (
              <li key={icon}>
                <Icon name={icon} />
                <b>{label}</b>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className={css.now}>
          <Heading name="now" locale={locale} />
          <dl>
            {words.now.map(([icon, label, value]) => (
              <div key={icon}>
                <Icon name={icon} />
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <i className={css.moons} aria-hidden="true" />
          <p>{words.moons}</p>
        </div>
        <figure className={css.devil}>
          <img src="/sample-img/indie-web-revival-devil.webp" alt={words.caterpillarAlt} loading="lazy" decoding="async" />
          <figcaption>{words.caterpillar}</figcaption>
        </figure>
      </div>

      <i className={css.cat} aria-hidden="true" />

      <div className={css.drawer}>
        <div className={css.plaque}>
          <Heading name="drawer" locale={locale} />
        </div>
        <ul>
          <Moth name="luna" words={luna} />
          {Object.entries(others).map(([name, label]) => (
            <Moth key={name} name={name} words={label} />
          ))}
          <li className={css.moth} data-moth="empty">
            <i aria-hidden="true" />
            <p>
              <b>{words.empty[0]}</b>
              <em>{words.empty[1]}</em>
              <span>{words.empty[2]}</span>
            </p>
          </li>
        </ul>
        <p className={css.source}>{words.drawerNote}</p>
      </div>

      <div className={css.log}>
        <Heading name="log" locale={locale} />
        <ol>
          {words.log.map(([date, sky, count, note]) => (
            <li key={date}>
              <b>{date}</b>
              <span>{sky}</span>
              <strong>
                {count} <small>{words.logUnit}</small>
              </strong>
              <p>{note}</p>
            </li>
          ))}
        </ol>
        <i className={css.inchworm} aria-hidden="true" />
      </div>

      <div className={css.guests}>
        <Heading name="guests" locale={locale} />
        <ul>
          {words.guests.map(([icon, name, note]) => (
            <li key={name}>
              <Icon name={icon} />
              <p>
                <b>{name}</b> {note}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className={css.rules}>
        <Heading name="rules" locale={locale} />
        <ol>
          {words.rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
      </div>

      <div className={css.wall}>
        <div className={css.wallHead}>
          <Heading name="wall" locale={locale} />
          <p>{words.wallNote}</p>
        </div>
        <ul className={css.badges}>
          {BUTTONS.slice(1).map((name, i) => (
            <li key={name}>
              <Badge index={i + 1} />
            </li>
          ))}
        </ul>
        <div className={css.ring}>
          <Heading name="ring" locale={locale} />
          <p className={css.ringNote}>{words.ringNote}</p>
          <p className={css.ringLinks}>
            <span>← {previous}</span>
            <span>{random}</span>
            <span>{next} →</span>
          </p>
        </div>
        <div className={css.mine}>
          <p>{words.mine}</p>
          <Badge index={0} />
        </div>
        <p className={css.foot}>{words.foot}</p>
      </div>
    </>
  );
}
