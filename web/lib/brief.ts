import type { Style } from "@schema/style.schema";
import { cssHintsOf } from "./derive";

const bullets = (items: string[] | undefined) => (items?.length ? items.map((item) => `- ${item}`).join("\n") : "");

function section(title: string, body: string | undefined): string {
  return body && body.trim() ? `## ${title}\n\n${body.trim()}\n` : "";
}

/**
 * Markdown brief for an AI agent. English is canonical; Spanish name and aliases are added when present.
 * Used by the copy buttons and by the static /styles/<slug>.md files.
 */
export function styleBrief(style: Style, siteUrl = ""): string {
  const aliases = [...style.aliases.en, ...style.aliases.es];
  const facts = [
    `- Kinds: ${style.kinds.join(", ")}`,
    aliases.length ? `- Also called: ${aliases.join(", ")}` : "",
    `- Era: ${style.origin.era}`,
    `- Status: ${style.status}${style.status === "draft" ? " (not yet reviewed; treat details as guidance)" : ""}`,
    siteUrl ? `- Reference: ${siteUrl}/en/styles/${style.slug}/` : "",
  ].filter(Boolean);
  const title = `# ${style.name.en}${style.name.es && style.name.es !== style.name.en ? ` (es: ${style.name.es})` : ""}`;
  const header = [title, "", `> ${style.summary.en}`, "", ...facts].join("\n");

  const tokens = Object.entries(style.tokens);
  const parts = [
    header + "\n",
    section("Prompt", style.prompt?.en),
    section("Traits", bullets(style.traits.en)),
    section("Use when", bullets(style.use_when?.en)),
    section("Avoid when", bullets(style.avoid_when?.en)),
    section(
      "Palette guidance",
      [style.palette?.guidance?.en, style.palette?.swatches.length ? `Swatches: ${style.palette.swatches.join(", ")}` : ""]
        .filter(Boolean)
        .join("\n\n"),
    ),
    section("Typography", style.typography?.guidance?.en),
    section("Motion", style.motion?.en),
    section("Tokens", tokens.length ? "```css\n" + tokens.map(([k, v]) => `${k}: ${v};`).join("\n") + "\n```" : ""),
    section("CSS hints", bullets(cssHintsOf(style))),
    section("Checklist", style.checklist?.en.map((item) => `- [ ] ${item}`).join("\n")),
    section(
      "Real examples",
      bullets(style.examples.map((ex) => `[${ex.title}](${ex.url})${ex.note ? `: ${ex.note}` : ""}`)),
    ),
  ];
  return parts.filter(Boolean).join("\n").trim() + "\n";
}

/** Public base URL for absolute links in machine-readable files. Empty means relative links. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
