import type { SampleCopy } from "./Template";

/** The template's own texts, the ones a style may replace with words that fit its world. */
export type TemplateWords = Pick<
  SampleCopy,
  "heroTitle" | "heroLead" | "primary" | "secondary" | "cardTitle" | "cardBody" | "specimenHeading" | "specimenBody" | "label" | "placeholder" | "helper"
>;

/** Texts by locale. English is canonical and the fallback; every language has the same keys. */
export type Words<T> = { en: T; es: T };

export const wordsFor = <T,>(words: Words<T>, locale: string): T => (locale in words ? words[locale as keyof Words<T>] : words.en);
