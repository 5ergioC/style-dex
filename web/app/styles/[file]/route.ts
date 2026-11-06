import { DEFAULT_LOCALE } from "@/lib/i18n";
import { briefFile, textResponse } from "@/lib/machine";
import { getStyles } from "@/lib/styles";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => getStyles().map((s) => ({ file: `${s.slug}.md` }));

/** /styles/<slug>.md: the English brief; other languages live at /<locale>/briefs/<slug>.md. */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  return textResponse(briefFile((await params).file, DEFAULT_LOCALE), "text/markdown");
}
