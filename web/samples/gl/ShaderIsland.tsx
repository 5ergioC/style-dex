"use client";

import { useEffect, useRef } from "react";
import type { ProgramName } from "./programs";

type Props = { program: ProgramName; className?: string; /** Feed pointer position over the sample to the shader. */ interactive?: boolean };

/**
 * A lazy WebGL island. The server renders only an empty canvas over the sample's static CSS fallback.
 * The shader code loads (dynamic import) the first time the canvas scrolls into view. The loop pauses
 * off-screen and in hidden tabs; under prefers-reduced-motion it draws one still frame. If WebGL is
 * missing or fails, the canvas stays transparent and the CSS fallback shows.
 */
export function ShaderIsland({ program, className, interactive = false }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let controller: ReturnType<typeof import("./programs").start> = null;
    let visible = false;
    let loading = false;
    let disposed = false;

    const sync = () => controller?.setRunning(visible && document.visibilityState === "visible");

    const load = async () => {
      if (loading || controller) return;
      loading = true;
      try {
        const { start } = await import("./programs");
        if (disposed) return;
        controller = start(canvas, program, motion.matches);
        if (controller) canvas.dataset.ready = "true";
        sync();
      } catch {
        /* the static fallback stays visible */
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) void load();
        sync();
      },
      { rootMargin: "200px" },
    );
    observer.observe(canvas);

    const onMotion = () => controller?.setStill(motion.matches);
    // Interactive programs read the pointer over the whole sample (the canvas itself ignores pointer events).
    const area = canvas.parentElement;
    const toCanvas = (event: PointerEvent, inside: boolean) => {
      const box = canvas.getBoundingClientRect();
      controller?.setPointer((event.clientX - box.left) / box.width, 1 - (event.clientY - box.top) / box.height, inside);
    };
    const onMove = (event: PointerEvent) => toCanvas(event, true);
    const onLeave = (event: PointerEvent) => toCanvas(event, false);
    if (interactive && area) {
      area.addEventListener("pointermove", onMove);
      area.addEventListener("pointerleave", onLeave);
    }
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", sync);

    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", sync);
      area?.removeEventListener("pointermove", onMove);
      area?.removeEventListener("pointerleave", onLeave);
      controller?.destroy();
    };
  }, [program, interactive]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
