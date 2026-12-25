import type { SampleCopy } from "../Template";
import { PixelText } from "./PixelText";
import css from "./decor.module.css";

/**
 * PC-98 decor: the first scene of an invented visual novel. A dithered night city with light rain, the game's
 * title in pixel lettering, and Nao, a rain courier, beside the dialogue box (the template's hero). The
 * portrait and the city are original pixel art (scripts/draw-alt-art.mjs), shown only at whole-number sizes.
 */
export function Pc98Decor({ copy }: { copy: SampleCopy }) {
  return (
    <>
      <div className={css.city} aria-hidden="true">
        <i className={css.rain} />
      </div>
      <div className={css.title} aria-hidden="true">
        <span className={css.words}>
          {copy.pc98Title.split(" ").map((word) => (
            <PixelText key={word} text={word} className={css.letters} top="#f4f4ff" bottom="#ff5c86" shadow="#a81c5a" />
          ))}
        </span>
        <PixelText text="23:48" className={css.clock} />
      </div>
      <div className={css.portrait} aria-hidden="true">
        <span className={css.name}>
          <PixelText text="NAO" className={css.tag} />
        </span>
      </div>
    </>
  );
}
