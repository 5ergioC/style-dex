import { random } from "../random";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { shell } from "./words";

/** Squared stencil capitals, one 42-unit cell each, drawn for this sample. */
const LETTERS: Record<string, string> = {
  A: "M4 40V14L14 4H38V40M4 27H38",
  E: "M39 4H4V38H39M4 21H31",
  M: "M4 40V4H38V40M21 4V30",
  N: "M4 40V4H10L32 38H38V2",
  O: "M10 4H38V32L32 38H4V10Z",
  R: "M4 40V4H34L38 8V19L34 23H12M25 23L38 40",
  S: "M39 4H10L4 10V15L10 21H32L38 27V32L32 38H3",
  T: "M1 4H41M21 12V40",
  U: "M4 2V32L10 38H38V2",
  V: "M3 2V20L21 39L39 20V2",
};

function Lettering({ word, className, weight = 6 }: { word: string; className?: string; weight?: number }) {
  return (
    <svg className={className} viewBox={`0 0 ${word.length * 52 - 10} 42`} fill="none" stroke="currentColor" strokeWidth={weight}>
      {[...word].map((letter, i) => (
        <path key={i} d={LETTERS[letter]} transform={`translate(${i * 52} 0)`} />
      ))}
    </svg>
  );
}

function Barcode({ seed, bars }: { seed: number; bars: number }) {
  const next = random(seed);
  let x = 0;
  const path = Array.from({ length: bars }, () => {
    const width = next() < 0.62 ? 1 : next() < 0.6 ? 2 : 3;
    const d = `M${x} 0h${width}v20h-${width}z`;
    x += width + (next() < 0.7 ? 1 : 2);
    return d;
  }).join("");
  return (
    <svg className={css.barcode} viewBox={`0 0 ${x} 20`} preserveAspectRatio="none" fill="currentColor">
      <path d={path} />
    </svg>
  );
}

const VOLUMES = [
  ["07", "Sternum", "11.2001", 5],
  ["06", "Coldform", "06.2001", 9],
  ["05", "Nerve Press", "12.2000", 12],
  ["04", "Idle Load", "05.2000", 7],
  ["03", "Slow Alloy", "11.1999", 14],
  ["02", "Undertorque", "04.1999", 8],
  ["01", "First Cut", "10.1998", 3],
] as const;

const ARTISTS = ["I. Maro", "T. Esk", "O. Varga", "R. Quill", "L. Sorv"];

const DESKTOPS = [
  ["800 x 600", "212 KB"],
  ["1024 x 768", "340 KB"],
  ["1152 x 864", "418 KB"],
  ["1280 x 1024", "566 KB"],
] as const;

/** Heights of the level meter, in percent. */
const LEVELS = [34, 52, 78, 61, 90, 72, 44, 58, 83, 66, 38, 49, 70, 95, 62, 41, 30, 55];

/**
 * Metalheart decor: the site of an invented form laboratory. Shell and rib cage are one Blender render
 * (scripts/art/metalheart.py); the texts here sit on its recesses and use the same pixel coordinates.
 */
export function MetalheartDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(shell, locale);
  return (
    <div className={css.decor}>
      <div className={css.art} aria-hidden="true">
        <i className={css.sweep} />
        <div className={css.brand}>
          <Lettering word="TORVANE" weight={7} />
          <span>{words.lab}</span>
        </div>
        <div className={css.meter}>
          <span>{words.track}</span>
          <i>
            {LEVELS.map((level, i) => (
              <b key={i} style={{ height: `${level}%`, animationDelay: `${(i * 137) % 900}ms` }} />
            ))}
          </i>
        </div>
        <div className={css.volume}>
          <Lettering word="STERNUM" weight={5} />
          <span>TVN.07 — 11.2001</span>
        </div>
        <svg className={css.lines} viewBox="0 0 1200 1180" fill="none">
          <g stroke="#e3e9f2">
            <path d="M866 312L932 214H1050M866 312m-5 0h10m-5-5v10" />
            <path d={`M186 246L${words.parts.rib.length * 9 + 106} 296H72M186 246m-5 0h10m-5-5v10`} />
            <path d="M1052 606V624H1090M690 356L664 446" opacity=".7" />
            <path d="M72 132h14M72 132v14M1180 128h-14M1180 128v14M72 452v-14M1180 486v-14" opacity=".8" />
            <path d="M548 84V466M60 330H1200" strokeOpacity=".2" />
            <path d="M548 324v12M542 330h12M1000 324v12M994 330h12" />
          </g>
          <g stroke="#93a1b8" strokeOpacity=".55">
            <path d="M660 560H1096M660 560v6M704 560v4M748 560v6M792 560v4M836 560v6M880 560v4M924 560v6" />
            <path d="M1124 652v22M1129 652v22M1134 652v22M1139 652v22M1144 652v22M1149 652v22M1154 652v22" strokeWidth="2.5" />
            <path d="M584 486v20h-20M72 694h40M120 694h6M134 694h6" />
          </g>
          <rect x="932" y="196" width="118" height="18" />
          <rect x="72" y="278" width={words.parts.rib.length * 9 + 34} height="18" />
          <g className={css.tags} fill="#e3e9f2">
            <text x="940" y="208">{words.parts.pump} 01</text>
            <text x="78" y="290">{words.parts.rib} 14</text>
            <text x="660" y="582">{words.parts.loom} A/B</text>
            <text x="660" y="600" opacity=".7">X 118.20 Y 046.05</text>
            <text x="660" y="614" opacity=".7">R 0.018 +/- .002</text>
            <text x="1040" y="660" opacity=".8">38.4 MB</text>
            <text x="1040" y="674" opacity=".8">5 / 5 OK</text>
          </g>
        </svg>
        <span className={css.rail}>TVN–SHELL 2.1 / 0047</span>
      </div>

      <ul className={css.nav} aria-hidden="true">
        {words.nav.map((item, i) => (
          <li key={item} data-on={i === 0 || undefined}>
            {item}
          </li>
        ))}
      </ul>

      <section className={css.sheet}>
        <p className={css.strip}>{words.sheet}</p>
        <ol>
          {words.plates.map((plate, i) => (
            <li key={plate} data-plate={i + 1}>
              <span>
                <b>07.0{i + 1}</b> <em>{plate}</em> <small>{ARTISTS[i]}</small>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className={css.index}>
        <p className={css.strip}>{words.index}</p>
        <ol>
          {VOLUMES.map(([number, name, date, plates], i) => (
            <li key={number} data-on={i === 0 || undefined}>
              <b>{number}</b>
              <span>{name}</span>
              <i aria-hidden="true" style={{ backgroundSize: `${plates * 4}px 100%` }} />
              <time>{i === 0 ? words.current : date}</time>
            </li>
          ))}
          <li className={css.total}>
            <span>{words.total}</span>
            <time>{VOLUMES.reduce((sum, volume) => sum + volume[3], 0)}</time>
          </li>
        </ol>
      </section>

      <section className={css.desktops}>
        <p className={css.strip}>{words.desktops}</p>
        <ul>
          {DESKTOPS.map(([size, weight]) => (
            <li key={size}>
              <span>{size}</span>
              <span>{weight}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className={css.foot} aria-hidden="true">
        <Barcode seed={47} bars={78} />
        <span>{words.colophon}</span>
        <i className={css.inks} />
        <span>(c) 1998–2001 Torvane</span>
      </div>
    </div>
  );
}
