import en from "@/messages/en.json";
import es from "@/messages/es.json";

export type Messages = typeof en;
type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };

/**
 * To add a language: add messages/<code>.json (any missing key falls back to English),
 * then add one line here. Style data falls back to English field by field.
 */
const CATALOG: Record<string, { label: string; messages: DeepPartial<Messages> }> = {
  en: { label: "English", messages: en },
  es: { label: "Español", messages: es },
};

export type Locale = string;
export const LOCALES = Object.keys(CATALOG);
export const DEFAULT_LOCALE = "en";
export const localeLabel = (locale: Locale) => CATALOG[locale]?.label ?? locale;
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

/** Replaces {name} placeholders. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

/** A localized field: the value plus whether it fell back to English. */
export type Localized<T> = { value: T; fallback: boolean };

export function pick<T>(field: { en: T } | undefined, locale: Locale): Localized<T> | undefined {
  if (!field) return undefined;
  const local = (field as Record<string, T | undefined>)[locale];
  return local !== undefined ? { value: local, fallback: false } : { value: field.en, fallback: locale !== DEFAULT_LOCALE };
}
