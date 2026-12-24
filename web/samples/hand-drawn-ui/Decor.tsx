import type { SampleCopy } from "../Template";
import css from "./decor.module.css";


/**
 * Hand-drawn decor: the SVG roughness filter the sample's border layers, arrow and circle use
 * (`url(#sdx-hand-rough)`), and a handwritten margin note top right with a scrawled arrow back at the
 * headline. The arrow at the primary button and the circle round the card title are CSS on those parts, so
 * they always land on them. Original drawing; the look follows the hand-drawn style that libraries such as
 * Drawably (MIT) produce, without using their code.
 */
export function HandDrawnUiDecor({ copy }: { copy: SampleCopy }) {
  const note = copy.handDrawnNote;
  return (
    <>
      <svg className={css.defs} aria-hidden="true" focusable="false">
        <filter id="sdx-hand-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className={css.note} aria-hidden="true">
        <svg className={css.noteArrow} viewBox="0 0 90 50" focusable="false">
          <path data-draw="1" d="M84 10 C 66 4, 40 10, 12 38" fill="none" stroke="#3b5bdb" strokeWidth="2.5" strokeLinecap="round" filter="url(#sdx-hand-rough)" />
          <path data-draw="2" d="M10 24 L 11 40 L 26 37" fill="none" stroke="#3b5bdb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {note ? <span className={css.noteText}>{note}</span> : null}
      </div>
    </>
  );
}
