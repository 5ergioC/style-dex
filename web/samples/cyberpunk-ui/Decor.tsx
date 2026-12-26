"use client";

import type { SampleCopy } from "../Template";
import { usePauseOffscreen } from "../usePauseOffscreen";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

/**
 * Cyberpunk UI decor: the street the game is set in (Neon Tokyo, CC0, see ATTRIBUTION.md), the site's top bar and
 * a HUD panel whose uplink bar fills. Everything here is scenery, so it is hidden from assistive technology.
 */
export function CyberpunkDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const scene = usePauseOffscreen<HTMLDivElement>();
  return (
    <div ref={scene} className={css.scene} aria-hidden="true">
      <div className={css.street} />
      <div className={css.bar}>
        <b>NEON//GRID</b>
        <span>{t.nav}</span>
      </div>
      <div className={css.hud}>
        <span>
          {t.hud.district} <b>SHINJUKU-07</b>
        </span>
        <span>
          {t.hud.signal} <b>{t.hud.strong}</b>
        </span>
        <span>{t.hud.uplink} 72%</span>
        <i className={css.meter}>
          <i />
        </i>
        <small>{t.season}</small>
      </div>
    </div>
  );
}
