import { textResponse } from "@/lib/machine";
import { getStyles } from "@/lib/styles";
import { stylesheetOf } from "@/mixer/stylesheet";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => getStyles().map(({ slug }) => ({ file: `${slug}.css` }));

/** /mix/<slug>.css: the CSS that the mixer puts in the HTML it copies. */
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  return textResponse(stylesheetOf((await params).file.replace(/\.css$/, "")), "text/css");
}
