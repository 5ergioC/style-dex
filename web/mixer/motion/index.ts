import customCursor from "./custom-cursor";
import magneticButton from "./magnetic-button";
import type { Motion } from "./play";
import scrollDrivenAnimation from "./scroll-driven-animation";
import smoothScroll from "./smooth-scroll";
import viewTransitions from "./view-transitions";
import webglImageDistortion from "./webgl-image-distortion";

/** The styles that are a way of moving or reacting, and their effect. One file each, with the name of the style: ../script.ts reads it. */
export const MOTIONS: Record<string, Motion> = {
  "custom-cursor": customCursor,
  "magnetic-button": magneticButton,
  "scroll-driven-animation": scrollDrivenAnimation,
  "smooth-scroll": smoothScroll,
  "view-transitions": viewTransitions,
  "webgl-image-distortion": webglImageDistortion,
};
