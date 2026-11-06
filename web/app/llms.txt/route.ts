import { DEFAULT_LOCALE } from "@/lib/i18n";
import { llmsTxt, textResponse } from "@/lib/machine";

export const dynamic = "force-static";

/** English llms.txt; other languages live at /<locale>/llms.txt. */
export const GET = () => textResponse(llmsTxt(DEFAULT_LOCALE), "text/plain");
