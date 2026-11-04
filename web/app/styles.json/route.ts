import { getStyles } from "@/lib/styles";
import { SITE_URL } from "@/lib/brief";

export const dynamic = "force-static";

/** Every style, validated against the shared schema, for agents and tools. */
export function GET() {
  const styles = getStyles();
  const body = {
    name: "StyleDex",
    description: "A catalog of web design styles with specific names, traits, prompts, tokens and real examples.",
    license: { code: "MIT", content: "CC BY 4.0", note: "Entries with provenance.origin = ui-ux-pro-max keep the MIT notice of that dataset." },
    count: styles.length,
    styles: styles.map((style) => ({
      ...style,
      urls: {
        page: `${SITE_URL}/en/styles/${style.slug}/`,
        markdown: `${SITE_URL}/styles/${style.slug}.md`,
      },
    })),
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8" } });
}
