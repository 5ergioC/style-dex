/**
 * Shared-element morph between pages: the emblem the visitor clicks grows into the emblem at the top of
 * the style page. Only one element per page may carry a view-transition name, so the source is named
 * at click time, just before Next.js navigates; the style page names its emblem block statically.
 * Browsers without the View Transitions API ignore the name and navigate as usual.
 */
export const MORPH_NAME = "style-emblem";

let marked: HTMLElement | null = null;

export function markMorphSource(element: Element | null | undefined) {
  if (marked) marked.style.viewTransitionName = "";
  if (!(element instanceof HTMLElement)) return;
  element.style.viewTransitionName = MORPH_NAME;
  marked = element;
}
