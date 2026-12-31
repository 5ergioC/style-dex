import type { Motion } from "./play";

/** The button nearest to the pointer leans toward it, less the farther it is, and springs back when it leaves. One at a time, so two never collide. */
const motion: Motion = (page) => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  /** How far past its edge a button feels the pointer, in pixels, and how much of the distance it covers. */
  const [reach, strength] = [64, 0.38];
  const buttons = [...page.querySelectorAll<HTMLElement>('[data-mix="button"]')];
  const pulls = new Map(buttons.map((button) => [button, { x: 0, y: 0 }]));
  let frame = 0;
  let pointer: { x: number; y: number } | null = null;

  const free = (button: HTMLElement) => {
    button.style.removeProperty("translate");
    delete button.dataset.pulled;
    pulls.set(button, { x: 0, y: 0 });
  };
  const step = () => {
    frame = 0;
    if (!pointer || !buttons.length) return;
    const { x: pointerX, y: pointerY } = pointer;
    const near = buttons.map((button) => {
      // Its own place, without the pull that it has now.
      const [box, pull] = [button.getBoundingClientRect(), pulls.get(button)!];
      const [dx, dy] = [pointerX - (box.left - pull.x + box.width / 2), pointerY - (box.top - pull.y + box.height / 2)];
      const outside = Math.hypot(Math.max(Math.abs(dx) - box.width / 2, 0), Math.max(Math.abs(dy) - box.height / 2, 0));
      return { button, outside, dx, dy };
    });
    const nearest = near.reduce((best, one) => (one.outside < best.outside ? one : best), near[0]);
    for (const one of near) {
      const { button, outside, dx, dy } = one;
      if (one !== nearest || outside >= reach) {
        if ("pulled" in button.dataset) free(button);
        continue;
      }
      const force = strength * (1 - outside / reach);
      const [x, y] = [dx * force, dy * force];
      button.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      button.dataset.pulled = "";
      pulls.set(button, { x, y });
    }
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    pointer = { x: event.clientX, y: event.clientY };
    frame ||= requestAnimationFrame(step);
  };
  const leave = () => {
    cancelAnimationFrame(frame);
    [frame, pointer] = [0, null];
    buttons.forEach(free);
  };
  page.addEventListener("pointermove", move);
  page.addEventListener("pointerleave", leave);
  return () => {
    leave();
    page.removeEventListener("pointermove", move);
    page.removeEventListener("pointerleave", leave);
  };
};
export default motion;
