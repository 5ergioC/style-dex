import { llmsTxt, textResponse, translatedLocales } from "@/lib/machine";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => translatedLocales().map((locale) => ({ locale }));

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  return textResponse(llmsTxt((await params).locale), "text/plain");
}
