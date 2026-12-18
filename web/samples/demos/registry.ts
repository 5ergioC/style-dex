import type { ComponentType } from "react";
import { AsciiDemo } from "./ascii-rendering/Demo";
import { CustomCursorDemo } from "./custom-cursor/Demo";
import { DitherDemo } from "./dithering/Demo";
import { InfiniteCanvasDemo } from "./infinite-canvas/Demo";
import { KineticTypeDemo } from "./kinetic-typography/Demo";
import { OpArtDemo } from "./op-art/Demo";
import { ParallaxDemo } from "./parallax-scrolling/Demo";
import { ScrollDrivenDemo } from "./scroll-driven-animation/Demo";
import { ScrollytellingDemo } from "./scrollytelling/Demo";
import { SmoothScrollDemo } from "./smooth-scroll/Demo";
import type { DemoProps } from "./types";
import { ViewTransitionsDemo } from "./view-transitions/Demo";

/**
 * Full-screen demos, for styles a boxed sample cannot show well (scroll effects, page-wide effects).
 * Each gets a page at /<locale>/styles/<slug>/demo/, linked from the style's live sample.
 */
export const DEMOS: Record<string, ComponentType<DemoProps>> = {
  "ascii-rendering": AsciiDemo,
  "custom-cursor": CustomCursorDemo,
  dithering: DitherDemo,
  "infinite-canvas": InfiniteCanvasDemo,
  "kinetic-typography": KineticTypeDemo,
  "op-art": OpArtDemo,
  "parallax-scrolling": ParallaxDemo,
  "scroll-driven-animation": ScrollDrivenDemo,
  scrollytelling: ScrollytellingDemo,
  "smooth-scroll": SmoothScrollDemo,
  "view-transitions": ViewTransitionsDemo,
};

export const hasDemo = (slug: string) => slug in DEMOS;
