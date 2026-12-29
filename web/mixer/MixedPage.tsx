import type { CSSProperties } from "react";
import frame from "@/samples/template.module.css";
import { siteClassFor } from "@/samples/registry";
import type { copyFor } from "./copy";
import type { PageBlock, PageWireframe, Part } from "./pages";
import css from "./mixer.module.css";

type Copy = ReturnType<typeof copyFor>;

/** Placeholder picture. Each style draws its own with the two empty shapes; `n` varies it from one picture to the next. */
const Picture = ({ n }: { n: number }) => (
  <div data-mix="image" data-n={n % 3} aria-hidden="true">
    <i />
    <i />
  </div>
);

function PanelPart({ part, block, copy, n }: { part: Part; block: PageBlock; copy: Copy; n: number }) {
  const words = copy.blocks[block.copy!];
  switch (part) {
    case "image":
      return <Picture n={n} />;
    case "title":
      return <h4 data-mix="panel-title">{words.title}</h4>;
    case "text":
      return <p>{words.text}</p>;
    case "price":
      return <p data-mix="price">{words.price}</p>;
    case "action":
      return (
        <button type="button" data-mix="button">
          {words.action}
        </button>
      );
    case "field":
      return (
        <div data-mix="field">
          <input type="email" aria-label={words.title} placeholder="@" autoComplete="off" />
          <button type="button" data-mix="button">
            {words.action}
          </button>
        </div>
      );
  }
}

function Block({ block, copy, n }: { block: PageBlock; copy: Copy; n: number }) {
  const words = block.copy ? copy.blocks[block.copy] : undefined;
  switch (block.role) {
    case "nav":
      return (
        <>
          <strong>{copy.brand}</strong>
          <span>
            {copy.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
        </>
      );
    case "title":
      return <h3>{words!.title}</h3>;
    case "text":
      return <p>{words!.text}</p>;
    case "image":
      return <Picture n={n} />;
    case "actions":
    case "tags":
      return words!.items!.map((item, i) => (
        <button key={item} type="button" data-mix={block.role === "tags" ? "tag" : "button"} data-quiet={i > 0 || undefined}>
          {item}
        </button>
      ));
    case "panel":
      return block.holds!.map((part) => <PanelPart key={part} part={part} block={block} copy={copy} n={n} />);
  }
}

/**
 * A page wireframe as real HTML in a style. The style's tokens come from its sample's .site class, which every style
 * has; what tokens cannot say (drawings, pressed buttons, chrome) comes from the style's rules in mixer.module.css.
 */
export function MixedPage({ page, style, copy, label }: { page: PageWireframe; style: string; copy: Copy; label: string }) {
  return (
    <div className={frame.frame} role="group" aria-label={label}>
      <div className={[css.page, siteClassFor(style)].filter(Boolean).join(" ")} data-dress={style} data-page={page.slug}>
        {page.blocks.map((block, i) => (
          <div
            key={i}
            data-block={block.role}
            data-n={i % 3}
            style={{ "--col": `${block.x + 1} / span ${block.w}`, "--row": `${block.y + 1} / span ${block.h}` } as CSSProperties}
          >
            <Block block={block} copy={copy} n={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
