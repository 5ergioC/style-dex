import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/brief";
import { LOCALES } from "@/lib/i18n";
import { getStyles } from "@/lib/styles";
import { DEMOS } from "@/samples/demos/registry";

export const dynamic = "force-static";

/** Every page in every language. The URLs are absolute, as the format requires, only with NEXT_PUBLIC_SITE_URL set. */
export default function sitemap(): MetadataRoute.Sitemap {
  const styles = getStyles().flatMap(({ slug }) => [
    `styles/${slug}/`,
    `styles/${slug}/brief/`,
    ...(slug in DEMOS ? [`styles/${slug}/demo/`] : []),
  ]);
  return LOCALES.flatMap((locale) =>
    ["", "compare/", "pick/", "about/", ...styles].map((page) => ({ url: `${SITE_URL}/${locale}/${page}` })),
  );
}
