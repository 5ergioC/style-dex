import type { SampleCopy } from "../Template";
import css from "./decor.module.css";

/** A scallop shell in flat early-3D shading, drawn for StyleDex. */
function Shell({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 110">
      <path d="M60 104C44 104 36 96 34 88C8 74 -2 40 14 18C24 4 42 0 60 2C78 0 96 4 106 18C122 40 112 74 86 88C84 96 76 104 60 104Z" fill="#ff9ade" stroke="#0b4f6c" strokeWidth="4" />
      <path d="M60 92L22 22M60 92L38 8M60 92V4M60 92L82 8M60 92L98 22" stroke="#ff00b4" strokeWidth="5" fill="none" />
      <path d="M22 40C24 24 34 12 48 10" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Seapunk decor: tiled pool water that drifts slowly, the slogan bar, and a dolphin leaping from a fractal. */
export function SeapunkDecor({ copy }: { copy: SampleCopy }) {
  return (
    <>
      <div className={css.water} aria-hidden="true" />
      <p className={css.slogan} aria-hidden="true">
        <span>{copy.seaSlogan}</span>
        <b>≋ ▲ ≋</b>
      </p>
      <div className={css.scene} aria-hidden="true">
        <i className={css.fractal} />
        <i className={css.dolphin} />
        <Shell className={css.shell} />
        <Shell className={css.small} />
      </div>
    </>
  );
}
