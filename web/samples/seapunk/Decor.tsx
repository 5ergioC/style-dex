import type { ReactNode } from "react";
import type { SampleCopy } from "../Template";
import { wordsFor } from "../words";
import css from "./decor.module.css";
import { page, type Tag } from "./words";

const FRIENDS = ["tidepoolparty", "gillian-gills", "wetfloorsign", "dj-shallow-end"];
/** 3D pieces cut out like old GIFs and stuck over the page. */
const CUTS = ["palm", "pyramid", "buoy", "nautilus", "coral", "flip", "bubbles"];
const FISH = "¸.·´¯`·.¸><(((º>  ";

const Cut = ({ name }: { name: string }) => <i className={`${css.cut} ${css[name]}`} aria-hidden="true" />;

function Post({ tag, name, from, notes, tagName, children }: { tag: Tag; name: string; from: string; notes: string; tagName: string; children: ReactNode }) {
  return (
    <article className={`${css.post} ${css[name]}`} data-tag={tag}>
      {children}
      <p className={css.meta}>
        <span>{from}</span>
        <b>{notes}</b>
        <i>#{tagName}</i>
      </p>
    </article>
  );
}

/** Seapunk decor: the pool, the jump through the hashtag, and every post and sidebar box the template does not hold. */
export function SeapunkDecor({ locale = "en" }: { copy: SampleCopy; locale?: string }) {
  const words = wordsFor(page, locale);
  const tagName = (id: Tag) => words.tags.find((tag) => tag.id === id)!.name;
  return (
    <>
      <div className={css.water} aria-hidden="true" />
      <div className={css.band} aria-hidden="true">
        <span>{FISH.repeat(16)}</span>
      </div>
      <div className={css.hero} aria-hidden="true" />

      <aside className={css.side}>
        <section className={css.profile}>
          <i className={css.avatar} aria-hidden="true" />
          <p className={css.blog}>{words.blog}</p>
          <p>{words.bio}</p>
          <dl className={css.stats}>
            {words.stats.map((stat) => (
              <div key={stat.name}>
                <dt>{stat.name}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <fieldset className={css.tags}>
          <legend>{words.tagsHeading}</legend>
          <label>
            <input type="radio" name="seapunk-tag" value="all" defaultChecked />
            <span>#{words.all}</span>
          </label>
          {words.tags.map((tag) => (
            <label key={tag.id}>
              <input type="radio" name="seapunk-tag" value={tag.id} />
              <span>#{tag.name}</span>
              <small>{tag.count}</small>
            </label>
          ))}
        </fieldset>
        <Post tag="shells" name="plate" tagName={tagName("shells")} from={words.plate.from} notes={words.plate.notes}>
          <i className={css.picture} aria-hidden="true" />
          <p>{words.plate.text}</p>
          <Cut name="wire" />
        </Post>
        <section className={css.friends}>
          <p>{words.friendsHeading}</p>
          <ul>
            {FRIENDS.map((friend) => (
              <li key={friend}>{friend}</li>
            ))}
          </ul>
        </section>
      </aside>

      <Post tag="dolphins" name="sea" tagName={tagName("dolphins")} from={words.sea.from} notes={words.sea.notes}>
        <i className={css.picture} aria-hidden="true" />
        <p>{words.sea.text}</p>
        <Cut name="conch" />
      </Post>

      <Post tag="dolphins" name="spin" tagName={tagName("dolphins")} from={words.spin.from} notes={words.spin.notes}>
        <i className={css.turntable} aria-hidden="true" />
        <p>{words.spin.text}</p>
      </Post>

      <div className={css.right}>
        <Post tag="mixtape" name="tape" tagName={tagName("mixtape")} from={words.tape.from} notes={words.tape.notes}>
          <div className={css.player}>
            <i className={css.cover} aria-hidden="true" />
            <p className={css.tapeTitle}>{words.tape.title}</p>
            <p>{words.tape.by}</p>
            <div className={css.transport} aria-hidden="true">
              <i className={css.play} />
              <span className={css.wave}>¸.·´¯`·.¸¸.·´¯`·.¸¸.·´¯`·.¸¸.·´¯`·.¸</span>
              <span>1:07</span>
            </div>
          </div>
          <ol className={css.tracks}>
            {words.tape.tracks.map((track) => (
              <li key={track.name}>
                <b>{track.name}</b> <span>{track.who}</span> <time>{track.time}</time>
              </li>
            ))}
          </ol>
          <p>
            {words.tape.side}, {words.tape.total}
          </p>
        </Post>
        <Post tag="lane4" name="ask" tagName={tagName("lane4")} from={words.ask.from} notes={words.ask.notes}>
          <p className={css.question}>
            <b>{words.ask.who}</b> {words.ask.question}
          </p>
          {words.ask.replies.map((reply, depth) => (
            <p key={reply.text} className={css.reply} style={{ marginLeft: `${(words.ask.replies.length - 1 - depth) * 0.75}rem` }}>
              <b>{reply.who}:</b> {reply.text}
            </p>
          ))}
        </Post>
        <Post tag="lane4" name="lanes" tagName={tagName("lane4")} from={words.lanes.from} notes={words.lanes.notes}>
          <i className={css.picture} aria-hidden="true" />
          <p>{words.lanes.text}</p>
          <Cut name="yinyang" />
        </Post>
      </div>

      {CUTS.map((name) => (
        <Cut key={name} name={name} />
      ))}
    </>
  );
}
