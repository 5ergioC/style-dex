import type { SampleCopy } from "../Template";
import css from "./decor.module.css";

/**
 * Weirdcore decor: the empty playground (a small rendered picture shown far too large), the winged eye that
 * hangs over it and one line addressed to the reader. The eye drifts a few pixels in twelve seconds.
 */
export function WeirdcoreDecor({ copy }: { copy: SampleCopy }) {
  return (
    <div className={css.place} aria-hidden="true">
      <i className={css.eye} />
      <p className={css.line}>{copy.weirdLine}</p>
    </div>
  );
}
