import css from "./decor.module.css";

/**
 * Skeuomorphism sample: a brushed-aluminium control plate beside the hero, held by four screws, with a
 * knurled knob over a tick scale, a lit indicator lamp and a slide switch in a groove. Pure CSS drawing,
 * made for StyleDex; it does not move.
 */
export function SkeuomorphismDecor() {
  return (
    <div className={css.plate} aria-hidden="true">
      <span className={css.screw} data-at="tl" />
      <span className={css.screw} data-at="tr" />
      <span className={css.screw} data-at="bl" />
      <span className={css.screw} data-at="br" />
      <span className={css.dial}>
        <span className={css.ticks} />
        <span className={css.knob}>
          <span className={css.pointer} />
        </span>
      </span>
      <span className={css.controls}>
        <span className={css.lamp} />
        <span className={css.groove}>
          <span className={css.thumb} />
        </span>
      </span>
    </div>
  );
}
