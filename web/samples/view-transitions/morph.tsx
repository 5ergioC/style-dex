"use client";

import { flushSync } from "react-dom";

/**
 * Shared by the view-transitions sample (Decor.tsx) and its full-screen demo, so the two cannot drift:
 * the gradient tiles they both show, the morph runner and the per-name pseudo-element styles.
 *
 * Names are given only while a morph runs (between the click and the end of the animation) and are
 * scoped per component instance. So a page with two samples, the site header (`site-header`) and the
 * style emblem (`style-emblem`) can never share a name, and site navigations never pick up these parts.
 */

export type Tile = { id: string; from: string; to: string; angle: number };

/** The gradient tiles: the sample's indigo-to-cyan first, then five siblings in the same light palette. */
export const TILES: readonly Tile[] = [
  { id: "indigo", from: "#5a50f0", to: "#3ec1d3", angle: 135 },
  { id: "lagoon", from: "#2f6fe0", to: "#5edcc4", angle: 160 },
  { id: "dusk", from: "#7a4fe0", to: "#f07aa8", angle: 125 },
  { id: "mint", from: "#1f9e88", to: "#b8eda0", angle: 150 },
  { id: "ember", from: "#e0604f", to: "#f5c160", angle: 140 },
  { id: "slate", from: "#3a3f63", to: "#8f9bd6", angle: 130 },
];

export type TileId = string;

export const tileGradient = (tile: Tile) => `linear-gradient(${tile.angle}deg, ${tile.from}, ${tile.to})`;

/** Turns a React useId() value into a safe <custom-ident> prefix for view-transition-name. */
export const nameScope = (prefix: string, reactId: string) => `${prefix}-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

type ViewTransitionLike = { ready: Promise<void>; finished: Promise<void> };
type StartViewTransition = (update: () => void) => ViewTransitionLike;

const startFn = () => (document as Document & { startViewTransition?: StartViewTransition }).startViewTransition;

export const hasViewTransitions = () => typeof document !== "undefined" && typeof startFn() === "function";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type MorphSteps = {
  /** Gives the parts their names, synchronously, before the old snapshot is taken. */
  name: () => void;
  /** The state change itself. Runs inside flushSync so the new DOM exists when the browser snapshots it. */
  update: () => void;
  /** Takes the names away again once the animation is over (or skipped). */
  unname: () => void;
};

/**
 * Returns a morph runner for one component instance. Each call names the parts, runs the update inside
 * document.startViewTransition, and removes the names when it ends. A newer call skips the running one
 * (the browser does this); the generation check stops the older call's cleanup from removing the names
 * the newer one just set. Without the API, with the tab hidden or under reduced motion, the update simply
 * happens at once.
 */
export function createMorpher() {
  let generation = 0;
  return function morph({ name, update, unname }: MorphSteps): Promise<void> {
    const start = startFn();
    generation += 1;
    const mine = generation;
    if (typeof start !== "function" || document.hidden || reducedMotion()) {
      flushSync(update);
      unname();
      return Promise.resolve();
    }
    flushSync(name);
    const transition = start.call(document, () => flushSync(update));
    // `ready` rejects when the browser skips the animation (for example a duplicate name); the DOM update
    // still applies, so there is nothing to recover, only an unhandled rejection to avoid.
    transition.ready.catch(() => undefined);
    return transition.finished
      .catch(() => undefined)
      .then(() => {
        if (mine === generation) flushSync(unname);
      });
  };
}

/** Easing for every flight: quick start, long soft landing. */
const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

/**
 * Pseudo-element styles for this instance's names. Boxes (cards, colour blocks) keep their own aspect and
 * are cropped to the moving frame instead of being stretched; text keeps the browser default (scaled to
 * the frame's width). Rendered as a <style> element, so the rules only exist while the component does.
 */
export function MorphStyle({ boxes, texts, duration }: { boxes: string[]; texts: string[]; duration: number }) {
  const all = [...boxes, ...texts];
  if (!all.length) return null;
  const list = (pseudo: string, names: string[]) => names.map((name) => `::view-transition-${pseudo}(${name})`).join(",");
  const rules = [
    `${list("group", all)}{animation-duration:${duration}ms;animation-timing-function:${EASE}}`,
    `${list("old", all)},${list("new", all)}{animation-duration:${Math.round(duration * 0.6)}ms}`,
    boxes.length ? `${list("old", boxes)},${list("new", boxes)}{width:100%;height:100%;object-fit:cover;object-position:50% 0}` : "",
    // The new state fades in a little later than the old one fades out, so text never doubles up.
    `${list("new", all)}{animation-delay:${Math.round(duration * 0.15)}ms}`,
  ];
  return <style>{rules.join("")}</style>;
}
