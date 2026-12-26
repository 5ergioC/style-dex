import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Mid-century decor: the shop's bar, the headline with its teal phrase (the template's plain title stays for
 * assistive tech) and the emblem's living room, original flat drawing. The clock turns and the lamp swings when
 * the room is pointed at.
 */
export function MidCenturyDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <>
      <p className={css.bar}>
        <b>Atomic Home</b> <span>{t.links}</span>
      </p>
      <p className={css.title} aria-hidden="true">
        {copy.heroTitle.split(new RegExp(`(${t.accent})`)).map((part, i) => (part === t.accent ? <span key={i}>{part}</span> : part))}
      </p>
      <svg className={css.room} viewBox="16 36 440 482" aria-hidden="true" focusable="false">
        <rect x="20" y="40" width="430" height="300" rx="10" fill="#2a7f7f" />
        <g transform="translate(330 120)" stroke="#e0a526" strokeWidth="5" strokeLinecap="round">
          <path className={css.rays} d="M0-60V60M-60 0H60M-42-42 42 42M-42 42 42-42" />
          <circle r="16" fill="#f2e8d5" stroke="#4a3022" strokeWidth="4" />
        </g>
        <path d="M60 120q60-60 120 0q-40 20-60 50q-20-40-60-50z" fill="#c8552b" />
        <rect x="40" y="300" width="300" height="70" rx="6" fill="#8a5a33" />
        <g fill="#a9733f">
          <rect x="52" y="312" width="86" height="46" rx="3" />
          <rect x="146" y="312" width="86" height="46" rx="3" />
          <rect x="240" y="312" width="86" height="46" rx="3" />
        </g>
        <path d="M70 370 56 430M310 370l14 60" stroke="#4a3022" strokeWidth="6" strokeLinecap="round" />
        <path d="M260 440C260 380 440 370 450 430C455 470 390 470 360 455C320 440 260 480 260 440Z" fill="#6b7a3a" />
        <path d="M300 460 290 510M420 455l12 50M360 465v47" stroke="#4a3022" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="180" cy="290" rx="40" ry="12" fill="#e0a526" />
        <g className={css.lamp} stroke="#4a3022" strokeWidth="3">
          <path d="M180 290 160 230h40Z" fill="#f2e8d5" />
          <path d="M180 230v-40" />
        </g>
      </svg>
    </>
  );
}
