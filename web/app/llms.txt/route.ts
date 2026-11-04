import { getStyles } from "@/lib/styles";
import { SITE_URL } from "@/lib/brief";

export const dynamic = "force-static";

/** llms.txt (https://llmstxt.org): what the site is and where the agent-readable files live. */
export function GET() {
  const styles = getStyles();
  const lines = [
    "# StyleDex",
    "",
    "> A catalog of web design styles with specific names. Each style has traits, palette guidance, motion, tokens, CSS hints, a checklist, a prompt and real examples. Use the exact style name to tell a person or another agent what look you mean.",
    "",
    "Entries marked draft are not reviewed yet. English is canonical; Spanish names and aliases are included when present.",
    "",
    "## Data",
    "",
    `- [styles.json](${SITE_URL}/styles.json): every style as JSON, validated against the StyleDex schema`,
    "",
    "## Styles",
    "",
    ...styles.map((s) => `- [${s.name.en}](${SITE_URL}/styles/${s.slug}.md): ${s.summary.en.replace(new RegExp(`^${s.name.en}\\s*:\\s*`), "")}${s.status === "draft" ? " (draft)" : ""}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
