import acidGraphics from "./acid-graphics.module.css";
import antiDesign from "./anti-design.module.css";
import artDeco from "./art-deco.module.css";
import artNouveau from "./art-nouveau.module.css";
import asciiRendering from "./ascii-rendering.module.css";
import auroraUi from "./aurora-ui.module.css";
import bauhaus from "./bauhaus.module.css";
import bentoBoxGrid from "./bento-box-grid.module.css";
import brokenGridLayout from "./broken-grid-layout.module.css";
import brutalism from "./brutalism.module.css";
import cardBasedLayout from "./card-based-layout.module.css";
import classicMacUi from "./classic-mac-ui.module.css";
import claymorphism from "./claymorphism.module.css";
import collage from "./collage.module.css";
import constructivism from "./constructivism.module.css";
import customCursor from "./custom-cursor.module.css";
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
import indieWebRevival from "./indie-web-revival.module.css";
import infiniteCanvas from "./infinite-canvas.module.css";
import kineticTypography from "./kinetic-typography.module.css";
import lainWeb from "./lain-web.module.css";
import liquidGlass from "./liquid-glass.module.css";
import liquidMetal from "./liquid-metal.module.css";
import magneticButton from "./magnetic-button.module.css";
import masonryLayout from "./masonry-layout.module.css";
import materialDesign from "./material-design.module.css";
import materialYou from "./material-you.module.css";
import maximalismWeb from "./maximalism-web.module.css";
import memphisDesign from "./memphis-design.module.css";
import metalheart from "./metalheart.module.css";
import midCenturyModern from "./mid-century-modern.module.css";
import minimalismSwiss from "./minimalism-swiss.module.css";
import neoGothic from "./neo-gothic.module.css";
import netArt from "./net-art.module.css";
import neubrutalism from "./neubrutalism.module.css";
import neumorphism from "./neumorphism.module.css";
import opArt from "./op-art.module.css";
import parallaxScrolling from "./parallax-scrolling.module.css";
import particleEffects from "./particle-effects.module.css";
import pc98 from "./pc-98.module.css";
import pixelArtUi from "./pixel-art-ui.module.css";
import pointillism from "./pointillism.module.css";
import popArt from "./pop-art.module.css";
import psychedelic from "./psychedelic.module.css";
import punkZine from "./punk-zine.module.css";
import quietLuxury from "./quiet-luxury.module.css";
import retroWindowsUi from "./retro-windows-ui.module.css";
import risograph from "./risograph.module.css";
import sceneMyspace from "./scene-myspace.module.css";
import scrollDrivenAnimation from "./scroll-driven-animation.module.css";
import scrollytelling from "./scrollytelling.module.css";
import seapunk from "./seapunk.module.css";
import shaderMeshGradient from "./shader-mesh-gradient.module.css";
import siliconDreams from "./silicon-dreams.module.css";
import skeuomorphism from "./skeuomorphism.module.css";
import smoothScroll from "./smooth-scroll.module.css";
import splitScreenLayout from "./split-screen-layout.module.css";
import synthwaveOutrun from "./synthwave-outrun.module.css";
import terminalUi from "./terminal-ui.module.css";
import ukiyoE from "./ukiyo-e.module.css";
import vaporwave from "./vaporwave.module.css";
import viewTransitions from "./view-transitions.module.css";
import web10Geocities from "./web-1-0-geocities.module.css";
import webgl3dScene from "./webgl-3d-scene.module.css";
import webglImageDistortion from "./webgl-image-distortion.module.css";
import weirdcore from "./weirdcore.module.css";
import y2k from "./y2k.module.css";

/** Styles that are complete in the mixer. The rest lend only their colors, type and borders. How to add one: README.md. */
const OUTFITS: Record<string, string> = {
  "acid-graphics": acidGraphics.outfit,
  "anti-design": antiDesign.outfit,
  "art-deco": artDeco.outfit,
  "art-nouveau": artNouveau.outfit,
  "ascii-rendering": asciiRendering.outfit,
  "aurora-ui": auroraUi.outfit,
  bauhaus: bauhaus.outfit,
  "bento-box-grid": bentoBoxGrid.outfit,
  "broken-grid-layout": brokenGridLayout.outfit,
  brutalism: brutalism.outfit,
  "card-based-layout": cardBasedLayout.outfit,
  "classic-mac-ui": classicMacUi.outfit,
  claymorphism: claymorphism.outfit,
  collage: collage.outfit,
  constructivism: constructivism.outfit,
  "custom-cursor": customCursor.outfit,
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
  "indie-web-revival": indieWebRevival.outfit,
  "infinite-canvas": infiniteCanvas.outfit,
  "kinetic-typography": kineticTypography.outfit,
  "lain-web": lainWeb.outfit,
  "liquid-glass": liquidGlass.outfit,
  "liquid-metal": liquidMetal.outfit,
  "magnetic-button": magneticButton.outfit,
  "masonry-layout": masonryLayout.outfit,
  "material-design": materialDesign.outfit,
  "material-you": materialYou.outfit,
  "maximalism-web": maximalismWeb.outfit,
  "memphis-design": memphisDesign.outfit,
  metalheart: metalheart.outfit,
  "mid-century-modern": midCenturyModern.outfit,
  "minimalism-swiss": minimalismSwiss.outfit,
  "neo-gothic": neoGothic.outfit,
  "net-art": netArt.outfit,
  neubrutalism: neubrutalism.outfit,
  neumorphism: neumorphism.outfit,
  "op-art": opArt.outfit,
  "parallax-scrolling": parallaxScrolling.outfit,
  "particle-effects": particleEffects.outfit,
  "pc-98": pc98.outfit,
  "pixel-art-ui": pixelArtUi.outfit,
  pointillism: pointillism.outfit,
  "pop-art": popArt.outfit,
  psychedelic: psychedelic.outfit,
  "punk-zine": punkZine.outfit,
  "quiet-luxury": quietLuxury.outfit,
  "retro-windows-ui": retroWindowsUi.outfit,
  risograph: risograph.outfit,
  "scene-myspace": sceneMyspace.outfit,
  "scroll-driven-animation": scrollDrivenAnimation.outfit,
  scrollytelling: scrollytelling.outfit,
  seapunk: seapunk.outfit,
  "shader-mesh-gradient": shaderMeshGradient.outfit,
  "silicon-dreams": siliconDreams.outfit,
  skeuomorphism: skeuomorphism.outfit,
  "smooth-scroll": smoothScroll.outfit,
  "split-screen-layout": splitScreenLayout.outfit,
  "synthwave-outrun": synthwaveOutrun.outfit,
  "terminal-ui": terminalUi.outfit,
  "ukiyo-e": ukiyoE.outfit,
  vaporwave: vaporwave.outfit,
  "view-transitions": viewTransitions.outfit,
  "web-1-0-geocities": web10Geocities.outfit,
  "webgl-3d-scene": webgl3dScene.outfit,
  "webgl-image-distortion": webglImageDistortion.outfit,
  weirdcore: weirdcore.outfit,
  y2k: y2k.outfit,
};

export const COMPLETE_STYLES = Object.keys(OUTFITS);
export const outfitFor = (style: string): string | undefined => OUTFITS[style];
