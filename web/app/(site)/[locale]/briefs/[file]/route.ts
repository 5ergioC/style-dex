import { briefFile, textResponse, translatedLocales } from "@/lib/machine";
import { getStyles } from "@/lib/styles";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () =>
  translatedLocales().flatMap((locale) => getStyles().map((s) => ({ locale, file: `${s.slug}.md` })));

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string; file: string }> }) {
  const { locale, file } = await params;
  return textResponse(briefFile(file, locale), "text/markdown");
}
