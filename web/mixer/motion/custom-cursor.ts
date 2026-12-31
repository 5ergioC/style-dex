import type { Motion } from "./play";

/** A disc follows the pointer with a slight delay and turns what it covers negative. It leaves its place in the title and goes back to it. */
const motion: Motion = (page) => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const title = page.querySelector<HTMLElement>('[data-block="title"]');
  if (!title) return () => {};
  const disc = document.createElement("i");
  disc.dataset.disc = "";
  disc.setAttribute("aria-hidden", "true");
  let frame = 0;
  let pointer: { x: number; y: number; size: number } | null = null;
  let at = { x: 0, y: 0, size: 0 };

  /** Where the disc rests, in the title. The numbers are the ones in the CSS. */
  const home = () => {
    const [outer, box, em] = [page.getBoundingClientRect(), title.getBoundingClientRect(), parseFloat(getComputedStyle(title).fontSize)];
    return { x: box.left - outer.left + 2.1 * em, y: box.top - outer.top + 0.55 * em, size: 1.6 * em };
  };
  const rest = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    disc.remove();
    delete page.dataset.live;
  };
  const step = () => {
    const goal = pointer ?? home();
    const near = Math.hypot(goal.x - at.x, goal.y - at.y) < 0.5 && Math.abs(goal.size - at.size) < 0.5;
    if (near && !pointer) return rest();
    at = near ? goal : { x: at.x + (goal.x - at.x) * 0.16, y: at.y + (goal.y - at.y) * 0.16, size: at.size + (goal.size - at.size) * 0.16 };
    disc.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px) scale(${(at.size / 100).toFixed(3)})`;
    frame = near ? 0 : requestAnimationFrame(step);
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const over = event.target as Element;
    const [outer, big] = [page.getBoundingClientRect(), home().size];
    // Small over what is pressed, away over what is written in, large over pictures.
    const size = over.closest("input") ? 0 : over.closest("button") ? big * 0.45 : over.closest('[data-mix="image"]') ? big * 1.5 : big;
    pointer = { x: event.clientX - outer.left - page.clientLeft, y: event.clientY - outer.top - page.clientTop, size };
    if (!disc.isConnected) {
      at = home();
      page.append(disc);
      page.dataset.live = "";
    }
    frame ||= requestAnimationFrame(step);
  };
  const leave = () => {
    pointer = null;
    if (disc.isConnected) frame ||= requestAnimationFrame(step);
  };
  page.addEventListener("pointermove", move);
  page.addEventListener("pointerleave", leave);
  return () => {
    rest();
    page.removeEventListener("pointermove", move);
    page.removeEventListener("pointerleave", leave);
  };
};
export default motion;
