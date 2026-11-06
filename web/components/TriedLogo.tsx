"use client";

import { skinFor } from "@/lib/skins";
import { Logo } from "./Logo";
import { useTriedStyle } from "./TryStyle";

/** The brand mark in the skin of the style currently tried on the site (default skin otherwise). */
export function TriedLogo({ svg, size }: { svg: string; size?: string }) {
  return <Logo svg={svg} skin={skinFor(useTriedStyle())} size={size} />;
}
