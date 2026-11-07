import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { SITE_URL } from "./brief";

/** Brand assets live in ../brand (owned by main); web/public holds copies of the icon files. */
const BRAND_DIR = path.join(process.cwd(), "..", "brand");

const cachedMarks = new Map<boolean, string>();

/**
 * The themable mark (brand/mark-themable.svg) prepared for inline use as decoration inside a labelled link:
 * its own title and role are dropped (the link carries the accessible name) and its fixed size is removed
 * so `--sx-size` from brand/skins.css sizes it. The pattern and filter ids (sx-dots, sx-rough) stay as they
 * are because skins.css refers to them: render one full mark per page and pass { defs: false } for any
 * other copy, whose url(#sx-dots) and url(#sx-rough) then resolve to the first copy's definitions.
 */
export function brandMark({ defs = true }: { defs?: boolean } = {}): string {
  const cached = cachedMarks.get(defs);
  if (cached) return cached;
  const raw = fs.readFileSync(path.join(BRAND_DIR, "mark-themable.svg"), "utf8");
  // Only the root <svg> tag loses its size and naming attributes; the shapes keep their own width and height.
  const svg = raw
    .replace(/<title[^>]*>[\s\S]*?<\/title>\s*/, "")
    .replace(/<!--[\s\S]*?-->\s*/g, "")
    .replace(/<svg\b[^>]*>/, (tag) =>
      tag.replace(/\s(role|aria-labelledby|width|height)="[^"]*"/g, "").replace("<svg ", '<svg aria-hidden="true" focusable="false" '),
    );
  if (!svg.includes('class="sx-mark"')) throw new Error("brand/mark-themable.svg must keep class=\"sx-mark\"");
  const result = (defs ? svg : svg.replace(/<defs>[\s\S]*?<\/defs>\s*/, "")).trim();
  cachedMarks.set(defs, result);
  return result;
}

/** Icons copied from brand/ into web/public. */
export const ICONS: Metadata["icons"] = {
  icon: [
    { url: "/favicon.ico", sizes: "48x48" },
    { url: "/favicon.svg", type: "image/svg+xml" },
    { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
  ],
  apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
};

/** Open Graph locales for the site languages. */
const OG_LOCALE: Record<string, string> = { en: "en_US", es: "es_ES" };

/**
 * Shared metadata: icons, manifest and the social card (brand/png/social-card.png, 1200x630).
 * Social crawlers need absolute image URLs, so set NEXT_PUBLIC_SITE_URL in production.
 */
export function brandMetadata(locale: string, title: string, description: string, imageAlt: string): Metadata {
  return {
    ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
    icons: ICONS,
    manifest: "/manifest.webmanifest",
    openGraph: {
      type: "website",
      siteName: "StyleDex",
      title,
      description,
      locale: OG_LOCALE[locale] ?? locale,
      images: [{ url: "/social-card.png", width: 1200, height: 630, alt: imageAlt, type: "image/png" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/social-card.png"] },
  };
}
