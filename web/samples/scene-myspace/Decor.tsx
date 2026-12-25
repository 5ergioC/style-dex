import type { SampleCopy } from "../Template";
import css from "./decor.module.css";

// Invented people. The pictures are eight drawings in one strip (scripts/art/scene.mjs).
const FRIENDS = ["Luna", "Kit", "Bee", "Dex", "Miso", "Rory", "Jinx", "Pol"];
const SPARKLES = [
  [6, 22],
  [31, 70],
  [47, 14],
  [66, 74],
  [83, 20],
  [95, 62],
];

/**
 * Scene MySpace decor: the banner with the profile name, the photo and mood, a table of interests and the
 * Top 8. The people, their names and their pictures are made up for StyleDex.
 */
export function SceneMyspaceDecor({ copy }: { copy: SampleCopy }) {
  return (
    <>
      <div className={css.banner} aria-hidden="true">
        <span className={css.name}>xX Nova Xx</span>
        {SPARKLES.map(([left, top], i) => (
          <i key={left} className={css.sparkle} style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * -0.7}s` }} />
        ))}
      </div>
      <div className={css.profile}>
        <span className={css.photo} aria-hidden="true" />
        <p>{copy.sceneMood}</p>
      </div>
      <div className={css.lists}>
        <table className={css.interests}>
          <caption>{copy.sceneInterests}</caption>
          <tbody>
            {copy.sceneInterestRows.split("|").map((row) => {
              const [name, value] = row.split(": ");
              return (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{value}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className={css.friends}>
          <p>{copy.sceneFriends}</p>
          <ol>
            {FRIENDS.map((friend, i) => (
              <li key={friend}>
                <span aria-hidden="true" style={{ backgroundPositionX: `${(i / (FRIENDS.length - 1)) * 100}%` }} />
                {friend}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
