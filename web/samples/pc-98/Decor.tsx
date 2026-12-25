import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { PixelText } from "./PixelText";
import { game } from "./words";
import css from "./decor.module.css";

const ITEM_COUNT = 8;
const SLOT_COUNT = 12;
/** The item whose note is open in the template's card. */
const OPEN_ITEM = 0;
/** The command under the pointer: "listen". */
const CHOSEN_COMMAND = 2;

/**
 * PC-98 decor: one screen of "Last Boat", an invented adventure game. The event picture, the command menu, the
 * harbour chart, the bag and the function keys surround the template's parts: the hero is the message window,
 * the card is the note on the open item, the field is the owner's registration card. All art is original and
 * comes from scripts/art/pc-98.mjs; it is only shown at whole-number sizes.
 */
export function Pc98Decor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(game, locale);
  return (
    <>
      <div className={css.status} aria-hidden="true">
        <span>{words.place}</span>
        <span className={css.date}>{words.date}</span>
        <span className={css.sceneNumber}>{words.scene}</span>
        <span className={css.disks}>
          {words.disk} 1<i /> 2<i className={css.reading} />
        </span>
      </div>

      <div className={css.picture} aria-hidden="true">
        <i className={css.beacon} />
      </div>

      <div className={css.side} aria-hidden="true">
        <i className={css.logo} />
        <ul className={css.menu}>
          {words.commands.map(([japanese, meaning], index) => (
            <li key={japanese} className={index === CHOSEN_COMMAND ? css.chosen : undefined}>
              <span lang="ja">{japanese}</span>
              <span>{meaning}</span>
            </li>
          ))}
        </ul>
        <div className={css.chart}>
          <span>{words.chart}</span>
          <i />
        </div>
      </div>

      <div className={css.speaker} aria-hidden="true">
        <PixelText text="RITSU NAMIKAWA" className={css.name} />
        <span className={css.role}>{words.role}</span>
        <span className={css.channel}>{words.channel}</span>
      </div>

      <div className={css.trace} aria-hidden="true">
        <i />
        <span>{words.ringing}</span>
      </div>

      <div className={css.bag} aria-hidden="true">
        <p>
          <span lang="ja">持ち物</span> {words.items}
        </p>
        <ul>
          {Array.from({ length: SLOT_COUNT }, (_, index) => (
            <li key={index} className={index === OPEN_ITEM ? css.open : undefined}>
              {index < ITEM_COUNT ? <i style={{ backgroundPositionX: `calc(${-24 * index}px * var(--px))` }} /> : null}
            </li>
          ))}
        </ul>
      </div>

      <ol className={css.keys} aria-hidden="true">
        {words.keys.map((key, index) => (
          <li key={key}>
            <b>f{index + 1}</b>
            {key}
          </li>
        ))}
      </ol>
    </>
  );
}
