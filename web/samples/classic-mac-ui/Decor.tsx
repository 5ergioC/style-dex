import type { SampleCopy } from "../Template";
import { pixelFilter } from "../decor";
import css from "./decor.module.css";

/** The 3px pixel grid for the type specimen only; the title is never filtered, so it always paints. */
const PixelDefs = pixelFilter(3);

/**
 * Classic Mac OS sample: the menu bar across the top (an apple glyph and the Finder menus) and two desktop
 * icons on the dithered grey (a hard disk and the trash), each with its white label chip. The apple is a
 * plain fruit drawn for StyleDex, not the Apple logo; the icons are drawn for StyleDex too.
 */
export function ClassicMacDecor({ copy }: { copy: SampleCopy }) {
  const words = copy;
  const menus = [words.macFile, words.macEdit, words.macView, words.macSpecial].filter(Boolean);

  return (
    <>
      <PixelDefs copy={copy} />
      <div className={css.menubar} aria-hidden="true">
        <AppleGlyph />
        {menus.map((label) => (
          <span key={label} className={css.menu}>
            {label}
          </span>
        ))}
      </div>

      <div className={css.icons} aria-hidden="true">
        <span className={css.icon}>
          <DiskIcon />
          {words.macDisk ? <span className={css.label}>{words.macDisk}</span> : null}
        </span>
        <span className={css.icon}>
          <TrashIcon />
          {words.macTrash ? <span className={css.label}>{words.macTrash}</span> : null}
        </span>
      </div>
    </>
  );
}

function AppleGlyph() {
  return (
    <svg className={css.apple} viewBox="0 0 12 14" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="6" y="0" width="2" height="1" />
      <rect x="5" y="1" width="2" height="1" />
      <rect x="5" y="2" width="1" height="2" />
      <rect x="2" y="3" width="3" height="1" />
      <rect x="7" y="3" width="3" height="1" />
      <rect x="1" y="4" width="10" height="1" />
      <rect x="0" y="5" width="12" height="5" />
      <rect x="1" y="10" width="10" height="1" />
      <rect x="1" y="11" width="10" height="1" />
      <rect x="2" y="12" width="3" height="1" />
      <rect x="7" y="12" width="3" height="1" />
    </svg>
  );
}

function DiskIcon() {
  return (
    <svg className={css.art} viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2" y="10" width="28" height="14" fill="#000" />
      <rect x="3" y="11" width="26" height="12" fill="#fff" />
      <rect x="3" y="20" width="26" height="1" fill="#000" />
      <rect x="6" y="14" width="12" height="2" fill="#000" />
      <rect x="24" y="14" width="2" height="2" fill="#000" />
      <rect x="3" y="24" width="27" height="1" fill="#000" />
      <rect x="30" y="11" width="1" height="14" fill="#000" />
      <rect x="5" y="21" width="1" height="1" fill="#000" />
      <rect x="26" y="21" width="1" height="1" fill="#000" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className={css.art} viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="13" y="2" width="6" height="1" fill="#000" />
      <rect x="12" y="3" width="1" height="2" fill="#000" />
      <rect x="19" y="3" width="1" height="2" fill="#000" />
      <rect x="6" y="5" width="20" height="4" fill="#000" />
      <rect x="7" y="6" width="18" height="2" fill="#fff" />
      <rect x="8" y="9" width="16" height="21" fill="#000" />
      <rect x="9" y="9" width="14" height="20" fill="#fff" />
      <rect x="11" y="11" width="1" height="16" fill="#000" />
      <rect x="15" y="11" width="1" height="16" fill="#000" />
      <rect x="16" y="11" width="1" height="16" fill="#000" />
      <rect x="20" y="11" width="1" height="16" fill="#000" />
    </svg>
  );
}
