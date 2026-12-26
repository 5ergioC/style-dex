"use client";

import { useEffect, type RefObject } from "react";
import css from "./cursor.module.css";

/**
 * Custom cursor engine, shared by the boxed sample (Decor.tsx) and the full-screen demo
 * (samples/demos/custom-cursor/Demo.tsx), so both draw the same cursor with the same rules.
 *
 * Zones are marked with `data-cursor="<mode>"` (plus `data-cursor-label` for the label mode). Inside a
 * zone the native cursor is hidden (fine pointers only, see cursor.module.css) and a small dot marks the
 * exact click point with no lag; the ring eases toward the pointer and changes shape per mode. Outside
 * zones the native cursor stays and the ring just trails it. A tapering ribbon follows every movement,
 * wider in trail zones, and draws itself back into the pointer when it stops. Text fields always keep the native cursor.
 *
 * The loop is input-driven: it starts on pointer move or scroll and stops once the ring and the trail
 * have settled, and it cancels when the tab is hidden, so nothing runs while the page is idle.
 */

export type CursorMode = "default" | "label" | "trail" | "spotlight" | "invert" | "magnet" | "reveal" | "text";

/** Points of the ribbon. Each one follows the point before it, so the ribbon bends like a cord. */
const RIBBON_POINTS = 26;
/** Share of the distance to the next point that a ribbon point covers in a 60 Hz frame. */
const RIBBON_FOLLOW = 0.42;
/** Width of the ribbon at the pointer, in pixels; it is rounded there and tapers to a tip. */
const RIBBON_WIDTH = 9;
const RIBBON_WIDTH_TRAIL = 20;
/** Share of the remaining distance the ring covers each frame (the data's lerp range is 0.15 to 0.25). */
export const DEFAULT_EASE = 0.2;
/** How far a magnet leans toward the pointer, as a share of the pointer's offset from its centre. */
const MAGNET_PULL = 0.3;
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

/** Outline of a ribbon through `points` that is `width` wide at the first one and closes to a tip at the last. */
function ribbonPath(points: Point[], width: number): string {
  const left: string[] = [];
  const right: string[] = [];
  let normal: Point = { x: 0, y: 0 };
  points.forEach((point, i) => {
    const from = points[Math.max(0, i - 1)];
    const to = points[Math.min(points.length - 1, i + 1)];
    const length = Math.hypot(to.x - from.x, to.y - from.y);
    if (length > 0.01) normal = { x: -(to.y - from.y) / length, y: (to.x - from.x) / length };
    const t = i / (points.length - 1);
    const half = (width / 2) * (1 - t) * Math.min(1, Math.sqrt(t * 6));
    left.push(`${(point.x + normal.x * half).toFixed(1)} ${(point.y + normal.y * half).toFixed(1)}`);
    right.unshift(`${(point.x - normal.x * half).toFixed(1)} ${(point.y - normal.y * half).toFixed(1)}`);
  });
  return `M${[...left, ...right].join("L")}Z`;
}

/** Wires the cursor drawn by <CursorLayer> to pointer input over `host`. Returns the cleanup. */
export function attachCursor(host: HTMLElement, layer: HTMLElement, options: CursorOptions = {}): () => void {
  const ring = layer.querySelector<HTMLElement>("[data-role='ring']");
  const label = layer.querySelector<HTMLElement>("[data-role='label']");
  const dot = layer.querySelector<HTMLElement>("[data-role='dot']");
  const ribbon = layer.querySelector<SVGPathElement>("[data-role='ribbon'] path");
  if (!ring || !label || !dot) return () => {};

  const pointer: Point = { x: 0, y: 0 };
  const client: Point = { x: 0, y: 0 };
  const current: Point = { x: 0, y: 0 };
  const cord: Point[] = Array.from({ length: RIBBON_POINTS }, () => ({ x: 0, y: 0 }));
  let ribbonWidth = RIBBON_WIDTH;
  let lastTime = 0;
  let zone: HTMLElement | null = null;
  let magnetTarget: HTMLElement | null = null;
  let magnetOffset: Point = { x: 0, y: 0 };
  let frame = 0;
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

  const step = (time: number) => {
    frame = 0;
    // Frames since the last one at 60 Hz, so the ribbon has the same length on a 120 Hz screen.
    const frames = lastTime ? Math.min(3, (time - lastTime) / (1000 / 60)) : 1;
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

    const follow = 1 - (1 - RIBBON_FOLLOW) ** frames;
    cord[0] = { x: pointer.x, y: pointer.y };
    for (let i = 1; i < cord.length; i++) {
      cord[i].x += (cord[i - 1].x - cord[i].x) * follow;
      cord[i].y += (cord[i - 1].y - cord[i].y) * follow;
    }
    const wide = mode === "trail" ? RIBBON_WIDTH_TRAIL : mode === "text" ? 0 : RIBBON_WIDTH;
    ribbonWidth += (wide - ribbonWidth) * 0.2;

    ring.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
    dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;
    const tail = cord[cord.length - 1];
    const drawnBack = Math.hypot(tail.x - pointer.x, tail.y - pointer.y) < 0.5;
    ribbon?.setAttribute("d", drawnBack ? "" : ribbonPath(cord, ribbonWidth));
    if (zone && zoneBox) {
      zone.style.setProperty("--cx", `${current.x + box.left - zoneBox.left}px`);
      zone.style.setProperty("--cy", `${current.y + box.top - zoneBox.top}px`);
    }

    const settled = Math.abs(goal.x - current.x) + Math.abs(goal.y - current.y) < 0.3;
    const running = !settled || !drawnBack;
    lastTime = running ? time : 0;
    if (running) frame = requestAnimationFrame(step);
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    client.x = event.clientX;
    client.y = event.clientY;
    updateZone(event.target as Element);
    if (!visible) {
      // Start the ring and the trail on the pointer instead of sliding in from the corner.
      const box = layer.getBoundingClientRect();
      current.x = client.x - box.left;
      current.y = client.y - box.top;
      cord.forEach((point) => Object.assign(point, current));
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
    schedule();
  };

  const onVisibility = () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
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

/** The drawn cursor: the ribbon, the ring (with its label) and the hotspot dot. Decorative only. */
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
      <svg data-role="ribbon" className={css.ribbon}>
        <path />
      </svg>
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
 * A still picture of the cursor (the ribbon leading into a ring, or a labelled disc alone), for touch
 * screens, reduced motion and the resting state of the demo's zones.
 */
export function CursorStill({ label, ribbon = false, className }: { label?: string; ribbon?: boolean; className?: string }) {
  return (
    <span className={[css.still, className].filter(Boolean).join(" ")} aria-hidden="true">
      {ribbon ? (
        <svg className={css.stillRibbon} viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 88C30 96 34 52 54 54S74 40 80 20C82 14 90 17 87 24C80 48 74 62 56 60S34 100 0 88Z" />
        </svg>
      ) : null}
      <span className={css.stillRing} data-labelled={label ? "" : undefined}>
        {label}
      </span>
    </span>
  );
}

export { css as cursorCss };
