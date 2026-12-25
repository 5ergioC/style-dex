"use client";

import { useMemo, useState, type CSSProperties } from "react";
import type { SampleCopy } from "../Template";
import { drawMaze, mazeWidth } from "./maze";
import css from "./decor.module.css";

const COLS = 9;
const ROWS = 10;
const SIZE = { "--maze-width": mazeWidth(COLS) } as CSSProperties;

/**
 * Net art decor: a narrow frame of links that do not explain themselves, and a maze written in HTML code
 * whose marked way ends nowhere. Any link draws another maze in place: no navigation, no windows, no
 * history entries. Screen readers get what sighted visitors are not told: what the links do and what the
 * drawing shows. The maze is drawn from a fixed seed on the server and changes only on a click.
 */
export function NetArtDecor({ copy }: { copy: SampleCopy }) {
  const [seed, setSeed] = useState(7);
  const maze = useMemo(() => drawMaze(COLS, ROWS, seed, copy.netHere), [seed, copy.netHere]);
  const link = (word: string, step: number) => (
    <button type="button" className={css.link} aria-label={`${word}: ${copy.netRedraw}`} onClick={() => setSeed((s) => s + step)}>
      {word}
    </button>
  );

  return (
    <>
      <div className={css.links}>
        {link(copy.netHere, 1)}
        {link(copy.netNotHere, 13)}
        {link(copy.netAgain, 101)}
        <span className={css.rest} aria-hidden="true">
          {"(\n(\n(\n)\n)\n)\n\n.\n\n\n.\n\n\n\n."}
        </span>
      </div>
      <div className={css.frame}>
        <pre className={css.maze} style={SIZE} role="img" aria-label={copy.netMaze}>
          {maze.map((runs, y) => (
            <span key={y}>
              {runs.map((run, i) => (run.kind === "path" ? <u key={i}>{run.text}</u> : run.text))}
              {"\n"}
            </span>
          ))}
        </pre>
      </div>
    </>
  );
}
