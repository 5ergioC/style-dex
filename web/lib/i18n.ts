import en from "@/messages/en.json";
import es from "@/messages/es.json";

export type Messages = typeof en;
type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };

/**
 * To add a language: add messages/<code>.json (any missing key falls back to English),
 * then add one line here. Style data falls back to English field by field.
 * `npm run i18n:check` fails when a key exists in one file and not in the other.
 */
const CATALOG: Record<string, { label: string; messages: DeepPartial<Messages> }> = {
  en: { label: "English", messages: en },
  es: { label: "Español", messages: es },
};

export type Locale = string;
export const LOCALES = Object.keys(CATALOG);
export const DEFAULT_LOCALE = "en";
export const localeLabel = (locale: Locale) => CATALOG[locale]?.label ?? locale;
/** A page's own address and the same page in every language, for `alternates`. `page` is the path after the locale, such as "about/". */
export const pageAlternates = (locale: Locale, page = "") => ({
  canonical: `/${locale}/${page}`,
  languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}/${page}`])),
});
export const isLocale = (value: string): boolean => value in CATALOG;

function merge<T>(base: T, override: DeepPartial<T> | undefined): T {
  if (!override) return base;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [key, value] of Object.entries(override)) {
    const baseValue = (base as Record<string, unknown>)[key];
    out[key] =
      value && typeof value === "object" && baseValue && typeof baseValue === "object"
        ? merge(baseValue, value as DeepPartial<typeof baseValue>)
        : (value ?? baseValue);
  }
  return out as T;
}

export function getMessages(locale: Locale): Messages {
  return locale === DEFAULT_LOCALE ? en : merge(en, CATALOG[locale]?.messages);
}

/** Replaces {name} placeholders. Numbers are formatted for the locale. */
export function format(template: string, values: Record<string, string | number>, locale: Locale = DEFAULT_LOCALE): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    if (!(key in values)) return match;
    const value = values[key];
    return typeof value === "number" ? formatNumber(value, locale) : value;
  });
}

/** Plural forms keyed by Intl.PluralRules categories; "other" is required. */
export type PluralForms = { other: string } & Partial<Record<Intl.LDMLPluralRule, string>>;

/** Picks the plural form for `n` and fills {n} and any other placeholders. */
export function plural(forms: PluralForms, n: number, locale: Locale, values: Record<string, string | number> = {}): string {
  const category = new Intl.PluralRules(locale).select(n);
  return format(forms[category] ?? forms.other, { n, ...values }, locale);
}

export const formatNumber = (n: number, locale: Locale) => new Intl.NumberFormat(locale).format(n);

/** ISO date (YYYY-MM-DD) as a long local date, read in UTC so the day never shifts. */
export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(date);
}

/** Locale-aware, accent-insensitive comparison for sorting names. */
export const compareText = (locale: Locale) => new Intl.Collator(locale, { sensitivity: "base" }).compare;

/** A localized field: the value, whether it fell back to English, and the language it is actually in. */
export type Localized<T> = { value: T; fallback: boolean; lang: Locale };

export function pick<T>(field: { en: T } | undefined, locale: Locale): Localized<T> | undefined {
  if (!field) return undefined;
  const local = (field as Record<string, T | undefined>)[locale];
  return local !== undefined
    ? { value: local, fallback: false, lang: locale }
    : { value: field.en, fallback: locale !== DEFAULT_LOCALE, lang: DEFAULT_LOCALE };
}

/** Text that may be a plain string (English, older entries) or {en, es, ...}. */
export type MaybeText = string | ({ en: string } & Record<string, string | undefined>);

/** Picks the reader's language from a plain-or-localized text, falling back to English. */
export function localize(text: MaybeText | undefined, locale: Locale, plainLang: Locale = DEFAULT_LOCALE): Localized<string> | undefined {
  if (text === undefined) return undefined;
  if (typeof text !== "string") return pick(text, locale);
  // A plain string is in plainLang (English unless the item records another language).
  return plainLang.split("-")[0] === locale.split("-")[0]
    ? { value: text, fallback: false, lang: locale }
    : { value: text, fallback: locale !== DEFAULT_LOCALE, lang: plainLang };
}

/** Free text recorded only in English (era, place): marked so pages can set lang="en". */
export const englishOnly = (value: string, locale: Locale): Localized<string> => pick({ en: value }, locale)!;

/** `lang` attribute for a localized field when its language differs from the page's, else undefined. */
export const langAttr = (field: Localized<unknown> | undefined, locale: Locale): Locale | undefined =>
  field && field.lang !== locale ? field.lang : undefined;

/** Display label for a decade value such as "1920s", from a template like "Década de {decade}". */
export const decadeLabel = (decade: string, template: string) => template.replace("{decade}", decade.replace(/s$/, ""));

/**
 * `lang` for a third-party title: its recorded language, or English when none is recorded (the schema's
 * default), whenever that differs from the page's language.
 */
export const titleLang = (lang: string | undefined, locale: Locale): string | undefined => {
  const recorded = lang ?? DEFAULT_LOCALE;
  return recorded.split("-")[0] !== locale.split("-")[0] ? recorded : undefined;
};
