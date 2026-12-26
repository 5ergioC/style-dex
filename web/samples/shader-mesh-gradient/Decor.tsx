"use client";

import { useRef, type PointerEvent } from "react";
import type { SampleCopy } from "../Template";
import { ShaderStage } from "../webgl-3d-scene/ShaderStage";
import type { Step } from "../webgl-3d-scene/stage";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page } from "./words";

const load = () => import("./mesh");

/** Paloma's first screen: the photo's gradient, flowing, with a push that follows the pointer; and the menu. */
export function MeshDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  const live = useRef({ time: 0, push: 0, target: 0, x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });

  const frame = ({ dt, still }: Step) => {
    const now = live.current;
    now.time += dt;
    const ease = 1 - Math.exp(-3 * dt);
    now.x += (now.tx - now.x) * ease;
    now.y += (now.ty - now.y) * ease;
    now.push += (now.target - now.push) * ease;
    return { u_time: now.time, u_mouse: [now.x, now.y], u_push: still ? 0 : now.push };
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    Object.assign(live.current, { tx: (event.clientX - box.left) / box.width, ty: 1 - (event.clientY - box.top) / box.height, target: 1 });
  };

  return (
    <>
      <div className={css.stage} onPointerMove={move} onPointerLeave={() => (live.current.target = 0)} aria-hidden="true">
        <ShaderStage load={load} frame={frame} className={css.canvas} />
      </div>
      <div className={css.nav} aria-hidden="true">
        <b>Paloma</b>
        <span>{words.nav}</span>
      </div>
    </>
  );
}
