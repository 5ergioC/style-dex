import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Hand-drawn decor: the SVG roughness filter every inked line uses (`url(#sdx-hand-rough)`), the board's bar, the
 * circled note with its arrow down to the buttons, and a sprint list whose boxes can be ticked. Original drawing;
 * the look follows the hand-drawn style that libraries such as Drawably (MIT) produce, without using their code.
 */
export function HandDrawnUiDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <svg className={css.defs} aria-hidden="true" focusable="false">
        <filter id="sdx-hand-rough" x="-5%" y="-15%" width="110%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className={css.bar}>
        <b>doodle.board</b>
        {t.links.map((link) => (
          <span key={link}>{link}</span>
        ))}
      </div>
      <p className={css.note}>
        <svg viewBox="0 0 312 150" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <ellipse cx="156" cy="75" rx="150" ry="66" pathLength="1" transform="rotate(-3 156 75)" />
        </svg>
        <span>{t.note}</span>
      </p>
      <svg className={css.arrow} viewBox="0 0 176 180" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M172 4C92 54 52 124 4 176" />
        <path d="M9 154 4 176 23 167" />
      </svg>
      <fieldset className={css.sprint}>
        <legend>{t.sprint}</legend>
        {t.tasks.map((task, i) => (
          <label key={task}>
            <input type="checkbox" defaultChecked={i < 2} />
            <i aria-hidden="true">
              <svg viewBox="0 0 20 20" focusable="false">
                <path d="M3 9 8 15 18 2" />
              </svg>
            </i>
            {task}
          </label>
        ))}
      </fieldset>
    </>
  );
}
