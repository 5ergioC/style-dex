import { stylesJson, textResponse, translatedLocales } from "@/lib/machine";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => translatedLocales().map((locale) => ({ locale }));

/** One-language records (English fallback per field). */
export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  return textResponse(stylesJson((await params).locale), "application/json");
}
