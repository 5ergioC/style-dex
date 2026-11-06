import type { ComponentType } from "react";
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
import { PointillismDecor, PopArtDecor, shader, UkiyoeDecor } from "./decor";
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
export type Sample = { root: string; site: string; Decor?: ComponentType };

/** Builds an entry from a CSS module, failing the build if it lacks the .root or .site class. */
function css(module: Readonly<Record<string, string>>, Decor?: ComponentType): Sample {
  if (!module.root || !module.site) throw new Error("sample.module.css must define .root and .site");
  return { root: module.root, site: module.site, Decor };
}

const SAMPLES: Record<string, Sample> = {
  "art-deco": css(artDeco),
  bauhaus: css(bauhaus),
  constructivism: css(constructivism),
  "de-stijl": css(deStijl),
  "grain-noise-texture": css(grainNoiseTexture),
  halftone: css(halftone),
  "liquid-metal": css(liquidMetal, shader("metal", liquidMetal.gl)),
  "op-art": css(opArt),
  pointillism: css(pointillism, PointillismDecor),
  "pop-art": css(popArt, PopArtDecor),
  risograph: css(risograph),
  "scroll-driven-animation": css(scrollDrivenAnimation),
  "shader-mesh-gradient": css(shaderMeshGradient, shader("mesh", shaderMeshGradient.gl)),
  "ukiyo-e": css(ukiyoE, UkiyoeDecor),
  "webgl-3d-scene": css(webgl3dScene, shader("scene", webgl3dScene.gl)),
  "aurora-ui": css(auroraUi),
  "bento-box-grid": css(bentoBoxGrid),
  brutalism: css(brutalism),
  claymorphism: css(claymorphism),
  "cyberpunk-ui": css(cyberpunkUi),
  "flat-design": css(flatDesign),
  glassmorphism: css(glassmorphism),
  "liquid-glass": css(liquidGlass),
  "memphis-design": css(memphisDesign),
  "minimalism-swiss": css(minimalismSwiss),
  neubrutalism: css(neubrutalism),
  neumorphism: css(neumorphism),
  skeuomorphism: css(skeuomorphism),
  vaporwave: css(vaporwave),
  y2k: css(y2k),
};

export const getSample = (slug: string): Sample | undefined => SAMPLES[slug];
export const hasSample = (slug: string): boolean => slug in SAMPLES;
export const siteClassFor = (slug: string): string | undefined => SAMPLES[slug]?.site;
