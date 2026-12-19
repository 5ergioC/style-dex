"use client";

import { useEffect, useRef } from "react";
import { BLOCK, COIN, HEART, HEART_EMPTY, HERO, Sprite } from "./sprites";
import css from "./decor.module.css";

/**
 * Pixel art UI sample: a game HUD top right (hearts and a coin counter), and a ground strip along the
 * bottom edge (tiled grass over bricks) where a small hero stands next to a "?" block and a spinning coin.
 * All sprites drawn for StyleDex. Stepped (steps()) loops stop off screen and under reduced motion.
 */
export function PixelArtDecor() {
  const group = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = group.current;
    const host = element?.parentElement;
    if (!element || !host) return;
    const observer = new IntersectionObserver(([entry]) => element.toggleAttribute("data-offscreen", !entry.isIntersecting));
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={group} className={css.group} aria-hidden="true">
      <div className={css.hud}>
        <Sprite rows={HEART} className={css.icon} />
        <Sprite rows={HEART} className={css.icon} />
        <Sprite rows={HEART_EMPTY} className={css.icon} />
        <span className={css.count}>
          <Sprite rows={COIN} className={css.icon} />
          ×07
        </span>
      </div>

      <div className={css.stage}>
        <Sprite rows={BLOCK} className={css.block} />
        <Sprite rows={COIN} className={css.coin} />
        <Sprite rows={HERO} className={css.hero} />
      </div>
      <div className={css.ground} />
    </div>
  );
}
