"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { Program, Stage, Step, Uniforms } from "./stage";

type Props = {
  /** Dynamic import of the sample's shader, so pages without it never download it. */
  load: () => Promise<{ program: Program }>;
  frame: (step: Step) => Uniforms;
  /** Lets the sample ask for one frame after an input while motion is reduced. */
  stage?: RefObject<Stage | null>;
  className?: string;
};

/**
 * A lazy canvas over its sample's static picture. The code loads when the canvas comes near the screen, the loop
 * stops off screen and in hidden tabs, and reduced motion draws single frames. Without WebGL the picture stays.
 */
export function ShaderStage({ load, frame, stage: shared, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const own = useRef<Stage | null>(null);
  const latest = useRef({ load, frame });
  const still = useReducedMotion();
  const stillNow = useRef(still);

  useEffect(() => {
    latest.current = { load, frame };
  });

  useEffect(() => {
    stillNow.current = still;
    own.current?.setStill(still);
  }, [still]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let visible = false;
    let requested = false;
    let disposed = false;
    const sync = () => own.current?.setRunning(visible && document.visibilityState === "visible");
    const begin = async () => {
      requested = true;
      try {
        const [{ startStage }, { program }] = await Promise.all([import("./stage"), latest.current.load()]);
        if (disposed) return;
        own.current = startStage(canvas, program, (step) => latest.current.frame(step), stillNow.current);
        if (shared) shared.current = own.current;
        sync();
      } catch (error) {
        console.warn("StyleDex stage:", error);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !requested) void begin();
        sync();
      },
      { rootMargin: "100px" },
    );
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      own.current?.destroy();
      own.current = null;
      if (shared) shared.current = null;
    };
  }, [shared]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
