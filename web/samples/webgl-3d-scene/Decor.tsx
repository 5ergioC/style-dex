"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { ShaderStage } from "./ShaderStage";
import type { Stage, Step } from "./stage";
import { shop } from "./words";

/** The three glazes: the swatch, and the same clay as the shader lights it. */
const CLAYS = [
  { swatch: "#c46a46", albedo: [0.7, 0.36, 0.24] },
  { swatch: "#3d5a4c", albedo: [0.2, 0.33, 0.27] },
  { swatch: "#ddd6cb", albedo: [0.82, 0.78, 0.72] },
] as const;

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const load = () => import("./speaker");

/**
 * Hum Audio's product page: the photo's clay speaker as a live scene behind the copy. Drag it (or use the arrow
 * keys) to go round it, let go and it keeps turning for a moment; the swatches change its clay.
 */
export function SpeakerDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(shop, locale);
  const [clay, setClay] = useState(0);
  const [degrees, setDegrees] = useState(0);
  const stage = useRef<Stage | null>(null);
  const pose = useRef({ yaw: 0, pitch: 0, speed: 0, clock: 0, touched: false, held: false, x: 0, y: 0, tint: [...CLAYS[0].albedo] as number[] });

  const frame = ({ dt, aspect, still }: Step) => {
    const now = pose.current;
    now.clock += dt;
    if (!now.held) {
      now.yaw += now.speed * dt;
      now.speed *= Math.exp(-2.6 * dt);
    }
    const target = CLAYS[clay].albedo;
    const blend = still ? 1 : 1 - Math.exp(-7 * dt);
    now.tint = now.tint.map((value, i) => value + (target[i] - value) * blend);
    // Until somebody takes hold of it, it sways a little to show that it is not a picture.
    const sway = now.touched || still ? 0 : Math.sin(now.clock * 0.7) * 0.22;
    const tall = aspect < 1.3;
    return { u_yaw: now.yaw + sway, u_pitch: now.pitch, u_clay: now.tint, u_view: tall ? [0.065, 0, 1.12] : [0, 0, 1] };
  };

  const settle = () => setDegrees(((Math.round((pose.current.yaw * 180) / Math.PI) % 360) + 360) % 360);
  const turn = (yaw: number, pitch: number) => {
    const now = pose.current;
    if (!now.touched) {
      // Keep the angle it had while swaying, so taking hold does not make it jump.
      now.yaw += Math.sin(now.clock * 0.7) * 0.22;
      now.touched = true;
    }
    now.yaw += yaw;
    now.pitch = clamp(now.pitch + pitch, -0.16, 0.75);
    stage.current?.redraw();
  };

  const down = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    Object.assign(pose.current, { held: true, speed: 0, x: event.clientX, y: event.clientY });
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    const now = pose.current;
    if (!now.held) return;
    const dx = event.clientX - now.x;
    const dy = event.clientY - now.y;
    Object.assign(now, { x: event.clientX, y: event.clientY, speed: clamp(-dx * 0.35, -6, 6) });
    turn(-dx * 0.009, dy * 0.006);
  };
  const up = () => {
    pose.current.held = false;
    settle();
  };
  const key = (event: KeyboardEvent) => {
    const step = { ArrowLeft: 0.26, ArrowRight: -0.26 }[event.key];
    if (step === undefined) return;
    event.preventDefault();
    turn(step, 0);
    settle();
  };

  return (
    <>
      <div
        className={css.stage}
        role="slider"
        tabIndex={0}
        aria-label={words.turn}
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={degrees}
        aria-valuetext={`${degrees}°`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
      >
        <ShaderStage load={load} frame={frame} stage={stage} className={css.canvas} />
        <span className={css.hint} aria-hidden="true">
          <b>⟲</b> {words.hint}
        </span>
      </div>
      <div className={css.nav} aria-hidden="true">
        <b>Hum Audio</b>
        <span className={css.links}>
          {words.nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </div>
      <div className={css.options}>
        <div className={css.swatches} role="group" aria-label={words.clay}>
          {CLAYS.map(({ swatch }, i) => (
            <button
              key={swatch}
              type="button"
              aria-label={words.clays[i]}
              aria-pressed={clay === i}
              style={{ background: swatch }}
              onClick={() => {
                setClay(i);
                requestAnimationFrame(() => stage.current?.redraw());
              }}
            />
          ))}
        </div>
        <p className={css.price}>€249</p>
      </div>
    </>
  );
}
