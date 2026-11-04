import { styleBrief, SITE_URL } from "@/lib/brief";
import { getStyle, getStyles } from "@/lib/styles";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => getStyles().map((s) => ({ file: `${s.slug}.md` }));

/** /styles/<slug>.md: the same brief the "Copy brief for my agent" button copies. */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const style = getStyle(file.replace(/\.md$/, ""));
  if (!style) return new Response("Not found", { status: 404 });
  return new Response(styleBrief(style, SITE_URL), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
