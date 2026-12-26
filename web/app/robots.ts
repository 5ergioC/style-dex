import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/brief";

export const dynamic = "force-static";

/** Everything may be crawled. The sitemap line needs an absolute URL, so it is left out without NEXT_PUBLIC_SITE_URL. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(SITE_URL ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
