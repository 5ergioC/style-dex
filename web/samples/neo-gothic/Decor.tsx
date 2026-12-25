import LETTERING from "./lettering.json";
import css from "./decor.module.css";

/** Pointed arch in a 0 to 1 box: two arcs that meet at the top. Shared by the clip and the drawn mouldings. */
const ARCH = "M0 1V0.42C0 0.24 0.2 0.08 0.5 0C0.8 0.08 1 0.24 1 0.42V1Z";

/** The illuminated V: a red versal over vine scrolls, in a gold frame. */
function Initial() {
  const vine = "M12 188C40 170 26 140 48 126C70 114 80 140 62 146M12 110C34 104 30 76 52 70C74 66 74 92 58 92M20 40C44 44 48 20 72 26";
  return (
    <svg className={css.initial} viewBox="0 0 200 200">
      <rect x="3" y="3" width="194" height="194" fill="#1d1512" stroke="#b8924a" strokeWidth="5" />
      <rect x="12" y="12" width="176" height="176" fill="none" stroke="#b8924a" strokeWidth="1.5" />
      <g fill="none" stroke="#8a6c35" strokeWidth="4" strokeLinecap="round">
        <path d={vine} />
        <path d={vine} transform="matrix(-1 0 0 1 200 0)" />
        <path d="M100 182C84 164 116 150 100 132M100 60C88 48 112 36 100 24" />
      </g>
      <g fill="#b8924a">
        {[
          [62, 146],
          [138, 146],
          [58, 92],
          [142, 92],
          [72, 26],
          [128, 26],
          [100, 24],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
        ))}
      </g>
      <path d="M22 34C50 24 78 34 86 62L108 136L134 66C140 48 132 38 120 38C138 22 176 24 180 34C164 40 158 54 152 70L112 176H98L50 66C44 52 36 42 22 34Z" fill="#d8433b" stroke="#0f0e0d" strokeWidth="3" />
      <path d="M58 48C68 52 74 62 78 74L100 142" fill="none" stroke="#f3a79f" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Neo-gothic decor: the word "Vigilia" (Latin, the same in every language) and Martin Schongauer's engraving
 * "The Griffin", c. 1480-90 (Cleveland Museum of Art 1926.466, CC0), under a pointed arch. The blackletter is
 * built from pen strokes in scripts/art/blackletter.mjs, not from a font.
 */
export function NeoGothicDecor() {
  return (
    <>
      <div className={css.word} aria-hidden="true">
        <Initial />
        <svg className={css.rest} viewBox={`0 0 ${LETTERING.width} ${LETTERING.height}`}>
          <path d={LETTERING.path} fill="#e8dfc8" />
        </svg>
      </div>
      <div className={css.arch} aria-hidden="true">
        <svg className={css.clip}>
          <clipPath id="sd-neo-gothic-arch" clipPathUnits="objectBoundingBox">
            <path d={ARCH} />
          </clipPath>
        </svg>
        <div className={css.stone}>
          <div className={css.gap}>
            <div className={css.gold}>
              <i className={css.engraving} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
