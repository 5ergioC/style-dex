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
import { SpeakerDecor } from "./webgl-3d-scene/Decor";
import { RippleDecor } from "./webgl-image-distortion/Decor";
import { MeshDecor } from "./shader-mesh-gradient/Decor";
import { ChromeDecor } from "./liquid-metal/Decor";
import { SunsetDecor } from "./grain-noise-texture/Decor";
import { SleeveDecor } from "./halftone/Decor";
import { MeshworkDecor } from "./particle-effects/Decor";
import { AsciiBustDecor } from "./ascii-rendering/Decor";
import { DitherDecor } from "./dithering/Decor";
import { OpArtDecor } from "./op-art/Decor";
import { CustomCursorDecor } from "./custom-cursor/Decor";
import { InfiniteCanvasSampleDecor } from "./infinite-canvas/Decor";
import { KineticTypeDecor } from "./kinetic-typography/Decor";
import { ViewTransitionsDecor } from "./view-transitions/Decor";
import { MemphisDecor } from "./memphis-design/Decor";
import { RisographDecor } from "./risograph/Decor";
import { ArtNouveauDecor } from "./art-nouveau/Decor";
import { GlitchDecor } from "./glitch-effect/Decor";
import { MagneticDecor } from "./magnetic-button/Decor";
import { SmoothScrollPageDecor } from "./smooth-scroll/Decor";
import { LongDroughtDecor } from "./scrollytelling/Decor";
import { CloudForestDecor } from "./parallax-scrolling/Decor";
import { OakmoorDecor } from "./split-screen-layout/Decor";
import { OstraDecor } from "./broken-grid-layout/Decor";
import { TideReportDecor } from "./scroll-driven-animation/Decor";
import { UkiyoeDecor } from "./ukiyo-e/Decor";
import { LiquidGlassLensDecor } from "./liquid-glass/Decor";
import { FluentDesktopDecor } from "./fluent-design/Decor";
import { MaterialMailDecor } from "./material-design/Decor";
import { GeocitiesDecor } from "./web-1-0-geocities/Decor";
import { RetroWindowsDecor } from "./retro-windows-ui/Decor";
import { Y2kDecor } from "./y2k/Decor";
import { FrutigerAeroDecor } from "./frutiger-aero/Decor";
import { SkeuomorphismRadioDecor } from "./skeuomorphism/Decor";
import { PixelArtDecor } from "./pixel-art-ui/Decor";
import { ClassicMacDecor } from "./classic-mac-ui/Decor";
import { CybercoreDecor } from "./cybercore/Decor";
import { MaterialYouDecor } from "./material-you/Decor";
import { RecipeBoardDecor } from "./card-based-layout/Decor";
import { BentoTilesDecor } from "./bento-box-grid/Decor";
import { MasonryWallDecor } from "./masonry-layout/Decor";
import { CollageDecor } from "./collage/Decor";
import { PopArtDecor } from "./pop-art/Decor";
import { PointillismDecor } from "./pointillism/Decor";
import { ArtDecoDecor } from "./art-deco/Decor";
import { BauhausDecor } from "./bauhaus/Decor";
import { ConstructivismDecor } from "./constructivism/Decor";
import { DeStijlDecor } from "./de-stijl/Decor";
import { HandDrawnUiDecor } from "./hand-drawn-ui/Decor";
import { PsychedelicDecor } from "./psychedelic/Decor";
import { SynthwaveDecor } from "./synthwave-outrun/Decor";
import { DuotoneDecor } from "./duotone/Decor";
import { VaporwaveDecor } from "./vaporwave/Decor";
import { AuroraLightsDecor } from "./aurora-ui/Decor";
import { GlassBankDecor } from "./glassmorphism/Decor";
import { ClayPebbleDecor } from "./claymorphism/Decor";
import { NeumorphismHomeDecor } from "./neumorphism/Decor";
import { AntiDesignDecor } from "./anti-design/Decor";
import { BrutalismDecor } from "./brutalism/Decor";
import { NeubrutalismDecor } from "./neubrutalism/Decor";
import { SwissDecor } from "./minimalism-swiss/Decor";
import { EditorialDecor } from "./editorial-layout/Decor";
import { QuietLuxuryDecor } from "./quiet-luxury/Decor";
import { MidCenturyDecor } from "./mid-century-modern/Decor";
import { CyberpunkDecor } from "./cyberpunk-ui/Decor";
import { MaximalismDecor } from "./maximalism-web/Decor";
import { FlatDesignDecor } from "./flat-design/Decor";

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
import { template as asciiRenderingWords } from "./ascii-rendering/words";
import { template as cybercoreWords } from "./cybercore/words";
import { template as editorialLayoutWords } from "./editorial-layout/words";
import { template as handDrawnUiWords } from "./hand-drawn-ui/words";
import { template as quietLuxuryWords } from "./quiet-luxury/words";
import { template as webglImageDistortionWords } from "./webgl-image-distortion/words";
import { template as antiDesignWords } from "./anti-design/words";
import { template as artNouveauWords } from "./art-nouveau/words";
import { template as brokenGridLayoutWords } from "./broken-grid-layout/words";
import { template as cardBasedLayoutWords } from "./card-based-layout/words";
import { template as classicMacUiWords } from "./classic-mac-ui/words";
import { template as collageWords } from "./collage/words";
import { template as customCursorWords } from "./custom-cursor/words";
import { template as ditheringWords } from "./dithering/words";
import { template as duotoneWords } from "./duotone/words";
import { template as fluentDesignWords } from "./fluent-design/words";
import { template as frutigerAeroWords } from "./frutiger-aero/words";
import { template as glitchEffectWords } from "./glitch-effect/words";
import { template as infiniteCanvasWords } from "./infinite-canvas/words";
import { template as kineticTypographyWords } from "./kinetic-typography/words";
import { template as magneticButtonWords } from "./magnetic-button/words";
import { template as masonryLayoutWords } from "./masonry-layout/words";
import { template as materialDesignWords } from "./material-design/words";
import { template as materialYouWords } from "./material-you/words";
import { template as maximalismWebWords } from "./maximalism-web/words";
import { template as midCenturyModernWords } from "./mid-century-modern/words";
import { template as parallaxScrollingWords } from "./parallax-scrolling/words";
import { template as particleEffectsWords } from "./particle-effects/words";
import { template as pixelArtUiWords } from "./pixel-art-ui/words";
import { template as psychedelicWords } from "./psychedelic/words";
import { template as retroWindowsUiWords } from "./retro-windows-ui/words";
import { template as scrollytellingWords } from "./scrollytelling/words";
import { template as smoothScrollWords } from "./smooth-scroll/words";
import { template as splitScreenLayoutWords } from "./split-screen-layout/words";
import { template as synthwaveOutrunWords } from "./synthwave-outrun/words";
import { template as viewTransitionsWords } from "./view-transitions/words";
import { template as web10GeocitiesWords } from "./web-1-0-geocities/words";
import { template as artDecoWords } from "./art-deco/words";
import { template as bauhausWords } from "./bauhaus/words";
import { template as constructivismWords } from "./constructivism/words";
import { template as deStijlWords } from "./de-stijl/words";
import { template as grainNoiseTextureWords } from "./grain-noise-texture/words";
import { template as halftoneWords } from "./halftone/words";
import { template as liquidMetalWords } from "./liquid-metal/words";
import { template as opArtWords } from "./op-art/words";
import { template as pointillismWords } from "./pointillism/words";
import { template as popArtWords } from "./pop-art/words";
import { template as risographWords } from "./risograph/words";
import { template as scrollDrivenAnimationWords } from "./scroll-driven-animation/words";
import { template as shaderMeshGradientWords } from "./shader-mesh-gradient/words";
import { template as ukiyoEWords } from "./ukiyo-e/words";
import { template as webgl3dSceneWords } from "./webgl-3d-scene/words";
import { template as auroraUiWords } from "./aurora-ui/words";
import { template as bentoBoxGridWords } from "./bento-box-grid/words";
import { template as brutalismWords } from "./brutalism/words";
import { template as claymorphismWords } from "./claymorphism/words";
import { template as cyberpunkUiWords } from "./cyberpunk-ui/words";
import { template as flatDesignWords } from "./flat-design/words";
import { template as glassmorphismWords } from "./glassmorphism/words";
import { template as liquidGlassWords } from "./liquid-glass/words";
import { template as memphisDesignWords } from "./memphis-design/words";
import { template as minimalismSwissWords } from "./minimalism-swiss/words";
import { template as neubrutalismWords } from "./neubrutalism/words";
import { template as neumorphismWords } from "./neumorphism/words";
import { template as skeuomorphismWords } from "./skeuomorphism/words";
import { template as vaporwaveWords } from "./vaporwave/words";
import { template as y2kWords } from "./y2k/words";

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
  "ascii-rendering": css(asciiRendering, AsciiBustDecor, asciiRenderingWords),
  cybercore: css(cybercore, CybercoreDecor, cybercoreWords),
  "editorial-layout": css(editorialLayout, EditorialDecor, editorialLayoutWords),
  "hand-drawn-ui": css(handDrawnUi, HandDrawnUiDecor, handDrawnUiWords),
  "quiet-luxury": css(quietLuxury, QuietLuxuryDecor, quietLuxuryWords),
  "webgl-image-distortion": css(webglImageDistortion, RippleDecor, webglImageDistortionWords),
  "anti-design": css(antiDesign, AntiDesignDecor, antiDesignWords),
  "art-nouveau": css(artNouveau, ArtNouveauDecor, artNouveauWords),
  "broken-grid-layout": css(brokenGridLayout, OstraDecor, brokenGridLayoutWords),
  "card-based-layout": css(cardBasedLayout, RecipeBoardDecor, cardBasedLayoutWords),
  "classic-mac-ui": css(classicMacUi, ClassicMacDecor, classicMacUiWords),
  "collage": css(collage, CollageDecor, collageWords),
  "custom-cursor": css(customCursor, CustomCursorDecor, customCursorWords),
  "dithering": css(dithering, DitherDecor, ditheringWords),
  "duotone": css(duotone, DuotoneDecor, duotoneWords),
  "fluent-design": css(fluentDesign, FluentDesktopDecor, fluentDesignWords),
  "frutiger-aero": css(frutigerAero, FrutigerAeroDecor, frutigerAeroWords),
  "glitch-effect": css(glitchEffect, GlitchDecor, glitchEffectWords),
  "infinite-canvas": css(infiniteCanvas, InfiniteCanvasSampleDecor, infiniteCanvasWords),
  "kinetic-typography": css(kineticTypography, KineticTypeDecor, kineticTypographyWords),
  "magnetic-button": css(magneticButton, MagneticDecor, magneticButtonWords),
  "masonry-layout": css(masonryLayout, MasonryWallDecor, masonryLayoutWords),
  "material-design": css(materialDesign, MaterialMailDecor, materialDesignWords),
  "material-you": css(materialYou, MaterialYouDecor, materialYouWords),
  "maximalism-web": css(maximalismWeb, MaximalismDecor, maximalismWebWords),
  "mid-century-modern": css(midCenturyModern, MidCenturyDecor, midCenturyModernWords),
  "parallax-scrolling": css(parallaxScrolling, CloudForestDecor, parallaxScrollingWords),
  "particle-effects": css(particleEffects, MeshworkDecor, particleEffectsWords),
  "pixel-art-ui": css(pixelArtUi, PixelArtDecor, pixelArtUiWords),
  "psychedelic": css(psychedelic, PsychedelicDecor, psychedelicWords),
  "retro-windows-ui": css(retroWindowsUi, RetroWindowsDecor, retroWindowsUiWords),
  "scrollytelling": css(scrollytelling, LongDroughtDecor, scrollytellingWords),
  "smooth-scroll": css(smoothScroll, SmoothScrollPageDecor, smoothScrollWords),
  "split-screen-layout": css(splitScreenLayout, OakmoorDecor, splitScreenLayoutWords),
  "synthwave-outrun": css(synthwaveOutrun, SynthwaveDecor, synthwaveOutrunWords),
  "view-transitions": css(viewTransitions, ViewTransitionsDecor, viewTransitionsWords),
  "web-1-0-geocities": css(web10Geocities, GeocitiesDecor, web10GeocitiesWords),
  "art-deco": css(artDeco, ArtDecoDecor, artDecoWords),
  bauhaus: css(bauhaus, BauhausDecor, bauhausWords),
  constructivism: css(constructivism, ConstructivismDecor, constructivismWords),
  "de-stijl": css(deStijl, DeStijlDecor, deStijlWords),
  "grain-noise-texture": css(grainNoiseTexture, SunsetDecor, grainNoiseTextureWords),
  halftone: css(halftone, SleeveDecor, halftoneWords),
  "liquid-metal": css(liquidMetal, ChromeDecor, liquidMetalWords),
  "op-art": css(opArt, OpArtDecor, opArtWords),
  pointillism: css(pointillism, PointillismDecor, pointillismWords),
  "pop-art": css(popArt, PopArtDecor, popArtWords),
  risograph: css(risograph, RisographDecor, risographWords),
  "scroll-driven-animation": css(scrollDrivenAnimation, TideReportDecor, scrollDrivenAnimationWords),
  "shader-mesh-gradient": css(shaderMeshGradient, MeshDecor, shaderMeshGradientWords),
  "ukiyo-e": css(ukiyoE, UkiyoeDecor, ukiyoEWords),
  "webgl-3d-scene": css(webgl3dScene, SpeakerDecor, webgl3dSceneWords),
  "aurora-ui": css(auroraUi, AuroraLightsDecor, auroraUiWords),
  "bento-box-grid": css(bentoBoxGrid, BentoTilesDecor, bentoBoxGridWords),
  brutalism: css(brutalism, BrutalismDecor, brutalismWords),
  claymorphism: css(claymorphism, ClayPebbleDecor, claymorphismWords),
  "cyberpunk-ui": css(cyberpunkUi, CyberpunkDecor, cyberpunkUiWords),
  "flat-design": css(flatDesign, FlatDesignDecor, flatDesignWords),
  glassmorphism: css(glassmorphism, GlassBankDecor, glassmorphismWords),
  "liquid-glass": css(liquidGlass, LiquidGlassLensDecor, liquidGlassWords),
  "memphis-design": css(memphisDesign, MemphisDecor, memphisDesignWords),
  "minimalism-swiss": css(minimalismSwiss, SwissDecor, minimalismSwissWords),
  neubrutalism: css(neubrutalism, NeubrutalismDecor, neubrutalismWords),
  neumorphism: css(neumorphism, NeumorphismHomeDecor, neumorphismWords),
  skeuomorphism: css(skeuomorphism, SkeuomorphismRadioDecor, skeuomorphismWords),
  vaporwave: css(vaporwave, VaporwaveDecor, vaporwaveWords),
  y2k: css(y2k, Y2kDecor, y2kWords),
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
