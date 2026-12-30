import acidGraphics from "./acid-graphics.module.css";
import artDeco from "./art-deco.module.css";
import artNouveau from "./art-nouveau.module.css";
import auroraUi from "./aurora-ui.module.css";
import bauhaus from "./bauhaus.module.css";
import brutalism from "./brutalism.module.css";
import classicMacUi from "./classic-mac-ui.module.css";
import claymorphism from "./claymorphism.module.css";
import collage from "./collage.module.css";
import constructivism from "./constructivism.module.css";
import cybercore from "./cybercore.module.css";
import cyberpunkUi from "./cyberpunk-ui.module.css";
import deStijl from "./de-stijl.module.css";
import dithering from "./dithering.module.css";
import duotone from "./duotone.module.css";
import editorialLayout from "./editorial-layout.module.css";
import flatDesign from "./flat-design.module.css";
import fluentDesign from "./fluent-design.module.css";
import frutigerAero from "./frutiger-aero.module.css";
import glassmorphism from "./glassmorphism.module.css";
import glitchEffect from "./glitch-effect.module.css";
import grainNoiseTexture from "./grain-noise-texture.module.css";
import halftone from "./halftone.module.css";
import handDrawnUi from "./hand-drawn-ui.module.css";
import liquidGlass from "./liquid-glass.module.css";
import liquidMetal from "./liquid-metal.module.css";
import materialDesign from "./material-design.module.css";
import materialYou from "./material-you.module.css";
import memphisDesign from "./memphis-design.module.css";
import metalheart from "./metalheart.module.css";
import midCenturyModern from "./mid-century-modern.module.css";
import minimalismSwiss from "./minimalism-swiss.module.css";
import neubrutalism from "./neubrutalism.module.css";
import neumorphism from "./neumorphism.module.css";
import opArt from "./op-art.module.css";
import pc98 from "./pc-98.module.css";
import pixelArtUi from "./pixel-art-ui.module.css";
import pointillism from "./pointillism.module.css";
import popArt from "./pop-art.module.css";
import psychedelic from "./psychedelic.module.css";
import punkZine from "./punk-zine.module.css";
import retroWindowsUi from "./retro-windows-ui.module.css";
import risograph from "./risograph.module.css";
import shaderMeshGradient from "./shader-mesh-gradient.module.css";
import skeuomorphism from "./skeuomorphism.module.css";
import synthwaveOutrun from "./synthwave-outrun.module.css";
import terminalUi from "./terminal-ui.module.css";
import ukiyoE from "./ukiyo-e.module.css";
import vaporwave from "./vaporwave.module.css";
import y2k from "./y2k.module.css";

/** Styles that are complete in the mixer. The rest lend only their colors, type and borders. How to add one: README.md. */
const OUTFITS: Record<string, string> = {
  "acid-graphics": acidGraphics.outfit,
  "art-deco": artDeco.outfit,
  "art-nouveau": artNouveau.outfit,
  "aurora-ui": auroraUi.outfit,
  bauhaus: bauhaus.outfit,
  brutalism: brutalism.outfit,
  "classic-mac-ui": classicMacUi.outfit,
  claymorphism: claymorphism.outfit,
  collage: collage.outfit,
  constructivism: constructivism.outfit,
  cybercore: cybercore.outfit,
  "cyberpunk-ui": cyberpunkUi.outfit,
  "de-stijl": deStijl.outfit,
  dithering: dithering.outfit,
  duotone: duotone.outfit,
  "editorial-layout": editorialLayout.outfit,
  "flat-design": flatDesign.outfit,
  "fluent-design": fluentDesign.outfit,
  "frutiger-aero": frutigerAero.outfit,
  glassmorphism: glassmorphism.outfit,
  "glitch-effect": glitchEffect.outfit,
  "grain-noise-texture": grainNoiseTexture.outfit,
  halftone: halftone.outfit,
  "hand-drawn-ui": handDrawnUi.outfit,
  "liquid-glass": liquidGlass.outfit,
  "liquid-metal": liquidMetal.outfit,
  "material-design": materialDesign.outfit,
  "material-you": materialYou.outfit,
  "memphis-design": memphisDesign.outfit,
  metalheart: metalheart.outfit,
  "mid-century-modern": midCenturyModern.outfit,
  "minimalism-swiss": minimalismSwiss.outfit,
  neubrutalism: neubrutalism.outfit,
  neumorphism: neumorphism.outfit,
  "op-art": opArt.outfit,
  "pc-98": pc98.outfit,
  "pixel-art-ui": pixelArtUi.outfit,
  pointillism: pointillism.outfit,
  "pop-art": popArt.outfit,
  psychedelic: psychedelic.outfit,
  "punk-zine": punkZine.outfit,
  "retro-windows-ui": retroWindowsUi.outfit,
  risograph: risograph.outfit,
  "shader-mesh-gradient": shaderMeshGradient.outfit,
  skeuomorphism: skeuomorphism.outfit,
  "synthwave-outrun": synthwaveOutrun.outfit,
  "terminal-ui": terminalUi.outfit,
  "ukiyo-e": ukiyoE.outfit,
  vaporwave: vaporwave.outfit,
  y2k: y2k.outfit,
};

export const COMPLETE_STYLES = Object.keys(OUTFITS);
export const outfitFor = (style: string): string | undefined => OUTFITS[style];
