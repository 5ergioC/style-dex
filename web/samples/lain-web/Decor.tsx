import type { SampleCopy } from "../Template";
import css from "./decor.module.css";

// Utility poles and sagging cables: [x of pole, y of its crossbar].
const POLES: [number, number][] = [
  [26, 30],
  [98, 40],
  [150, 48],
  [186, 53],
];

const cables = [0, 9, 18].flatMap((drop) =>
  POLES.slice(1).map(([x, y], i) => {
    const [px, py] = POLES[i];
    return `M${px} ${py + drop}Q${(px + x) / 2} ${Math.max(py, y) + drop + 14} ${x} ${y + drop * 0.6}`;
  }),
);

/**
 * Lain web decor: a portrait window with its colour channels slightly apart under fine scan lines, and small
 * windows around it (utility cables, a start-up log, a signal that has gone flat) with one lonely line of text. They are
 * decorative and never cover the reading windows. The channels part for one short step every nine seconds.
 */
export function LainWebDecor({ copy }: { copy: SampleCopy }) {
  return (
    <div className={css.desk} aria-hidden="true">
      <div className={css.window} data-window="portrait">
        <b>cam_0</b>
        <div className={css.picture}>
          <i data-channel="red" />
          <i data-channel="cyan" />
        </div>
      </div>
      <div className={css.window} data-window="cables">
        <b>~</b>
        <svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice">
          <rect width="200" height="110" fill="#2c2f6b" />
          <rect y="62" width="200" height="48" fill="#7a2f4a" />
          <path d={`${cables.join("")}M-20 34Q4 52 26 30M-20 44Q4 62 26 39`} fill="none" stroke="#000" strokeWidth="1.2" />
          {POLES.map(([x, y], i) => (
            <path key={x} d={`M${x} ${y - 10}V110M${x - 12 + i * 2} ${y}h${24 - i * 4}M${x - 10 + i * 2} ${y + 8}h${20 - i * 4}`} stroke="#000" strokeWidth={4 - i * 0.8} fill="none" />
          ))}
          <path d="M0 96h40v-14h26v10h30v-20h22v26h36v-12h46v24H0z" fill="#000" />
        </svg>
      </div>
      <div className={css.window} data-window="log">
        <b>log</b>
        <pre>
          {"mem  640k  ok\nline 0     --\nline 1     --\nline 2     ok\n"}
          {copy.lainUsers}
        </pre>
      </div>
      <div className={css.window} data-window="line">
        <b>~ ~</b>
        <svg viewBox="0 0 200 84" preserveAspectRatio="none" fill="none">
          <path d="M0 21h200M0 42h200M0 63h200M40 0v84M80 0v84M120 0v84M160 0v84" stroke="#2c2f6b" />
          <path d="M0 42h22l5-16 7 30 6-24 5 14 4-4h30l4-8 5 14 4-6h108" stroke="#59cfff" strokeWidth="1.5" />
        </svg>
      </div>
      <p className={css.slogan}>{copy.lainSlogan}</p>
    </div>
  );
}
