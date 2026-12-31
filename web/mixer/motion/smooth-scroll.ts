import type { Motion } from "./play";

/** The wheel sets a goal and the page glides to it, while titles and cards leave a trail as long as the page is fast. Touch, keys, scrollbar and links stay the browser's own. */
const motion: Motion = (page, scroller) => {
  let [goal, at, written, seen, trail, frame] = [0, 0, 0, scroller.scrollTop, 0, 0];
  let gliding = false;

  const step = () => {
    if (gliding) {
      at += (goal - at) * 0.1;
      if (Math.abs(goal - at) < 0.5) [at, gliding] = [goal, false];
      scroller.scrollTo({ top: at, behavior: "instant" });
      written = scroller.scrollTop;
    }
    const top = scroller.scrollTop;
    trail += (Math.max(-36, Math.min(36, top - seen)) - trail) * 0.18;
    seen = top;
    const still = !gliding && Math.abs(trail) < 0.1;
    if (still) trail = 0;
    page.style.setProperty("--trail", trail.toFixed(1));
    frame = still ? 0 : requestAnimationFrame(step);
  };
  const run = () => (frame ||= requestAnimationFrame(step));
  const wheel = (event: WheelEvent) => {
    if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scroller.clientHeight : 1;
    if (!gliding) goal = at = written = scroller.scrollTop;
    const next = Math.max(0, Math.min(scroller.scrollHeight - scroller.clientHeight, goal + event.deltaY * unit));
    if (next === goal) return;
    event.preventDefault();
    [goal, gliding] = [next, true];
    run();
  };
  const scroll = () => {
    // Someone else moved the page, with a key or the scrollbar: they decide.
    if (gliding && Math.abs(scroller.scrollTop - written) > 2) gliding = false;
    run();
  };
  page.addEventListener("wheel", wheel, { passive: false });
  document.addEventListener("scroll", scroll, { capture: true, passive: true });
  return () => {
    cancelAnimationFrame(frame);
    page.style.removeProperty("--trail");
    page.removeEventListener("wheel", wheel);
    document.removeEventListener("scroll", scroll, { capture: true });
  };
};
export default motion;
