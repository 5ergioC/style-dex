import type { TemplateWords, Words } from "./words";
import type { ComponentType } from "react";
import type { SampleCopy } from "./Template";
import artDeco from "./art-deco/sample.module.css";
import bauhaus from "./bauhaus/sample.module.css";
import constructivism from "./constructivism/sample.module.css";
import deStijl from "./de-stijl/sample.module.css";
import grainNoiseTexture from "./grain-noise-texture/sample.module.css";
import halftone from "./halftone/sample.module.css";
import liquidMetal from "./liquid-metal/sample.module.css";
import opArt from "./op-art/sample.module.css";
import pointillism from "./pointillism/sample.module.css";
import popArt from "./pop-art/sample.module.css";
import risograph from "./risograph/sample.module.css";
import scrollDrivenAnimation from "./scroll-driven-animation/sample.module.css";
import shaderMeshGradient from "./shader-mesh-gradient/sample.module.css";
import ukiyoE from "./ukiyo-e/sample.module.css";
import webgl3dScene from "./webgl-3d-scene/sample.module.css";
import { HalftoneDecor, shader } from "./decor";
import antiDesign from "./anti-design/sample.module.css";
import artNouveau from "./art-nouveau/sample.module.css";
import brokenGridLayout from "./broken-grid-layout/sample.module.css";
import cardBasedLayout from "./card-based-layout/sample.module.css";
import classicMacUi from "./classic-mac-ui/sample.module.css";
import collage from "./collage/sample.module.css";
import customCursor from "./custom-cursor/sample.module.css";
import dithering from "./dithering/sample.module.css";
import duotone from "./duotone/sample.module.css";
import fluentDesign from "./fluent-design/sample.module.css";
import frutigerAero from "./frutiger-aero/sample.module.css";
import glitchEffect from "./glitch-effect/sample.module.css";
import infiniteCanvas from "./infinite-canvas/sample.module.css";
import kineticTypography from "./kinetic-typography/sample.module.css";
import magneticButton from "./magnetic-button/sample.module.css";
import masonryLayout from "./masonry-layout/sample.module.css";
import materialDesign from "./material-design/sample.module.css";
import materialYou from "./material-you/sample.module.css";
import maximalismWeb from "./maximalism-web/sample.module.css";
import midCenturyModern from "./mid-century-modern/sample.module.css";
import parallaxScrolling from "./parallax-scrolling/sample.module.css";
import particleEffects from "./particle-effects/sample.module.css";
import pixelArtUi from "./pixel-art-ui/sample.module.css";
import psychedelic from "./psychedelic/sample.module.css";
import retroWindowsUi from "./retro-windows-ui/sample.module.css";
import scrollytelling from "./scrollytelling/sample.module.css";
import smoothScroll from "./smooth-scroll/sample.module.css";
import splitScreenLayout from "./split-screen-layout/sample.module.css";
import synthwaveOutrun from "./synthwave-outrun/sample.module.css";
import viewTransitions from "./view-transitions/sample.module.css";
import web10Geocities from "./web-1-0-geocities/sample.module.css";
import asciiRendering from "./ascii-rendering/sample.module.css";
import cybercore from "./cybercore/sample.module.css";
import editorialLayout from "./editorial-layout/sample.module.css";
import handDrawnUi from "./hand-drawn-ui/sample.module.css";
import quietLuxury from "./quiet-luxury/sample.module.css";
import webglImageDistortion from "./webgl-image-distortion/sample.module.css";
import { AsciiFieldDecor } from "./ascii-rendering/Decor";
import { DitherDecor } from "./dithering/Decor";
import { OpArtDecor } from "./op-art/Decor";
import {
  ParallaxDecor,
  ParticlesDecor,
  ScrollytellingDecor,
  SmoothScrollDecor,
} from "./interactive";
import { CustomCursorDecor } from "./custom-cursor/Decor";
import { InfiniteCanvasSampleDecor } from "./infinite-canvas/Decor";
import { KineticTypeDecor } from "./kinetic-typography/Decor";
import { ViewTransitionsDecor } from "./view-transitions/Decor";
import { MemphisDecor } from "./memphis-design/Decor";
import { RisographDecor } from "./risograph/Decor";
import { ArtNouveauDecor } from "./art-nouveau/Decor";
import { GlitchDecor } from "./glitch-effect/Decor";
import { MagneticDecor } from "./magnetic-button/Decor";
import { UkiyoeDecor } from "./ukiyo-e/Decor";
import { LiquidGlassLensDecor } from "./liquid-glass/Decor";
import { FluentRevealDecor } from "./fluent-design/Decor";
import { MaterialRippleDecor } from "./material-design/Decor";
import { GeocitiesDecor } from "./web-1-0-geocities/Decor";
import { RetroWindowsDecor } from "./retro-windows-ui/Decor";
import { Y2kDecor } from "./y2k/Decor";
import { FrutigerAeroDecor } from "./frutiger-aero/Decor";
import { SkeuomorphismDecor } from "./skeuomorphism/Decor";
import { PixelArtDecor } from "./pixel-art-ui/Decor";
import { ClassicMacDecor } from "./classic-mac-ui/Decor";
import { CybercoreDecor } from "./cybercore/Decor";
import { MaterialYouDecor } from "./material-you/Decor";
import { CardDeckDecor } from "./card-based-layout/Decor";
import { BentoTilesDecor } from "./bento-box-grid/Decor";
import { MasonryWallDecor } from "./masonry-layout/Decor";
import { CollageDecor } from "./collage/Decor";
import { PopArtPanelDecor } from "./pop-art/Decor";
import { PointillismFieldDecor } from "./pointillism/Decor";
import { HandDrawnUiDecor } from "./hand-drawn-ui/Decor";
import { PsychedelicDecor } from "./psychedelic/Decor";
import { SynthwaveDecor } from "./synthwave-outrun/Decor";
import { DuotoneDecor } from "./duotone/Decor";
import { VaporwaveDecor } from "./vaporwave/Decor";

import terminalUi from "./terminal-ui/sample.module.css";
import netArt from "./net-art/sample.module.css";
import pc98 from "./pc-98/sample.module.css";
import lainWeb from "./lain-web/sample.module.css";
import indieWebRevival from "./indie-web-revival/sample.module.css";
import sceneMyspace from "./scene-myspace/sample.module.css";
import weirdcore from "./weirdcore/sample.module.css";
import seapunk from "./seapunk/sample.module.css";
import punkZine from "./punk-zine/sample.module.css";
import neoGothic from "./neo-gothic/sample.module.css";
import metalheart from "./metalheart/sample.module.css";
import acidGraphics from "./acid-graphics/sample.module.css";
import siliconDreams from "./silicon-dreams/sample.module.css";
import { IndieWebRevivalDecor } from "./indie-web-revival/Decor";
import { SceneMyspaceDecor } from "./scene-myspace/Decor";
import { WeirdcoreDecor } from "./weirdcore/Decor";
import { SeapunkDecor } from "./seapunk/Decor";
import { PunkZineDecor } from "./punk-zine/Decor";
import { NeoGothicDecor } from "./neo-gothic/Decor";
import { MetalheartDecor } from "./metalheart/Decor";
import { AcidGraphicsDecor } from "./acid-graphics/Decor";
import { SiliconDreamsDecor } from "./silicon-dreams/Decor";
import { template as terminalUiWords } from "./terminal-ui/words";
import { template as netArtWords } from "./net-art/words";
import { template as pc98Words } from "./pc-98/words";
import { template as lainWebWords } from "./lain-web/words";
import { template as indieWebRevivalWords } from "./indie-web-revival/words";
import { template as sceneMyspaceWords } from "./scene-myspace/words";
import { template as weirdcoreWords } from "./weirdcore/words";
import { template as seapunkWords } from "./seapunk/words";
import { template as punkZineWords } from "./punk-zine/words";
import { template as neoGothicWords } from "./neo-gothic/words";
import { template as metalheartWords } from "./metalheart/words";
import { template as acidGraphicsWords } from "./acid-graphics/words";
import { template as siliconDreamsWords } from "./silicon-dreams/words";
import { TerminalDecor } from "./terminal-ui/Decor";
import { NetArtDecor } from "./net-art/Decor";
import { Pc98Decor } from "./pc-98/Decor";
import { LainWebDecor } from "./lain-web/Decor";

import auroraUi from "./aurora-ui/sample.module.css";
import bentoBoxGrid from "./bento-box-grid/sample.module.css";
import brutalism from "./brutalism/sample.module.css";
import claymorphism from "./claymorphism/sample.module.css";
import cyberpunkUi from "./cyberpunk-ui/sample.module.css";
import flatDesign from "./flat-design/sample.module.css";
import glassmorphism from "./glassmorphism/sample.module.css";
import liquidGlass from "./liquid-glass/sample.module.css";
import memphisDesign from "./memphis-design/sample.module.css";
import minimalismSwiss from "./minimalism-swiss/sample.module.css";
import neubrutalism from "./neubrutalism/sample.module.css";
import neumorphism from "./neumorphism/sample.module.css";
import skeuomorphism from "./skeuomorphism/sample.module.css";
import vaporwave from "./vaporwave/sample.module.css";
import y2k from "./y2k/sample.module.css";

/**
 * One entry per style in web/samples/<slug>/.
 * `root` restyles the shared template (scoped by CSS Modules, so samples never leak into each other).
 * `site` sets the same tokens on <body> for "try this style on the whole site".
 * `Decor` is an optional small component for what CSS alone cannot draw. It must be static under
 * prefers-reduced-motion, and heavy (3D/WebGL) decor must be lazy-loaded with a static fallback.
 */
export type Sample = { root: string; site: string; Decor?: DecorComponent; words?: Words<Partial<TemplateWords>> };
/** Decor gets the sample copy so interactive hints and labels are localized. */
export type DecorComponent = ComponentType<{ copy: SampleCopy; locale?: string }>;

/** Builds an entry from a CSS module, failing the build if it lacks the .root or .site class. */
function css(module: Readonly<Record<string, string>>, Decor?: DecorComponent, words?: Words<Partial<TemplateWords>>): Sample {
  if (!module.root || !module.site) throw new Error("sample.module.css must define .root and .site");
  return { root: module.root, site: module.site, Decor, words };
}

const SAMPLES: Record<string, Sample> = {
  "ascii-rendering": css(asciiRendering, AsciiFieldDecor),
  cybercore: css(cybercore, CybercoreDecor),
  "editorial-layout": css(editorialLayout),
  "hand-drawn-ui": css(handDrawnUi, HandDrawnUiDecor),
  "quiet-luxury": css(quietLuxury),
  "webgl-image-distortion": css(webglImageDistortion, shader("distort", webglImageDistortion.gl, true)),
  "anti-design": css(antiDesign),
  "art-nouveau": css(artNouveau, ArtNouveauDecor),
  "broken-grid-layout": css(brokenGridLayout),
  "card-based-layout": css(cardBasedLayout, CardDeckDecor),
  "classic-mac-ui": css(classicMacUi, ClassicMacDecor),
  "collage": css(collage, CollageDecor),
  "custom-cursor": css(customCursor, CustomCursorDecor),
  "dithering": css(dithering, DitherDecor),
  "duotone": css(duotone, DuotoneDecor),
  "fluent-design": css(fluentDesign, FluentRevealDecor),
  "frutiger-aero": css(frutigerAero, FrutigerAeroDecor),
  "glitch-effect": css(glitchEffect, GlitchDecor),
  "infinite-canvas": css(infiniteCanvas, InfiniteCanvasSampleDecor),
  "kinetic-typography": css(kineticTypography, KineticTypeDecor),
  "magnetic-button": css(magneticButton, MagneticDecor),
  "masonry-layout": css(masonryLayout, MasonryWallDecor),
  "material-design": css(materialDesign, MaterialRippleDecor),
  "material-you": css(materialYou, MaterialYouDecor),
  "maximalism-web": css(maximalismWeb),
  "mid-century-modern": css(midCenturyModern),
  "parallax-scrolling": css(parallaxScrolling, ParallaxDecor),
  "particle-effects": css(particleEffects, ParticlesDecor),
  "pixel-art-ui": css(pixelArtUi, PixelArtDecor),
  "psychedelic": css(psychedelic, PsychedelicDecor),
  "retro-windows-ui": css(retroWindowsUi, RetroWindowsDecor),
  "scrollytelling": css(scrollytelling, ScrollytellingDecor),
  "smooth-scroll": css(smoothScroll, SmoothScrollDecor),
  "split-screen-layout": css(splitScreenLayout),
  "synthwave-outrun": css(synthwaveOutrun, SynthwaveDecor),
  "view-transitions": css(viewTransitions, ViewTransitionsDecor),
  "web-1-0-geocities": css(web10Geocities, GeocitiesDecor),
  "art-deco": css(artDeco),
  bauhaus: css(bauhaus),
  constructivism: css(constructivism),
  "de-stijl": css(deStijl),
  "grain-noise-texture": css(grainNoiseTexture),
  halftone: css(halftone, HalftoneDecor),
  "liquid-metal": css(liquidMetal, shader("metal", liquidMetal.gl, true)),
  "op-art": css(opArt, OpArtDecor),
  pointillism: css(pointillism, PointillismFieldDecor),
  "pop-art": css(popArt, PopArtPanelDecor),
  risograph: css(risograph, RisographDecor),
  "scroll-driven-animation": css(scrollDrivenAnimation),
  "shader-mesh-gradient": css(shaderMeshGradient, shader("mesh", shaderMeshGradient.gl)),
  "ukiyo-e": css(ukiyoE, UkiyoeDecor),
  "webgl-3d-scene": css(webgl3dScene, shader("scene", webgl3dScene.gl, true)),
  "aurora-ui": css(auroraUi),
  "bento-box-grid": css(bentoBoxGrid, BentoTilesDecor),
  brutalism: css(brutalism),
  claymorphism: css(claymorphism),
  "cyberpunk-ui": css(cyberpunkUi),
  "flat-design": css(flatDesign),
  glassmorphism: css(glassmorphism),
  "liquid-glass": css(liquidGlass, LiquidGlassLensDecor),
  "memphis-design": css(memphisDesign, MemphisDecor),
  "minimalism-swiss": css(minimalismSwiss),
  neubrutalism: css(neubrutalism),
  neumorphism: css(neumorphism),
  skeuomorphism: css(skeuomorphism, SkeuomorphismDecor),
  vaporwave: css(vaporwave, VaporwaveDecor),
  y2k: css(y2k, Y2kDecor),
  "terminal-ui": css(terminalUi, TerminalDecor, terminalUiWords),
  "net-art": css(netArt, NetArtDecor, netArtWords),
  "pc-98": css(pc98, Pc98Decor, pc98Words),
  "lain-web": css(lainWeb, LainWebDecor, lainWebWords),
  "indie-web-revival": css(indieWebRevival, IndieWebRevivalDecor, indieWebRevivalWords),
  "scene-myspace": css(sceneMyspace, SceneMyspaceDecor, sceneMyspaceWords),
  weirdcore: css(weirdcore, WeirdcoreDecor, weirdcoreWords),
  seapunk: css(seapunk, SeapunkDecor, seapunkWords),
  "punk-zine": css(punkZine, PunkZineDecor, punkZineWords),
  "neo-gothic": css(neoGothic, NeoGothicDecor, neoGothicWords),
  metalheart: css(metalheart, MetalheartDecor, metalheartWords),
  "acid-graphics": css(acidGraphics, AcidGraphicsDecor, acidGraphicsWords),
  "silicon-dreams": css(siliconDreams, SiliconDreamsDecor, siliconDreamsWords),
};

export const getSample = (slug: string): Sample | undefined => SAMPLES[slug];
export const hasSample = (slug: string): boolean => slug in SAMPLES;
export const siteClassFor = (slug: string): string | undefined => SAMPLES[slug]?.site;
