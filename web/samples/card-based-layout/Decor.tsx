import css from "./decor.module.css";

/** The three card photos of the sample (CC0, see ATTRIBUTION.md), dealt as a hand of cards. */
const DECK = ["/sample-img/flowers-sill.webp", "/sample-img/ceramics.webp", "/sample-img/salad.webp"] as const;

/**
 * Card-based layout sample: a fanned deck of the same card (media on top, two text lines, an action dot)
 * beside the hero, so the repeated container reads even in a still. On a fine pointer the hand spreads
 * wider on hover. Text lines are grey bars, not words.
 */
export function CardDeckDecor() {
  return (
    <div className={css.deck} aria-hidden="true">
      {DECK.map((src, index) => (
        <div key={src} className={css.card} data-index={index}>
          <div className={css.media} style={{ backgroundImage: `url("${src}")` }} />
          <span className={css.line} />
          <span className={`${css.line} ${css.short}`} />
          <span className={css.dot} />
        </div>
      ))}
    </div>
  );
}
