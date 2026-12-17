import type { ComponentType } from "react";
import { ParallaxDemo } from "./parallax-scrolling/Demo";
import type { DemoProps } from "./types";

/**
 * Full-screen demos, for styles a boxed sample cannot show well (scroll effects, page-wide effects).
 * Each gets a page at /<locale>/styles/<slug>/demo/, linked from the style's live sample.
 */
export const DEMOS: Record<string, ComponentType<DemoProps>> = {
  "parallax-scrolling": ParallaxDemo,
};

export const hasDemo = (slug: string) => slug in DEMOS;
