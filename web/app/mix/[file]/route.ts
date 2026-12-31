import { textResponse } from "@/lib/machine";
import { getStyles } from "@/lib/styles";
import { MOTIONS } from "@/mixer/motion";
import { scriptOf } from "@/mixer/script";
import { stylesheetOf } from "@/mixer/stylesheet";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => [...getStyles().map(({ slug }) => `${slug}.css`), ...Object.keys(MOTIONS).map((slug) => `${slug}.js`)].map((file) => ({ file }));

/** /mix/<slug>.css and, for the styles that move, /mix/<slug>.js: what the mixer puts in the HTML it copies. */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const [, slug, kind] = /^(.+)\.(css|js)$/.exec((await params).file)!;
  return kind === "js" ? textResponse(scriptOf(slug), "text/javascript") : textResponse(stylesheetOf(slug), "text/css");
}
