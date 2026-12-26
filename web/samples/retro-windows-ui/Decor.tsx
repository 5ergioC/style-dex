"use client";

import { useEffect, useState } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import { page } from "./words";
import css from "./decor.module.css";

const CLOCK_REFRESH_MS = 30_000;
const SELECTED_AT_REST = 1;

const readClock = () => new Date().toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

/**
 * Retro Windows decor: the folder window behind the copy dialog, where files can be selected with the pointer, the
 * desktop icons and the taskbar. The clock shows the reader's time once mounted, so the static HTML holds an empty
 * tray rather than a wrong time. Scenery drawn for Stylonym, hidden from assistive technology.
 */
export function RetroWindowsDecor({ copy, locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  const [time, setTime] = useState("");
  const [selected, setSelected] = useState(SELECTED_AT_REST);

  useEffect(() => {
    setTime(readClock());
    const timer = window.setInterval(() => setTime(readClock()), CLOCK_REFRESH_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <div className={css.icons} aria-hidden="true">
        <span className={css.item}>
          <i className={css.doc} data-kind="computer" />
          <span>{copy.winComputer}</span>
        </span>
        <span className={css.item}>
          <i className={css.folder} />
          <span>{t.network}</span>
        </span>
        <span className={css.item}>
          <i className={css.doc} data-kind="bin" />
          <span>{copy.winTrash}</span>
        </span>
      </div>

      <div className={css.explorer} aria-hidden="true">
        <div className={css.caption}>{t.folder}</div>
        <div className={css.menu}>
          {t.menu.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
        <div className={css.files}>
          {t.files.map((file, i) => (
            <span key={file.name} className={css.item} data-selected={i === selected ? "" : undefined} onPointerDown={() => setSelected(i)}>
              <i className={file.kind === "folder" ? css.folder : css.doc} />
              <span>{file.name}</span>
            </span>
          ))}
        </div>
        <div className={css.status}>{t.objects}</div>
      </div>

      <div className={css.taskbar} aria-hidden="true">
        <span className={css.start}>
          <i />
          {copy.winStart}
        </span>
        <span className={css.task} data-open="">
          {t.folder}
        </span>
        <span className={css.task}>{copy.heroTitle}</span>
        <span className={css.tray}>{time}</span>
      </div>
    </>
  );
}
