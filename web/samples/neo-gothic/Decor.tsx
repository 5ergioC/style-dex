import type { SampleCopy } from "../Template";
import { random } from "../random";
import { wordsFor } from "../words";
import LETTERING from "./lettering.json";
import css from "./decor.module.css";
import { Bay, Niche } from "./tracery";
import { decor } from "./words";

const NUMERALS = ["i", "ij", "iij", "iiij", "v", "vj", "vij", "viij"];
/** One woodcut per hour, in the order of the words. */
const BEASTS = ["owls", "cock", "geese", "hive", "lions", "bears", "bats", "salamander"];

type Lettering = { d: string; w: number; h: number };

/** Black letter outlined from an open font by scripts/art/neo-gothic.py. Decoration: the real words are always near. */
function Letters({ of: word, className }: { of: Lettering; className: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${word.w} ${word.h}`} aria-hidden="true">
      <path d={word.d} fill="currentColor" />
    </svg>
  );
}

/** Thirty sticks on the drying rack, one for each night; the dry ones have a red tip. */
function Rack({ caption }: { caption: string }) {
  const next = random(41);
  return (
    <figure className={css.rack}>
      <svg viewBox="0 0 310 62" aria-hidden="true">
        {Array.from({ length: 30 }, (_, i) => {
          const x = 7 + i * 10.2;
          const lean = (next() - 0.5) * 3;
          const top = 6 + next() * 5;
          return (
            <g key={i} strokeLinecap="round">
              <path d={`M${x.toFixed(1)} 58L${(x + lean).toFixed(1)} ${top.toFixed(1)}`} stroke={i < 21 ? "#e8dfc8" : "#7d735f"} strokeWidth="2.2" />
              {i < 21 ? <path d={`M${(x + lean * 0.8).toFixed(1)} ${(top + 9).toFixed(1)}L${(x + lean).toFixed(1)} ${top.toFixed(1)}`} stroke="#d8433b" strokeWidth="3.2" /> : null}
            </g>
          );
        })}
        <path d="M0 40H310M0 44H310M0 58.500H310" stroke="#b8924a" fill="none" />
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/**
 * Neo-gothic decor: the shop page of an invented incense maker, "Vesperal", built like an opening of a book of hours.
 * The pictures are cut from prints of c. 1470-1491 and a psalter leaf of c. 1300-1320; sources in scripts/art/neo-gothic.py.
 */
export function NeoGothicDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(decor, locale);
  return (
    <>
      <div className={css.nav}>
        <span className={css.trade}>{words.trade}</span>
        {words.nav.map((item) => (
          <span key={item}>{item}</span>
        ))}
        <span className={css.basket}>{words.basket}</span>
      </div>

      <div className={css.masthead}>
        <Letters of={LETTERING.title} className={css.title} />
      </div>

      <div className={css.shrine} aria-hidden="true">
        <Niche />
        <svg className={css.smoke} viewBox={`0 0 ${LETTERING.smoke.w} ${LETTERING.smoke.h}`}>
          <path d={LETTERING.smoke.d} fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <i className={css.censer} />
      </div>

      <div className={css.incipit}>
        <i className={css.bar} aria-hidden="true" />
        <p className={css.rubric}>{words.rubric}</p>
        <p className={css.opening}>
          <span className={css.unseen}>D</span>
          {words.opening}
        </p>
      </div>

      <dl className={css.facts}>
        {words.facts.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <section className={css.hours}>
        <header className={css.hoursHead}>
          <Letters of={LETTERING.hours} className={css.horae} />
          <div>
            <p className={css.hoursTitle}>{words.hoursTitle}</p>
            <p>{words.hoursNote}</p>
          </div>
        </header>
        <i className={`${css.droll} ${css.sitter}`} aria-hidden="true" />
        <i className={`${css.droll} ${css.fiddler}`} aria-hidden="true" />
        <i className={`${css.droll} ${css.hood}`} aria-hidden="true" />
        <ol className={css.arcade}>
          {words.hours.map((hour, i) => (
            <li key={hour.name}>
              <div className={css.window} aria-hidden="true">
                <Bay red={i % 2 === 0} />
                <img src={`/sample-img/neo-gothic-${BEASTS[i]}.webp`} alt="" loading="lazy" className={css[BEASTS[i]]} />
              </div>
              <p className={css.when}>
                <span aria-hidden="true">{NUMERALS[i]}.</span> {hour.name}, {hour.time}
              </p>
              <p className={css.beast}>{hour.beast}</p>
              <p className={css.notes}>{hour.notes}</p>
            </li>
          ))}
        </ol>
      </section>

      <Rack caption={words.rack} />

      <section className={css.calendar}>
        <header>
          <Letters of={LETTERING.kl} className={css.kl} />
          <p>{words.month}</p>
        </header>
        <ol>
          {words.days.map((entry) => (
            <li key={entry.day} className={entry.feast ? css.feast : undefined}>
              <span className={css.day}>{entry.day}</span>
              <span className={css.letter} aria-hidden="true">
                {entry.letter}
              </span>
              <span>{entry.text}</span>
            </li>
          ))}
        </ol>
      </section>
      <i className={css.oak} aria-hidden="true" />
    </>
  );
}
