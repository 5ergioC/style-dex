import { DEFAULT_LOCALE } from "@/lib/i18n";
import { stylesJson, textResponse } from "@/lib/machine";

export const dynamic = "force-static";

/** Every style with all its languages, validated against the shared schema, for agents and tools. */
export const GET = () => textResponse(stylesJson(DEFAULT_LOCALE), "application/json");
