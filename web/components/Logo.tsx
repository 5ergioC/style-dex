import type { CSSProperties } from "react";
import "../../brand/skins.css";

/**
 * Which logo skin (brand/skins.css) each style gets while it is tried on the whole site.
 * Styles not listed use the default neubrutalism skin. `conceptual-sketch` has no data entry yet;
 * its mapping is ready for when it does.
 */
const SKIN_BY_STYLE: Record<string, string> = {
  neubrutalism: "neubrutalism",
  claymorphism: "claymorphism",
  glassmorphism: "glassmorphism",
  halftone: "halftone",
  "pixel-art-ui": "pixel",
  "conceptual-sketch": "sketch",
  "minimalism-swiss": "swiss",
};

export const DEFAULT_SKIN = "neubrutalism";
export const skinFor = (styleSlug: string | null | undefined): string => SKIN_BY_STYLE[styleSlug ?? ""] ?? DEFAULT_SKIN;

type Props = {
  /** Inline SVG markup from brandMark() (server): the mark is inlined so CSS can restyle it. */
  svg: string;
  skin?: string;
  /** Any CSS length; sets --sx-size, which skins.css uses for width, height and shadow scale. */
  size?: string;
  className?: string;
};

/**
 * The StyleDex mark, inlined, with a skin class from brand/skins.css on its wrapper.
 * Decorative: put it inside an element that carries the accessible name. Skin changes cross-fade,
 * and skins.css turns those transitions off under prefers-reduced-motion.
 */
export function Logo({ svg, skin = DEFAULT_SKIN, size = "32px", className }: Props) {
  return (
    <span
      className={["sx-logo", `sx-skin-${skin}`, className].filter(Boolean).join(" ")}
      style={{ "--sx-size": size } as CSSProperties}
      data-skin={skin}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
