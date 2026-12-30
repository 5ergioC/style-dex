import bauhaus from "./bauhaus.module.css";
import neubrutalism from "./neubrutalism.module.css";
import pc98 from "./pc-98.module.css";
import risograph from "./risograph.module.css";
import terminalUi from "./terminal-ui.module.css";
import y2k from "./y2k.module.css";

/** Styles that are complete in the mixer. The rest lend only their colors, type and borders. How to add one: README.md. */
const OUTFITS: Record<string, string> = {
  bauhaus: bauhaus.outfit,
  neubrutalism: neubrutalism.outfit,
  "pc-98": pc98.outfit,
  risograph: risograph.outfit,
  "terminal-ui": terminalUi.outfit,
  y2k: y2k.outfit,
};

export const COMPLETE_STYLES = Object.keys(OUTFITS);
export const outfitFor = (style: string): string | undefined => OUTFITS[style];
