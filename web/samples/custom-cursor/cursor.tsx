"use client";

import { useEffect, type CSSProperties, type RefObject } from "react";
import css from "./cursor.module.css";

/**
 * Custom cursor engine, shared by the boxed sample (Decor.tsx) and the full-screen demo
 * (samples/demos/custom-cursor/Demo.tsx), so both draw the same cursor with the same rules.
 *
 * Zones are marked with `data-cursor="<mode>"` (plus `data-cursor-label` for the label mode). Inside a
 * zone the native cursor is hidden (fine pointers only, see cursor.module.css) and a small dot marks the
 * exact click point with no lag; the ring eases toward the pointer and changes shape per mode. Outside
 * zones the native cursor stays and the ring just trails it. Text fields always keep the native cursor.
 *
 * The loop is input-driven: it starts on pointer move or scroll and stops once the ring and the trail
 * have settled, and it cancels when the tab is hidden, so nothing runs while the page is idle.
 */

export type CursorMode = "default" | "label" | "trail" | "spotlight" | "invert" | "magnet" | "reveal" | "text";

export const TRAIL_DOTS = 12;
/** Share of the remaining distance the ring covers each frame (the data's lerp range is 0.15 to 0.25). */
export const DEFAULT_EASE = 0.2;
/** How far a magnet leans toward the pointer, as a share of the pointer's offset from its centre. */
const MAGNET_PULL = 0.3;
/** Frames of pointer history between two trail dots. */
const TRAIL_SPACING = 2;
const HISTORY = TRAIL_DOTS * TRAIL_SPACING + 1;
const TEXT_FIELDS = "input, textarea, select, [contenteditable]";
/** Diameter of the ring's outline shape before scaling (cursor.module.css, .outline). */
const OUTLINE_BASE = 200;

export type CursorOptions = {
  /** Read every frame, so a slider can change the easing live. */
  ease?: () => number;
  /** Read every frame; false turns magnet zones into plain zones. */
  magnet?: () => boolean;
};

/** True when a drawn cursor makes sense: a mouse or trackpad, and no request for reduced motion. */
export const cursorAllowed = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Point = { x: number; y: number };

/** Wires the cursor drawn by <CursorLayer> to pointer input over `host`. Returns the cleanup. */
export function attachCursor(host: HTMLElement, layer: HTMLElement, options: CursorOptions = {}): () => void {
  const ring = layer.querySelector<HTMLElement>("[data-role='ring']");
  const label = layer.querySelector<HTMLElement>("[data-role='label']");
  const dot = layer.querySelector<HTMLElement>("[data-role='dot']");
  const trail = [...layer.querySelectorAll<HTMLElement>("[data-role='trail']")];
  if (!ring || !label || !dot) return () => {};

  const pointer: Point = { x: 0, y: 0 };
  const client: Point = { x: 0, y: 0 };
  const current: Point = { x: 0, y: 0 };
  const history: Point[] = [];
  let zone: HTMLElement | null = null;
  let magnetTarget: HTMLElement | null = null;
  let magnetOffset: Point = { x: 0, y: 0 };
  let frame = 0;
  let idleFrames = 0;
  let moved = false;
  let hitTest = false;
  let visible = false;

  host.classList.add(css.live);

  /** Lets go of the magnet: it springs back with a short transition, which is removed once it ends. */
  const releaseMagnet = () => {
    const target = magnetTarget;
    magnetTarget = null;
    magnetOffset = { x: 0, y: 0 };
    if (!target) return;
    target.style.transition = "transform 320ms cubic-bezier(0.2, 0.8, 0.2, 1)";
    target.style.transform = "";
    const done = (event: TransitionEvent) => {
      if (event.propertyName !== "transform") return;
      target.removeEventListener("transitionend", done);
      if (target !== magnetTarget) target.style.transition = "";
    };
    target.addEventListener("transitionend", done);
  };

  /** Takes hold of a magnet. While held it follows the pointer with no transition, so it never lags. */
  const holdMagnet = (target: HTMLElement) => {
    releaseMagnet();
    magnetTarget = target;
    target.style.transition = "none";
  };

  /** Finds the zone under `element` and switches the cursor's mode when it changes. */
  const updateZone = (element: Element | null) => {
    const inHost = element && host.contains(element) ? element : null;
    const field = inHost?.closest<HTMLElement>(TEXT_FIELDS) ?? null;
    const next = field ?? inHost?.closest<HTMLElement>("[data-cursor]") ?? null;
    if (next === zone) return;
    if (zone) delete zone.dataset.cursorActive;
    releaseMagnet();
    zone = next;
    const mode: CursorMode = field ? "text" : ((zone?.dataset.cursor as CursorMode | undefined) ?? "default");
    if (zone && !field) zone.dataset.cursorActive = "";
    layer.dataset.mode = mode;
    if (zone && !field) layer.dataset.zone = "";
    else delete layer.dataset.zone;
    label.textContent = mode === "label" ? (zone?.dataset.cursorLabel ?? "") : "";
  };

  const step = () => {
    frame = 0;
    if (document.hidden) return;
    // Reads first, writes after, so the frame never forces a second layout.
    const box = layer.getBoundingClientRect();
    if (hitTest) {
      hitTest = false;
      updateZone(document.elementFromPoint(client.x, client.y));
    }
    pointer.x = client.x - box.left;
    pointer.y = client.y - box.top;
    const zoneBox = zone?.getBoundingClientRect();
    const mode = layer.dataset.mode as CursorMode;

    let goal: Point = pointer;
    const magnetOn = options.magnet?.() !== false;
    if (magnetOn) delete layer.dataset.magnetOff;
    else layer.dataset.magnetOff = "";
    if (mode === "magnet" && zone && magnetOn) {
      const target = zone.querySelector<HTMLElement>("[data-magnet]") ?? zone;
      if (target !== magnetTarget) holdMagnet(target);
      const rect = target.getBoundingClientRect();
      const centre = {
        x: rect.left + rect.width / 2 - magnetOffset.x - box.left,
        y: rect.top + rect.height / 2 - magnetOffset.y - box.top,
      };
      magnetOffset = { x: (pointer.x - centre.x) * MAGNET_PULL, y: (pointer.y - centre.y) * MAGNET_PULL };
      target.style.transform = `translate3d(${magnetOffset.x}px, ${magnetOffset.y}px, 0)`;
      layer.style.setProperty("--magnet-scale", String((Math.max(rect.width, rect.height) + 18) / OUTLINE_BASE));
      goal = { x: centre.x + magnetOffset.x, y: centre.y + magnetOffset.y };
    } else if (magnetTarget) {
      releaseMagnet();
    }

    const ease = Math.min(1, Math.max(0.02, options.ease?.() ?? DEFAULT_EASE));
    current.x += (goal.x - current.x) * ease;
    current.y += (goal.y - current.y) * ease;

    history.unshift({ x: pointer.x, y: pointer.y });
    if (history.length > HISTORY) history.length = HISTORY;
    idleFrames = moved ? 0 : idleFrames + 1;
    moved = false;

    ring.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
    dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
    trail.forEach((node, i) => {
      const point = history[Math.min((i + 1) * TRAIL_SPACING, history.length - 1)];
      node.style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
    });
    if (zone && zoneBox) {
      zone.style.setProperty("--cx", `${current.x + box.left - zoneBox.left}px`);
      zone.style.setProperty("--cy", `${current.y + box.top - zoneBox.top}px`);
    }

    const settled = Math.abs(goal.x - current.x) + Math.abs(goal.y - current.y) < 0.3;
    if (!settled || idleFrames < HISTORY) frame = requestAnimationFrame(step);
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    client.x = event.clientX;
    client.y = event.clientY;
    moved = true;
    updateZone(event.target as Element);
    if (!visible) {
      // Start the ring and the trail on the pointer instead of sliding in from the corner.
      const box = layer.getBoundingClientRect();
      current.x = client.x - box.left;
      current.y = client.y - box.top;
      history.length = 0;
      visible = true;
      layer.dataset.visible = "";
    }
    schedule();
  };

  const onLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    visible = false;
    delete layer.dataset.visible;
    delete layer.dataset.pressed;
    updateZone(null);
  };

  const onDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse") layer.dataset.pressed = "";
  };
  const onUp = () => delete layer.dataset.pressed;

  /** After a scroll or a click the element under a resting pointer may have changed. */
  const recheckZone = () => {
    if (!visible) return;
    hitTest = true;
    moved = true;
    schedule();
  };

  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerleave", onLeave);
  host.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  host.addEventListener("click", recheckZone);
  window.addEventListener("scroll", recheckZone, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    cancelAnimationFrame(frame);
    updateZone(null);
    host.classList.remove(css.live);
    delete layer.dataset.visible;
    host.removeEventListener("pointermove", onMove);
    host.removeEventListener("pointerleave", onLeave);
    host.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    host.removeEventListener("click", recheckZone);
    window.removeEventListener("scroll", recheckZone);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}

/**
 * Runs the cursor while `enabled` is true and the device has a fine pointer without reduced motion.
 * `host` defaults to the layer's parent element.
 */
export function useCustomCursor(
  layerRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  options: CursorOptions = {},
  hostRef?: RefObject<HTMLElement | null>,
) {
  const { ease, magnet } = options;
  useEffect(() => {
    const layer = layerRef.current;
    const host = hostRef ? hostRef.current : (layer?.parentElement ?? null);
    if (!layer || !host || !enabled || !cursorAllowed()) return;
    return attachCursor(host, layer, { ease, magnet });
  }, [layerRef, hostRef, enabled, ease, magnet]);
}

/** The drawn cursor: trail dots, the ring (with its label) and the hotspot dot. Decorative only. */
export function CursorLayer({
  ref,
  blend = "difference",
  className,
}: {
  ref: RefObject<HTMLDivElement | null>;
  blend?: "difference" | "normal";
  className?: string;
}) {
  return (
    <div ref={ref} className={[css.layer, className].filter(Boolean).join(" ")} data-mode="default" data-blend={blend} aria-hidden="true">
      {Array.from({ length: TRAIL_DOTS }, (_, i) => (
        <span key={i} data-role="trail" className={css.trail} style={{ "--i": i } as CSSProperties} />
      ))}
      <span data-role="ring" className={css.ring}>
        <span className={css.fill} />
        <span className={css.outline} />
        <span data-role="label" className={css.label} />
      </span>
      <span data-role="dot" className={css.dot} />
    </div>
  );
}

/**
 * A still picture of the cursor (a fading trail leading into a ring, optionally labelled), for touch
 * screens, reduced motion and the resting state. Shared by sample and demo so both draw it alike.
 */
export function CursorStill({ label, dots = 6, className }: { label?: string; dots?: number; className?: string }) {
  return (
    <span className={[css.still, className].filter(Boolean).join(" ")} aria-hidden="true">
      {Array.from({ length: dots }, (_, i) => (
        <span key={i} className={css.stillDot} style={{ "--i": i, "--n": dots } as CSSProperties} />
      ))}
      <span className={css.stillRing} data-labelled={label ? "" : undefined}>
        {label}
      </span>
    </span>
  );
}

export { css as cursorCss };
