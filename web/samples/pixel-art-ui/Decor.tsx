"use client";

import { useState } from "react";
import type { SampleCopy } from "../Template";
import { usePauseOffscreen } from "../usePauseOffscreen";
import { wordsFor } from "../words";
import { CLOUDS, HERO, Pixels, SCENE, SLIME } from "./sprites";
import { page, template } from "./words";
import css from "./decor.module.css";

const MAX = { hp: 40, mp: 30 };

type Action = "fight" | "items" | "magic" | "run";
type Stats = { hp: number; mp: number };

const ACTIONS: Action[] = ["fight", "items", "magic", "run"];

/** What each command costs or gives back. */
const EFFECT: Record<Action, Stats> = {
  fight: { hp: -4, mp: 0 },
  items: { hp: 6, mp: 3 },
  magic: { hp: 0, mp: -5 },
  run: { hp: 0, mp: 0 },
};

const within = (value: number, max: number) => Math.min(max, Math.max(0, value));

/**
 * Pixel art UI decor: the bridge scene, the status bars and the command menu, which works: each command moves the
 * sprites in steps and changes the bars. All sprites are drawn for Stylonym.
 */
export function PixelArtDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const scene = usePauseOffscreen<HTMLDivElement>();
  const [stats, setStats] = useState<Stats>({ hp: 32, mp: 12 });
  const [turn, setTurn] = useState<{ action: Action; count: number }>({ action: "fight", count: 0 });
  const ownTitle = copy.heroTitle === wordsFor(template, locale).heroTitle;

  const play = (action: Action) => {
    setStats((now) => ({ hp: within(now.hp + EFFECT[action].hp, MAX.hp), mp: within(now.mp + EFFECT[action].mp, MAX.mp) }));
    setTurn((now) => ({ action, count: now.count + 1 }));
  };

  return (
    <>
      <div ref={scene} className={css.scene} data-own-title={ownTitle ? "" : undefined} aria-hidden="true">
        <svg viewBox="0 0 96 40" shapeRendering="crispEdges" focusable="false">
          <Pixels rects={SCENE} />
          <g className={css.clouds}>
            <Pixels rects={CLOUDS} />
          </g>
          <g key={turn.count} data-action={turn.count ? turn.action : undefined}>
            <g className={css.hero}>
              <Pixels rects={HERO} />
            </g>
            <g className={css.slime}>
              <Pixels rects={SLIME} />
            </g>
            <rect className={css.flash} width="96" height="40" fill="#ffffff" />
          </g>
        </svg>
      </div>
      <div className={css.stats}>
        <Meter name={t.hp} value={stats.hp} max={MAX.hp} />
        <Meter name={t.mp} value={stats.mp} max={MAX.mp} />
        <span>
          {t.gold} <b>0420</b>
        </span>
      </div>
      <div className={css.menu}>
        {ACTIONS.map((action) => (
          <button key={action} type="button" data-on={action === turn.action ? "" : undefined} onClick={() => play(action)}>
            {t.menu[action]}
          </button>
        ))}
      </div>
    </>
  );
}

function Meter({ name, value, max }: { name: string; value: number; max: number }) {
  return (
    <span className={css.meter}>
      {name} {value}/{max}
      <i>
        <i style={{ width: `${(value / max) * 100}%` }} />
      </i>
    </span>
  );
}
