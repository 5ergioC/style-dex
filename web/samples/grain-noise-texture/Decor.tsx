import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page, template } from "./words";

/**
 * Film 35's rooftop at sunset: the sun and the menu. The template's headline is one plain text, so the version with
 * its slanted word is drawn over it here, in the same cell, and the plain one stays for screen readers.
 */
export function SunsetDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  return (
    <>
      <i className={css.sun} aria-hidden="true" />
      <div className={css.nav} aria-hidden="true">
        <b>FILM 35</b>
        <span>{words.nav}</span>
      </div>
      {copy.heroTitle === wordsFor(template, locale).heroTitle ? (
        <p className={css.title} aria-hidden="true">
          {words.title.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}
        </p>
      ) : null}
    </>
  );
}
