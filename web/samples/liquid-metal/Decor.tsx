"use client";

import { useRef, type PointerEvent } from "react";
import type { SampleCopy } from "../Template";
import { ShaderStage } from "../webgl-3d-scene/ShaderStage";
import type { Step } from "../webgl-3d-scene/stage";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page } from "./words";

const load = () => import("./chrome");
/** Camera distance over focal length: what one unit of the screen measures at the form's depth. */
const DEPTH = 6.2 / 1.9;

/**
 * Argent's showreel: the photo's chrome form, flowing. Moving the pointer over it stirs the metal; the faster the
 * hand, the deeper the wake, and it settles when the hand stops.
 */
export function ChromeDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  const live = useRef({ time: 0, stir: 0, energy: 0, x: 0, y: 0, tx: 0, ty: 0, view: [0, 0, 1] });

  const frame = ({ dt, aspect, still }: Step) => {
    const now = live.current;
    now.time += dt * (1 + now.stir);
    now.energy *= Math.exp(-1.1 * dt);
    now.stir += (now.energy - now.stir) * (1 - Math.exp(-6 * dt));
    const ease = 1 - Math.exp(-9 * dt);
    now.x += (now.tx - now.x) * ease;
    now.y += (now.ty - now.y) * ease;
    // In tall boxes the camera looks at the form, not left of it.
    now.view = aspect < 1.3 ? [0.31, 0.07, 1.2] : [0, 0, 1];
    return { u_time: now.time, u_mouse: [now.x, now.y], u_stir: still ? 0 : now.stir, u_view: now.view };
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const now = live.current;
    const [shiftX, shiftY, zoom] = now.view;
    const x = (((event.clientX - box.left) / box.width - 0.5) * (box.width / box.height) / zoom + shiftX) * DEPTH;
    const y = ((0.5 - (event.clientY - box.top) / box.height) / zoom + shiftY) * DEPTH;
    now.energy = Math.min(1.6, now.energy + Math.hypot(x - now.tx, y - now.ty) * 0.9);
    now.tx = x;
    now.ty = y;
  };

  return (
    <>
      <div className={css.stage} onPointerMove={move} aria-hidden="true">
        <ShaderStage load={load} frame={frame} className={css.canvas} />
        <p className={css.side}>
          {words.reel}
          <br />
          {words.stir}
        </p>
      </div>
      <div className={css.nav} aria-hidden="true">
        <b>ARGENT</b>
        <span className={css.links}>
          {words.nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </div>
    </>
  );
}
