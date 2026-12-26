import type { CSSProperties } from "react";
import "../../brand/skins.css";
import { DEFAULT_SKIN } from "@/lib/skins";

type Props = {
  /** Inline SVG markup from brandMark() (server): the mark is inlined so CSS can restyle it. */
  svg: string;
  skin?: string;
  /** Any CSS length; sets --sx-size, which skins.css uses for width, height and shadow scale. */
  size?: string;
  className?: string;
};

/**
 * The Stylonym mark, inlined, with a skin class from brand/skins.css on its wrapper.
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
