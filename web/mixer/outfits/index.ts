import artDeco from "./art-deco.module.css";
import artNouveau from "./art-nouveau.module.css";
import bauhaus from "./bauhaus.module.css";
import brutalism from "./brutalism.module.css";
import claymorphism from "./claymorphism.module.css";
import editorialLayout from "./editorial-layout.module.css";
import glassmorphism from "./glassmorphism.module.css";
import memphisDesign from "./memphis-design.module.css";
import minimalismSwiss from "./minimalism-swiss.module.css";
import neubrutalism from "./neubrutalism.module.css";
import pc98 from "./pc-98.module.css";
import punkZine from "./punk-zine.module.css";
import retroWindowsUi from "./retro-windows-ui.module.css";
import risograph from "./risograph.module.css";
import terminalUi from "./terminal-ui.module.css";
import ukiyoE from "./ukiyo-e.module.css";
import vaporwave from "./vaporwave.module.css";
import y2k from "./y2k.module.css";

/** Styles that are complete in the mixer. The rest lend only their colors, type and borders. How to add one: README.md. */
const OUTFITS: Record<string, string> = {
  "art-deco": artDeco.outfit,
  "art-nouveau": artNouveau.outfit,
  bauhaus: bauhaus.outfit,
  brutalism: brutalism.outfit,
  claymorphism: claymorphism.outfit,
  "editorial-layout": editorialLayout.outfit,
  glassmorphism: glassmorphism.outfit,
  "memphis-design": memphisDesign.outfit,
  "minimalism-swiss": minimalismSwiss.outfit,
  neubrutalism: neubrutalism.outfit,
  "pc-98": pc98.outfit,
  "punk-zine": punkZine.outfit,
  "retro-windows-ui": retroWindowsUi.outfit,
  risograph: risograph.outfit,
  "terminal-ui": terminalUi.outfit,
  "ukiyo-e": ukiyoE.outfit,
  vaporwave: vaporwave.outfit,
  y2k: y2k.outfit,
};

export const COMPLETE_STYLES = Object.keys(OUTFITS);
export const outfitFor = (style: string): string | undefined => OUTFITS[style];
