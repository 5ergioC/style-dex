import type { CSSProperties, ElementType } from "react";
import { splitWords } from "./art";
import css from "./kinetic.module.css";

/**
 * React versions of the shared kinetic-type pieces (same classes and structure as splitInto in ./art),
 * used by the full-screen demo and the boxed sample's decor.
 */

type SplitTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Letters rise in with a stagger, then ripple. Off for static letters that only swell. */
  rise?: boolean;
  /** Draw the letters as outlines. */
  outline?: boolean;
  /** Extra class on every letter span (each also carries its index in data-i). */
  charClassName?: string;
  style?: CSSProperties;
};

/** Text split into word and letter spans. Screen readers get the whole text once; the letters are aria-hidden. */
export function SplitText({ text, as: Tag = "span", className, rise = true, outline = false, charClassName, style }: SplitTextProps) {
  const charClass = [css.char, charClassName].filter(Boolean).join(" ");
  const classes = [className, rise && css.rise, outline && css.outline].filter(Boolean).join(" ");
  return (
    <Tag className={classes || undefined} style={style}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {splitWords(text).map((word, w) => (
          <span key={w}>
            {w > 0 ? " " : null}
            <span className={css.word}>
              {word.chars.map((char, c) => (
                <span key={c} className={charClass} data-i={word.start + c} style={{ "--i": word.start + c } as CSSProperties}>
                  {char}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

type MarqueeProps = {
  text: string;
  direction: "left" | "right";
  /** One loop, in seconds. */
  seconds?: number;
  /** Copies of the text per run; enough that one run is wider than the row. */
  repeat?: number;
  /** What closes each copy of the text. */
  separator?: string;
  outline?: boolean;
  className?: string;
};

/** A row of repeated text sliding sideways forever (still under reduced motion). Decorative: aria-hidden. */
export function Marquee({ text, direction, seconds = 24, repeat = 4, separator = " ·", outline = false, className }: MarqueeProps) {
  const run = Array.from({ length: repeat }, () => `${text}${separator}`).join(" ");
  const classes = [css.marquee, outline && css.outline, className].filter(Boolean).join(" ");
  return (
    <div className={classes} data-dir={direction} style={{ "--speed": `${seconds}s` } as CSSProperties} aria-hidden="true">
      <div className={css.track}>
        <span className={css.run}>{run}</span>
        <span className={css.run}>{run}</span>
      </div>
    </div>
  );
}
