import css from "./decor.module.css";

/** Registration mark: a circle and a cross in hairlines. */
function Mark({ corner }: { corner: string }) {
  return (
    <svg className={css.mark} data-corner={corner} viewBox="0 0 28 28" fill="none" stroke="#c9d3e0">
      <circle cx="14" cy="14" r="7" />
      <path d="M14 0v28M0 14h28" />
    </svg>
  );
}

/**
 * Metalheart decor: the machined form (rendered by scripts/art/metalheart.mjs) with a sight, hairlines,
 * registration marks and part numbers. All of it is ornament; the figures measure nothing.
 */
export function MetalheartDecor() {
  return (
    <div className={css.plate} aria-hidden="true">
      <i className={css.form} />
      <svg className={css.lines} viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet" fill="none" stroke="#c9d3e0">
        <circle cx="318" cy="206" r="176" strokeOpacity=".55" strokeDasharray="2 7" />
        <circle cx="318" cy="206" r="196" strokeOpacity=".4" />
        <path d="M318 2V44M318 368V418M96 206H138M498 206H596" strokeOpacity=".9" />
        <path d="M420 92L492 40H594M212 330L150 384H20" strokeOpacity=".8" />
        <path d="M492 34v12M150 378v12" />
      </svg>
      <span className={css.micro} data-at="top">
        Unit 04 / X 118.20
      </span>
      <span className={css.micro} data-at="bottom">
        SYS 2.1 — 0047 — R/L
      </span>
      <Mark corner="nw" />
      <Mark corner="ne" />
      <Mark corner="se" />
    </div>
  );
}
