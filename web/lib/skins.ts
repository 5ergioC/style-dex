/**
 * Which logo skin (brand/skins.css) each style gets while it is tried on the whole site.
 * Styles not listed use the default neubrutalism skin. Every key must be a slug in data/styles:
 * assertSkinMap() fails the build otherwise, so a renamed or removed style cannot leave a dead mapping.
 */
export const SKIN_BY_STYLE: Readonly<Record<string, string>> = {
  neubrutalism: "neubrutalism",
  claymorphism: "claymorphism",
  glassmorphism: "glassmorphism",
  halftone: "halftone",
  "pixel-art-ui": "pixel",
  "hand-drawn-ui": "sketch",
  "minimalism-swiss": "swiss",
};

export const DEFAULT_SKIN = "neubrutalism";

export const skinFor = (styleSlug: string | null | undefined): string => SKIN_BY_STYLE[styleSlug ?? ""] ?? DEFAULT_SKIN;

/** Throws when the skin map names a style that is not in the data. */
export function assertSkinMap(slugs: readonly string[]): void {
  const known = new Set(slugs);
  const stale = Object.keys(SKIN_BY_STYLE).filter((slug) => !known.has(slug));
  if (stale.length) throw new Error(`lib/skins.ts maps styles that are not in data/styles: ${stale.join(", ")}`);
}
