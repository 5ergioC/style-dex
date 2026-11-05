import { format, getMessages, type Locale } from "./i18n";

/* Client-safe (no schema or zod import): used by the Compare page's copy button. */

/** Several briefs in one document: each style's headings are demoted one level. */
export function combinedBrief(names: string[], briefs: string[], locale: Locale): string {
  const b = getMessages(locale).brief;
  const demote = (md: string) => md.replace(/^(#+) /gm, "#$1 ");
  return [`# ${format(b.optionsTitle, { list: names.join(", ") })}`, "", b.optionsLead, "", ...briefs.map(demote)].join("\n");
}
