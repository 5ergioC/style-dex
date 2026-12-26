"use client";

import { useRef, useState, type PointerEvent } from "react";
import type { SampleCopy } from "../Template";
import { ShaderStage } from "../webgl-3d-scene/ShaderStage";
import type { Stage, Step } from "../webgl-3d-scene/stage";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page } from "./words";

const COUNT = 6;
const picture = (index: number) => `/sample-img/webgl-image-distortion-${(((index % COUNT) + COUNT) % COUNT) + 1}.webp`;
/** Where the ripple rests, as in the photo (0..1 from the bottom left). */
const HOME = { x: 607 / 960, y: 1 - 275 / 600 };
const load = () => import("./ripple");

/**
 * Atelier Nuit's carousel: six pictures under one shader. The ripple and the DRAG disc follow the pointer; dragging
 * melts one picture into the next, and letting go early springs it back. The counter is a button that does the same.
 */
export function RippleDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  const [index, setIndex] = useState(0);
  const stage = useRef<Stage | null>(null);
  const disc = useRef<HTMLSpanElement>(null);
  const live = useRef({ index: 0, toward: 1, mix: 0, target: 0, time: 0, x: HOME.x, y: HOME.y, tx: HOME.x, ty: HOME.y, force: 1, held: false, from: 0 });

  const land = () => {
    const now = live.current;
    now.index += now.toward;
    now.mix = now.target = 0;
    setIndex(((now.index % COUNT) + COUNT) % COUNT);
  };

  const frame = ({ dt, aspect, still }: Step) => {
    const now = live.current;
    now.time += dt;
    const ease = 1 - Math.exp(-7 * dt);
    const home = aspect < 1.3 ? { x: 0.56, y: 0.5 } : HOME;
    const goal = now.tx === HOME.x && now.ty === HOME.y ? home : { x: now.tx, y: now.ty };
    if (dt === 0 && now.time === 0) Object.assign(now, goal);
    now.x += (goal.x - now.x) * ease;
    now.y += (goal.y - now.y) * ease;
    if (still && now.target === 1) land();
    now.mix += (now.target - now.mix) * (now.held ? 1 - Math.exp(-14 * dt) : 1 - Math.exp(-4.5 * dt));
    if (!now.held && now.target === 1 && now.mix > 0.985) land();
    return {
      u_from: picture(now.index),
      u_to: picture(now.index + now.toward),
      u_mix: still ? 0 : now.mix,
      u_time: now.time,
      u_force: still ? 0 : 1,
      u_mouse: [now.x, now.y],
    };
  };

  const go = (toward: number) => {
    const now = live.current;
    if (now.target === 1) return;
    Object.assign(now, { toward, target: 1 });
    stage.current?.redraw();
  };

  const place = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    Object.assign(live.current, { tx: x, ty: 1 - y });
    disc.current?.style.setProperty("translate", `calc(${x * box.width}px - 50%) calc(${y * box.height}px - 50%)`);
    return x;
  };
  const down = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    if (live.current.target === 1) land();
    Object.assign(live.current, { held: true, from: place(event) });
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const x = place(event);
    const now = live.current;
    if (!now.held) return;
    const travel = x - now.from;
    if (Math.abs(travel) < 0.01) return;
    now.toward = travel < 0 ? 1 : -1;
    now.target = Math.min(0.95, Math.abs(travel) * 1.9);
  };
  const up = () => {
    const now = live.current;
    if (!now.held) return;
    now.held = false;
    now.target = now.target > 0.3 ? 1 : 0;
    stage.current?.redraw();
  };
  const leave = () => {
    if (live.current.held) return;
    Object.assign(live.current, { tx: HOME.x, ty: HOME.y });
    disc.current?.style.removeProperty("translate");
  };

  return (
    <>
      <div className={css.stage} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={leave}>
        <div role="img" aria-label={words.pictures[index]} className={css.picture}>
          <ShaderStage load={load} frame={frame} stage={stage} className={css.canvas} />
        </div>
        <span ref={disc} className={css.disc} aria-hidden="true">
          {words.drag}
        </span>
      </div>
      <div className={css.nav} aria-hidden="true">
        <b>Atelier Nuit</b>
        <span className={css.links}>
          {words.nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </div>
      <button type="button" className={css.count} aria-label={`${words.next}, 0${index + 1} / 0${COUNT}`} onClick={() => go(1)}>
        0{index + 1} / 0{COUNT}
      </button>
    </>
  );
}
