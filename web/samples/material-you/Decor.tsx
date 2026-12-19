"use client";

import { useId } from "react";
import type { SampleCopy } from "../Template";
import css from "./decor.module.css";

/** Seed colours; the tonal roles for each live in sample.module.css (`.root:has([data-seed=…]:checked)`). */
const SEEDS = [
  { id: "purple", hex: "#6750A4" },
  { id: "green", hex: "#386A20" },
  { id: "blue", hex: "#0061A4" },
  { id: "orange", hex: "#9C4323" },
] as const;

/** Local copy keys from ./copy.json, merged into the sample messages by the main session. */

/**
 * Material You sample: a row of seed-colour swatches in the hero's top corner. Picking one re-themes every
 * surface, container and button from that seed (dynamic colour). Plain radio inputs, so it works with the
 * keyboard and without script; the selected swatch morphs from a circle to a rounded square.
 */
export function MaterialYouDecor({ copy }: { copy: SampleCopy }) {
  const name = useId();
  const label = copy.seedColor;
  return (
    <div className={css.seeds} role="radiogroup" aria-label={label}>
      {SEEDS.map((seed, index) => (
        <input
          key={seed.id}
          className={css.seed}
          type="radio"
          name={name}
          value={seed.id}
          data-seed={seed.id}
          aria-label={seed.hex}
          defaultChecked={index === 0}
          style={{ backgroundColor: seed.hex }}
        />
      ))}
    </div>
  );
}
