import bauhaus from "./bauhaus.module.css";
import neubrutalism from "./neubrutalism.module.css";
import y2k from "./y2k.module.css";

/** Styles that are complete in the mixer. The rest lend only their colors, type and borders. How to add one: README.md. */
const OUTFITS: Record<string, string> = {
  bauhaus: bauhaus.outfit,
  neubrutalism: neubrutalism.outfit,
  y2k: y2k.outfit,
};

export const COMPLETE_STYLES = Object.keys(OUTFITS);
export const outfitFor = (style: string): string | undefined => OUTFITS[style];
