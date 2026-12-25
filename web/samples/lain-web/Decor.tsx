import type { ReactNode } from "react";
import type { SampleCopy } from "../Template";
import { random } from "../random";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page } from "./words";

const STILLS = ["01:58", "03:58", "04:12", "04:13"];

function Win({ name, title, children }: { name: string; title: string; children: ReactNode }) {
  return (
    <div className={css.win} data-win={name}>
      <p className={css.bar}>{title}</p>
      {children}
    </div>
  );
}

/** Trace of the fan's hum, mirrored round the middle: even noise, and one slow swell that a fan does not make. */
function humPath() {
  const next = random(207);
  const bars: string[] = [];
  for (let x = 2; x < 320; x += 3) {
    const swell = Math.exp(-(((x - 214) / 26) ** 2)) * 25;
    const height = 2.5 + next() * 5 + swell * (0.55 + next() * 0.45);
    bars.push(`M${x} ${(32 - height).toFixed(1)}V${(32 + height).toFixed(1)}`);
  }
  return bars.join("");
}

const HUM = humPath();

/**
 * Lain web decor: Ilse's room seen as taped video (original render, scripts/art/lain-web.py), and the windows of the
 * node under the desk. The conversation is real text; the other windows only repeat the mood and are hidden from
 * assistive technology. `display: contents` lets every window take its own place in the sample's grid.
 */
export function LainWebDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(page, locale);
  return (
    <div className={css.desk}>
      <div className={css.room} aria-hidden="true" />
      <div className={css.masthead} aria-hidden="true">
        <b>pantry</b>
        <span>{t.keeper}</span>
        <i>{t.menu.map((item) => <span key={item}>{item}</span>)}</i>
      </div>
      <p className={css.away} lang="ja" aria-hidden="true">
        留守番中
      </p>

      <div className={css.left} aria-hidden="true">
        <Win name="tree" title={t.treeTitle}>
          <ul>
            {t.tree.map(([depth, name, remark]) => (
              <li key={name} data-depth={depth}>
                <span>{name}</span>
                {remark ? <em>{remark}</em> : null}
              </li>
            ))}
          </ul>
        </Win>
        <Win name="node" title={t.nodeTitle}>
          <div className={css.picture} />
        </Win>
        <Win name="log" title={t.logTitle}>
          <pre>{t.log.join("\n")}</pre>
        </Win>
        <Win name="dump" title={t.dumpTitle}>
          <div className={css.picture} />
        </Win>
      </div>

      <div className={css.middle}>
        <Win name="chat" title={t.chatTitle}>
          <ol>
            {t.chat.map((line) => (
              <li key={line.at} data-who={line.who}>
                <time>{line.at}</time>
                <b>{line.who}</b>
                <span>{line.text}</span>
              </li>
            ))}
          </ol>
          <p className={css.note}>{t.chatNote}</p>
        </Win>
        <div className={css.pair} aria-hidden="true">
          <Win name="handshake" title={t.handshakeTitle}>
            <svg viewBox="0 0 220 190">
              <g className={css.wires}>
                <path d="M34 30V184M112 30V184" />
                <path d="M190 30V184" strokeDasharray="2 5" />
                <path d="M34 52L108 68M104 62l5 6-8 3M112 92L38 108M43 101l-6 7 8 3" />
                <path d="M190 92L38 146M45 138l-8 8 11 2" data-odd="" />
              </g>
              <text x="34" y="20">{t.you}</text>
              <text x="112" y="20">pantry</text>
              <text x="190" y="20">{t.nobody}</text>
              <text x="72" y="52">{t.hello}</text>
              <text x="72" y="92">{t.hello}</text>
              <text x="146" y="128" data-odd="">{t.hello}</text>
            </svg>
          </Win>
          <Win name="hum" title={t.humTitle}>
            <svg viewBox="0 0 320 64" preserveAspectRatio="none">
              <path d={HUM} />
              <path d="M214 0V64" data-odd="" />
            </svg>
            <p>{t.hum}</p>
          </Win>
        </div>
      </div>

      <div className={css.window} aria-hidden="true">
        <Win name="north" title={t.windowTitle}>
          <div className={css.picture} />
        </Win>
      </div>

      <div className={css.stills} aria-hidden="true">
        <Win name="stills" title={t.stillsTitle}>
          <ol>
            {STILLS.map((at) => (
              <li key={at}>
                <i />
                <span>{at}</span>
              </li>
            ))}
          </ol>
          <p>{t.stillsNote}</p>
        </Win>
      </div>
    </div>
  );
}
