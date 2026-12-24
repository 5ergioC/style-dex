"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Runs `step(dt)` once per animation frame while `target` is on screen, and stops the loop while it is
 * not (no layout reads or style writes for a wall the reader scrolled past). `dt` is the time since the
 * previous frame in ms, capped at 64 so a resumed loop does not jump.
 */
export function useVisibleLoop(target: RefObject<Element | null>, step: (dt: number) => void) {
  const latest = useRef(step);
  useEffect(() => {
    latest.current = step;
  });

  useEffect(() => {
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      latest.current(Math.min(now - last, 64));
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    if (target.current) visibility.observe(target.current);
    return () => {
      visibility.disconnect();
      stop();
    };
  }, [target]);
}
