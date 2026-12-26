"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { market } from "./words";

/**
 * Displacement map for the lens, as an SVG image: one channel ramps across the lens (255 to 0), and a
 * neutral disc (128, no shift) covers the middle and fades out toward the rim. The result is a clear
 * centre and an edge that bends the backdrop inward, as a thick glass rim does.
 */
const lensMap = (axis: "x" | "y") => {
  const [full, neutral] = axis === "x" ? ["rgb(255,0,0)", "rgb(128,0,0)"] : ["rgb(0,255,0)", "rgb(0,128,0)"];
  const end = axis === "x" ? 'x2="1" y2="0"' : 'x2="0" y2="1"';
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200" preserveAspectRatio="none">` +
    `<defs><linearGradient id="g" x1="0" y1="0" ${end}><stop offset="0" stop-color="${full}"/><stop offset="1" stop-color="rgb(0,0,0)"/></linearGradient>` +
    `<radialGradient id="n"><stop offset="0" stop-color="${neutral}"/><stop offset="0.55" stop-color="${neutral}"/>` +
    `<stop offset="1" stop-color="${neutral}" stop-opacity="0"/></radialGradient></defs>` +
    `<rect width="200" height="200" fill="url(#g)"/><rect width="200" height="200" fill="url(#n)"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const MAP_X = lensMap("x");
const MAP_Y = lensMap("y");

/** Time constant of the lens's glide toward its target, in ms (the same on the way out and back). */
const GLIDE_MS = 140;
/** Strongest stretch along the direction of travel (0.1 = 10% longer, 10% narrower). */
const MAX_STRETCH = 0.1;

/** Each tab frames another corner of the market: zoom, and the point of the photo it zooms into. */
const VIEWS = [
  { zoom: 1.3, at: "12% 8%" },
  { zoom: 1, at: "50% 50%" },
  { zoom: 1.45, at: "78% 42%" },
  { zoom: 1.4, at: "30% 92%" },
];
/** The tab that is selected in the photo. */
const STALLS = 1;

/**
 * Liquid glass sample. The flowers fill the page and only the controls are glass: two SVG filters for Chromium's
 * `backdrop-filter: url()` bend the photo under the bars, and a glass drop follows a fine pointer over the sample
 * (clamped inside, eased the same way in every direction, stretched a little along its path). The tab bar's drop
 * slides to the chosen tab and the photo moves to another corner of the market under all the glass. The pointer's
 * drop is absent at rest, on touch screens and under reduced motion; other browsers show clear, blurred glass.
 */
export function LiquidGlassLensDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(market, locale);
  const name = useId();
  const [tab, setTab] = useState(STALLS);
  const lensRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lens = lensRef.current;
    const root = lens?.parentElement;
    if (!lens || !root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");

    let size = lens.offsetWidth;
    const rest = () => {
      const inset = Math.min(40, Math.max(16, root.clientWidth * 0.04));
      return { x: root.clientWidth - size - inset, y: inset };
    };
    let target = rest();
    let at = { ...target };
    let following = false;
    let frame = 0;
    let last = 0;

    const place = (stretch: number, angle: number) => {
      lens.style.translate = `${at.x.toFixed(1)}px ${at.y.toFixed(1)}px`;
      lens.style.transform =
        stretch > 0.002 ? `rotate(${angle}rad) scale(${1 + stretch}, ${1 - stretch}) rotate(${-angle}rad)` : "";
    };

    const step = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      const k = 1 - Math.exp(-dt / GLIDE_MS);
      const dx = (target.x - at.x) * k;
      const dy = (target.y - at.y) * k;
      at = { x: at.x + dx, y: at.y + dy };
      const speed = Math.hypot(dx, dy) / Math.max(dt, 1);
      place(Math.min(MAX_STRETCH, speed * 0.05), Math.atan2(dy, dx));
      if (Math.abs(target.x - at.x) + Math.abs(target.y - at.y) > 0.5) {
        frame = requestAnimationFrame(step);
      } else {
        at = { ...target };
        place(0, 0);
        frame = 0;
      }
    };
    const glide = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const snap = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      at = { ...target };
      place(0, 0);
    };

    const onMove = (event: PointerEvent) => {
      if (reduce.matches || !fine.matches || event.pointerType === "touch") return;
      const box = root.getBoundingClientRect();
      const half = size / 2;
      // Clamped inside the sample: the lens never chases a pointer it cannot reach.
      target = {
        x: Math.min(Math.max(event.clientX - box.left - half, 0), root.clientWidth - size),
        y: Math.min(Math.max(event.clientY - box.top - half, 0), root.clientHeight - size),
      };
      if (!following) {
        // The drop condenses where the pointer comes in.
        at = { ...target };
        place(0, 0);
      }
      following = true;
      lens.dataset.on = "";
      glide();
    };
    const onLeave = () => {
      if (!following) return;
      following = false;
      delete lens.dataset.on;
    };
    const onReduce = () => {
      onLeave();
      target = rest();
      snap();
    };
    const sizer = new ResizeObserver(() => {
      size = lens.offsetWidth;
      if (following) return;
      target = rest();
      snap();
    });

    sizer.observe(root);
    sizer.observe(lens);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    reduce.addEventListener("change", onReduce);
    snap();

    return () => {
      sizer.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      reduce.removeEventListener("change", onReduce);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <svg className={css.filterDefs} aria-hidden="true" focusable="false">
        <filter id="sd-liquid-glass" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="42" xChannelSelector="R" yChannelSelector="G" result="bent" />
          <feGaussianBlur in="bent" stdDeviation="3" />
        </filter>
        <filter
          id="sd-liquid-lens"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
          primitiveUnits="objectBoundingBox"
        >
          <feImage href={MAP_X} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="mapX" />
          <feImage href={MAP_Y} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="mapY" />
          <feComposite in="mapX" in2="mapY" operator="arithmetic" k2="1" k3="1" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="0.3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div
        className={css.photo}
        style={{ "--zoom": VIEWS[tab].zoom, "--at": VIEWS[tab].at } as CSSProperties}
        aria-hidden="true"
      />
      <div ref={lensRef} className={css.lens} aria-hidden="true" />
      <p className={css.pill} aria-hidden="true">
        {words.menu}
      </p>
      <div className={css.tabs} role="radiogroup" aria-label={words.tabs} style={{ "--tab": tab } as CSSProperties}>
        <i key={tab} className={css.drop} aria-hidden="true" />
        {words.places.map((place, i) => (
          <label key={place}>
            <input type="radio" name={name} checked={i === tab} onChange={() => setTab(i)} />
            <span>{place}</span>
          </label>
        ))}
      </div>
    </>
  );
}
