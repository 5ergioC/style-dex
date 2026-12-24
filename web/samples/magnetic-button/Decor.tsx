"use client";

import { useEffect, useRef } from "react";
import type { SampleCopy } from "../Template";
import { useReducedMotion } from "@/lib/useReducedMotion";
import css from "./decor.module.css";

/**
 * Magnetic button sample. Besides the template's two buttons, a row of round icon buttons (decorative), each
 * inside a dashed ring that marks its activation field, larger than the button itself. With a fine pointer
 * every button leans toward the pointer by 0.4 of its offset (data token --magnet-strength), the icon inside
 * by 0.6 (--magnet-label-strength, a parallax against the shell), and the pull fades out smoothly over the
 * 80px field (--magnet-radius) instead of cutting off at its edge; on leaving, CSS springs it back. At rest,
 * on touch screens and under reduced motion, a still pose shows one button pulled toward a drawn pointer.
 */

const STRENGTH = 0.4;
const LABEL_STRENGTH = 0.6;
const REACH = 80;

/** 1 inside the button, easing to 0 at REACH px beyond its edge (smoothstep), so the pull never jumps. */
const falloff = (dx: number, dy: number, halfW: number, halfH: number) => {
  const outside = Math.hypot(Math.max(Math.abs(dx) - halfW, 0), Math.max(Math.abs(dy) - halfH, 0));
  const t = Math.min(outside / REACH, 1);
  return 1 - t * t * (3 - 2 * t);
};

const ICONS = [
  <path key="arrow" d="M5 12h13M13 6l6 6-6 6" />,
  <path key="plus" d="M12 5v14M5 12h14" />,
  <path key="play" d="M8 5.5v13l11-6.5z" />,
  <path key="star" d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z" />,
  <path key="out" d="M7 17L17 7M9 7h8v8" />,
];

/** The translation an element is painted with at this moment, transitions included. */
const currentShift = (element: HTMLElement): [number, number] => {
  const transform = getComputedStyle(element).transform;
  if (!transform || transform === "none") return [0, 0];
  const matrix = new DOMMatrixReadOnly(transform);
  return [matrix.m41, matrix.m42];
};

type Magnet = { shell: HTMLElement; anchor: HTMLElement; label?: HTMLElement };

export function MagneticDecor({ copy }: { copy: SampleCopy }) {
  const row = useRef<HTMLDivElement>(null);
  const off = useReducedMotion();

  useEffect(() => {
    const orbs = row.current;
    const root = orbs?.parentElement;
    if (!orbs || !root || off || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const magnets: Magnet[] = [
      // Template buttons have no fixed wrapper, so they are their own anchor (their shift is subtracted).
      ...[...root.querySelectorAll<HTMLElement>('[data-part="button"]')].map((button) => ({ shell: button, anchor: button })),
      ...[...orbs.querySelectorAll<HTMLElement>("[data-orb]")].map((orb) => ({
        shell: orb.querySelector<HTMLElement>("[data-shell]")!,
        anchor: orb,
        label: orb.querySelector<HTMLElement>("[data-label]") ?? undefined,
      })),
    ];
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;

    const apply = () => {
      frame = 0;
      if (!pointer) return;
      for (const { shell, anchor, label } of magnets) {
        const box = anchor.getBoundingClientRect();
        // A template button is measured where it is drawn right now (mid-transition too): take that away.
        const [ox, oy] = anchor === shell ? currentShift(shell) : [0, 0];
        const dx = pointer.x - (box.left - ox + box.width / 2);
        const dy = pointer.y - (box.top - oy + box.height / 2);
        const pull = falloff(dx, dy, box.width / 2, box.height / 2);
        const tx = dx * STRENGTH * pull;
        const ty = dy * STRENGTH * pull;
        shell.style.transform = pull > 0.001 ? `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)` : "";
        shell.dataset.magnet = pull > 0.001 ? "on" : "";
        if (label) {
          const extra = LABEL_STRENGTH - STRENGTH;
          label.style.transform = pull > 0.001 ? `translate(${(dx * extra * pull).toFixed(1)}px, ${(dy * extra * pull).toFixed(1)}px)` : "";
        }
        if (anchor !== shell) anchor.dataset.magnet = shell.dataset.magnet;
      }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      pointer = { x: event.clientX, y: event.clientY };
      orbs.dataset.live = "on";
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      delete orbs.dataset.live;
      for (const { shell, anchor, label } of magnets) {
        shell.style.transform = "";
        shell.dataset.magnet = "";
        anchor.dataset.magnet = "";
        if (label) label.style.transform = "";
      }
    };
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", reset);
    return () => {
      reset();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", reset);
    };
  }, [off]);

  return (
    <>
      <p className={css.hint}>{off ? copy.reduced : copy.magnetHint}</p>
      <div ref={row} className={css.orbs} aria-hidden="true">
        {ICONS.map((icon, i) => (
          <span key={i} className={css.orb} data-orb={i}>
            <span className={css.ring} />
            <span className={css.shell} data-shell="">
              <svg className={css.icon} data-label="" viewBox="0 0 24 24" focusable="false">
                {icon}
              </svg>
            </span>
            {i === 1 ? (
              <svg className={css.ghost} viewBox="0 0 16 20" focusable="false">
                <path d="M1 1v15l4-3.5 2.6 6 2.6-1.1-2.6-5.9H13z" />
              </svg>
            ) : null}
          </span>
        ))}
      </div>
    </>
  );
}
