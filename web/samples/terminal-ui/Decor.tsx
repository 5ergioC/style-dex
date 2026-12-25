import css from "./decor.module.css";

const LINES = Array.from({ length: 80 }, (_, i) => i + 1).join("\n");
const FILES = [
  ["-rw-r--r--", "1.2K", "hero.txt"],
  ["-rw-r--r--", " 640", "card.txt"],
  ["-rw-r--r--", " 512", "type.txt"],
  ["-rwxr-xr-x", "2.0K", "form.sh"],
];
const METERS: [string, number][] = [
  ["cpu", 34],
  ["mem", 58],
  ["net", 12],
];
const METER_CELLS = 20;

/**
 * Terminal UI decor: line numbers down the left edge, a window list at the top, a side pane with a file
 * listing and character meters, and a status line at the bottom. All of it is text on the template's own
 * 24px rows, and all of it is decorative (commands and file names, the same in every language).
 */
export function TerminalDecor() {
  return (
    <>
      <pre className={css.gutter} aria-hidden="true">
        {LINES}
      </pre>
      <div className={css.tabs} aria-hidden="true">
        <b>1:hero*</b> 2:card 3:type 4:form
      </div>
      <pre className={css.pane} aria-hidden="true">
        <i>~ $</i> ls -l{"\n"}
        {FILES.map(([mode, size, name]) => (
          <span key={name}>
            <s>
              {mode} {size}
            </s>{" "}
            {name}
            {"\n"}
          </span>
        ))}
        {"\n"}
        <i>~ $</i> stat{"\n"}
        {METERS.map(([name, value]) => {
          const filled = Math.round((value / 100) * METER_CELLS);
          return (
            <span key={name}>
              {name} [{"|".repeat(filled)}
              <s>{".".repeat(METER_CELLS - filled)}</s>] {value}%{"\n"}
            </span>
          );
        })}
      </pre>
      <div className={css.status} aria-hidden="true">
        <b>NORMAL</b>
        <span>hero.txt</span>
        <span>utf-8</span>
        <span>1:1</span>
      </div>
    </>
  );
}
