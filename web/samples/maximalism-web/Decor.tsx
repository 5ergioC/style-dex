import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Maximalism decor: the shop's top bar, three photo cut-outs (CC0, see ATTRIBUTION.md) and the stickers that lie over
 * the headline block. Static scenery; the cut-outs tilt back when pointed at.
 */
export function MaximalismDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <div className={css.bar} aria-hidden="true">
        <span>Haus of More</span>
        <span>{t.nav}</span>
      </div>
      <div className={css.photos} aria-hidden="true">
        <i data-photo="flowers" />
        <i data-photo="cat" />
        <i data-photo="shoes" />
      </div>
      <div className={css.stickers} aria-hidden="true">
        <span data-sticker="drop">{t.drop}</span>
        <span data-sticker="shipping">{t.shipping}</span>
        <span data-sticker="handmade">{t.handmade}</span>
        <span data-sticker="star">✶</span>
        <span data-sticker="burst">✷</span>
      </div>
    </>
  );
}
