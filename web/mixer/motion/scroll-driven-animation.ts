import type { Motion } from "./play";

/** The scroll position is the clock: a bar tells how much of the page is read, and pictures, cards and charts fill in as they come up. Going back rewinds them. */
const motion: Motion = (page, scroller) => {
  const parts = [...page.querySelectorAll<HTMLElement>('[data-mix="image"], [data-block="panel"], [data-block="chart"], [data-block="table"]')];
  const between = (value: number) => Math.max(0, Math.min(1, value));
  let frame = 0;

  const update = () => {
    frame = 0;
    const height = scroller.clientHeight;
    const left = scroller.scrollHeight - height - scroller.scrollTop;
    // What a bar of the window covers at the top.
    const covered = parseFloat(getComputedStyle(scroller).scrollPaddingTop) || 0;
    const outer = page.getBoundingClientRect();
    const boxes = parts.map((part) => part.getBoundingClientRect());
    const read = outer.height - Math.min(height, outer.height);
    page.style.setProperty("--read", (read ? between((covered - outer.top) / Math.max(1, Math.min(read + covered, covered - outer.top + left))) : 1).toFixed(3));
    page.style.setProperty("--bar-y", `${Math.max(0, Math.min(outer.height - 6, covered - outer.top)).toFixed(1)}px`);
    parts.forEach((part, i) => {
      // Complete at 45% of the window, or where the end of the page leaves it.
      const end = Math.max(height * 0.45, boxes[i].top - left);
      part.style.setProperty("--in", between((height - boxes[i].top) / Math.max(1, height - end)).toFixed(3));
    });
  };
  const run = () => void (frame ||= requestAnimationFrame(update));
  const resized = new ResizeObserver(run);
  resized.observe(page);
  resized.observe(scroller);
  document.addEventListener("scroll", run, { capture: true, passive: true });
  page.dataset.live = "";
  update();
  return () => {
    cancelAnimationFrame(frame);
    resized.disconnect();
    document.removeEventListener("scroll", run, { capture: true });
    delete page.dataset.live;
    for (const name of ["--read", "--bar-y"]) page.style.removeProperty(name);
    for (const part of parts) part.style.removeProperty("--in");
  };
};
export default motion;
