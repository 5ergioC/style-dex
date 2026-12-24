"use client";

import { useEffect, useState } from "react";
import type { SampleCopy } from "../Template";
import css from "./decor.module.css";


const CLOCK_REFRESH_MS = 30_000;

const readClock = () => new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

/**
 * Retro Windows sample: two desktop icons on the teal desktop and a taskbar with a Start button, a pressed
 * task button for the open window and a clock tray. The clock shows the reader's time once mounted, so the
 * static HTML holds an empty tray rather than a wrong time. Icons and taskbar are drawn for StyleDex.
 */
export function RetroWindowsDecor({ copy }: { copy: SampleCopy }) {
  const words = copy;
  const [time, setTime] = useState("");

  useEffect(() => {
    setTime(readClock());
    const timer = window.setInterval(() => setTime(readClock()), CLOCK_REFRESH_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className={css.icons} aria-hidden="true">
        <span className={css.icon} data-selected="">
          <ComputerIcon />
          {words.winComputer ? <span className={css.iconLabel}>{words.winComputer}</span> : null}
        </span>
        <span className={css.icon}>
          <BinIcon />
          {words.winTrash ? <span className={css.iconLabel}>{words.winTrash}</span> : null}
        </span>
      </div>

      <div className={css.taskbar} aria-hidden="true">
        <span className={css.start}>
          <WindowGlyph />
          {words.winStart}
        </span>
        <span className={css.task}>
          <WindowGlyph />
          <span className={css.taskText}>{copy.heroTitle}</span>
        </span>
        <span className={css.tray}>{time}</span>
      </div>
    </>
  );
}

function WindowGlyph() {
  return (
    <svg className={css.glyph} viewBox="0 0 16 14" shapeRendering="crispEdges" aria-hidden="true">
      <rect width="16" height="14" fill="#000" />
      <rect x="1" y="1" width="14" height="12" fill="#fff" />
      <rect x="1" y="1" width="14" height="3" fill="#000080" />
    </svg>
  );
}

function ComputerIcon() {
  return (
    <svg className={css.art} viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="4" y="3" width="24" height="19" fill="#000" />
      <rect x="5" y="4" width="22" height="17" fill="#c0c0c0" />
      <rect x="5" y="4" width="22" height="1" fill="#fff" />
      <rect x="5" y="4" width="1" height="17" fill="#fff" />
      <rect x="7" y="6" width="18" height="12" fill="#000" />
      <rect x="8" y="7" width="16" height="10" fill="#008080" />
      <rect x="9" y="8" width="7" height="2" fill="#000080" />
      <rect x="9" y="10" width="7" height="4" fill="#fff" />
      <rect x="12" y="22" width="8" height="2" fill="#808080" />
      <rect x="3" y="24" width="26" height="6" fill="#000" />
      <rect x="4" y="25" width="24" height="4" fill="#c0c0c0" />
      <rect x="4" y="25" width="24" height="1" fill="#fff" />
      <rect x="19" y="27" width="6" height="1" fill="#000" />
      <rect x="7" y="27" width="2" height="1" fill="#008000" />
    </svg>
  );
}

function BinIcon() {
  return (
    <svg className={css.art} viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="6" y="5" width="20" height="4" fill="#000" />
      <rect x="7" y="6" width="18" height="2" fill="#dfdfdf" />
      <rect x="13" y="3" width="6" height="2" fill="#000" />
      <rect x="8" y="9" width="16" height="21" fill="#000" />
      <rect x="9" y="9" width="14" height="20" fill="#c0c0c0" />
      <rect x="9" y="9" width="2" height="20" fill="#fff" />
      <rect x="12" y="11" width="1" height="16" fill="#808080" />
      <rect x="16" y="11" width="1" height="16" fill="#808080" />
      <rect x="20" y="11" width="1" height="16" fill="#808080" />
    </svg>
  );
}
