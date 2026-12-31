/** Starts an effect on a page and returns how to stop it, which leaves the page as it was. `scroller` is what scrolls the page: the document, or the box it is in. */
export type Motion = (page: HTMLElement, scroller: Element) => () => void;

/** Runs an effect while the reader accepts motion, also when they change their mind. */
export function play(page: HTMLElement, motion: Motion) {
  const less = window.matchMedia("(prefers-reduced-motion: reduce)");
  let box = page.parentElement;
  while (box && !/auto|scroll/.test(getComputedStyle(box).overflowY)) box = box.parentElement;
  const scroller = box && box !== document.body ? box : document.documentElement;
  let stop: (() => void) | null = null;
  const update = () => {
    stop?.();
    stop = less.matches ? null : motion(page, scroller);
  };
  less.addEventListener("change", update);
  update();
  return () => {
    less.removeEventListener("change", update);
    stop?.();
  };
}
