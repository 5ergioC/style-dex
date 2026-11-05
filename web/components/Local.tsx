import type { Localized } from "@/lib/i18n";
import { langAttr } from "@/lib/i18n";

type Props = {
  field: Localized<string> | undefined;
  locale: string;
  /** "Not yet translated" label, shown when the field fell back to English. */
  note?: string;
  as?: "span" | "p" | "dd";
  className?: string;
};

/** Renders a localized text with lang="en" when it fell back to English, plus the optional note. */
export function Local({ field, locale, note, as: Tag = "span", className }: Props) {
  if (!field) return null;
  return (
    <Tag className={className} lang={langAttr(field, locale)}>
      {field.value}
      <Untranslated field={field} locale={locale} note={note} />
    </Tag>
  );
}

/** The small "not yet translated" marker, in the page language even inside an English passage. */
export function Untranslated({ field, locale, note }: { field: Localized<unknown> | undefined; locale: string; note?: string }) {
  return field?.fallback && note ? (
    <span className="untranslated" lang={locale}>
      {note}
    </span>
  ) : null;
}
