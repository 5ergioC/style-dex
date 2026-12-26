import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

const TILES = [0, 1, 2, 3];

/**
 * Pop art sample: the gallery's line, a red starburst with its sound word, and one portrait (CC0 "Woman Smile",
 * StockSnap, cut to two tones) repeated in four colours. Under the pointer the colours change places once and the
 * burst jumps; at rest everything is still.
 */
export function PopArtDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <p className={css.nav}>{t.nav}</p>
      <div className={css.burst} aria-hidden="true">
        <span>{t.burst}</span>
      </div>
      <div className={css.tiles} aria-hidden="true">
        {TILES.map((tile) => (
          <i key={tile} />
        ))}
      </div>
    </>
  );
}
