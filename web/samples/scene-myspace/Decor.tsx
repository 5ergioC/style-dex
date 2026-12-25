import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { profile, SONGS } from "./words";

const cx = (...names: string[]) => names.map((name) => css[name]).join(" ");

/** One picture of the friends strip (scripts/art/scene-myspace-page.py). */
function Face({ index }: { index: number }) {
  return <span className={css.face} aria-hidden="true" style={{ backgroundPositionX: `${(index / 7) * 100}%` }} />;
}

function Table({ title, rows, className }: { title: string; rows: [string, string][]; className: string }) {
  return (
    <table className={cx("module", "table", className)}>
      <caption>{title}</caption>
      <tbody>
        {rows.map(([name, value]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/**
 * Scene MySpace decor: the 2007 profile of Moxie Meltdown, an invented keytar player. The template's parts become
 * her blurbs, her latest blog entry, a bulletin and the band's mailing list; everything else on the page is here.
 */
export function SceneMyspaceDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const t = wordsFor(profile, locale);
  const lang = locale === "es" ? "es" : "en";
  return (
    <>
      <div className={css.top} aria-hidden="true">
        <p className={css.nav}>
          {t.nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </p>
        <div className={css.banner}>
          <i className={css.glint} />
        </div>
        <div className={css.belt} />
      </div>

      <div className={css.side}>
        <div className={cx("module", "me")}>
          <p className={css.name}>
            <span>Moxie Meltdown</span>
          </p>
          <span className={css.photo} aria-hidden="true" />
          <div className={css.facts}>
            <p className={css.headline}>{t.headline}</p>
            <p>
              {t.facts.map((fact) => (
                <span key={fact}>{fact}</span>
              ))}
            </p>
            <p className={css.online}>{t.online}</p>
            <p>{t.lastLogin}</p>
          </div>
          <p className={css.mood}>
            <b>{t.mood[0]}:</b> {t.mood[1]}
          </p>
          <p className={css.view}>
            <b>{t.view[0]}:</b> {t.view[1]}
          </p>
        </div>

        <div className={cx("module", "contact")}>
          <p className={css.bar}>{t.contact}</p>
          <ul>
            {t.contactLinks.map((label, i) => (
              <li key={label}>
                <i aria-hidden="true" style={{ backgroundPositionX: `${i * -32}px` }} />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <Table title={t.interests} rows={t.interestRows} className="interests" />
        <Table title={t.details} rows={t.detailRows} className="details" />

        <div className={css.collection} aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <i key={i} className={css.blinkie} data-lang={lang} style={{ backgroundPositionY: `${i * -20}px`, animationDelay: `${i * -0.35}s` }} />
          ))}
        </div>

        <div className={cx("module", "pet")}>
          <p className={css.bar}>{t.pet}</p>
          <i aria-hidden="true" />
          <ul>
            {t.petRows.map(([name, value]) => (
              <li key={name}>
                <b>{name}:</b> {value}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={cx("module", "player")}>
        <div className={css.screen}>
          <Face index={1} />
          <p>
            <small>{t.playing}</small>
            <b lang="en">{SONGS[0][0]}</b>
            <span lang="en">goodnight, vending machine</span>
          </p>
          <span className={css.meter} aria-hidden="true">
            {[5, 9, 7, 10, 6, 8, 4, 7, 3].map((level, i) => (
              <i key={i} style={{ height: `${level * 10}%`, animationDelay: `${i * -0.37}s` }} />
            ))}
          </span>
        </div>
        <div className={css.controls} aria-hidden="true">
          <i data-key="back" />
          <i data-key="play" />
          <i data-key="next" />
          <span />
          <em>0:58 / 2:41</em>
        </div>
        <ol>
          {SONGS.map(([title, length, plays]) => (
            <li key={title}>
              <b lang="en">{title}</b>
              <span>
                {length}
                <small>
                  {" · "}
                  {lang === "es" ? plays.replace(",", ".") : plays} {t.plays}
                </small>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <p className={cx("bar", "blogBar")}>{t.blog}</p>
      <p className={cx("bar", "blurbBar")}>
        {t.blurbs}
        <span>{t.about}</span>
      </p>
      <div className={cx("module", "meet")}>
        <p className={css.bar}>{t.meet}</p>
        <p>{t.meetBody}</p>
      </div>

      <div className={cx("module", "friends")}>
        <p className={css.bar}>
          {t.friends}
          <span>{t.friendCount}</span>
        </p>
        <ol>
          {t.friendNames.map((friend, i) => (
            <li key={friend}>
              <b>{friend}</b>
              <Face index={i} />
              <span>{t.friendNotes[i]}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className={cx("module", "comments")}>
        <p className={css.bar}>
          {t.comments}
          <span>{t.commentCount}</span>
        </p>
        <ul>
          {t.commentList.map(({ from, date, text }, i) => (
            <li key={date}>
              <div className={css.author}>
                <b>{t.friendNames[from]}</b>
                <Face index={from} />
              </div>
              <div className={css.said}>
                <small>{date}</small>
                {i === 0 ? <i className={css.thanks} data-lang={lang} aria-hidden="true" /> : null}
                <p>{text}</p>
              </div>
              {i === 1 ? <i className={css.flyer} data-lang={lang} aria-hidden="true" /> : null}
            </li>
          ))}
        </ul>
      </div>

      <p className={cx("bar", "pollBar")}>{t.poll}</p>
      <p className={cx("bar", "listBar")}>{t.list}</p>
      <p className={css.footer}>{t.footer}</p>
    </>
  );
}
