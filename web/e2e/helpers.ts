import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { expect, type Page } from "@playwright/test";

/** Every style in the catalog, and the ones that also have a full-screen demo in the build. */
export const SLUGS = readdirSync(join(process.cwd(), "..", "data", "styles")).map((file) => file.replace(/\.json$/, ""));
export const DEMOS = SLUGS.filter((slug) => existsSync(join(process.cwd(), "out", "en", "styles", slug, "demo", "index.html")));

/** Page wireframes, and the styles that are complete in the mixer (web/mixer/outfits/README.md). */
export const WIREFRAMES = readdirSync(join(process.cwd(), "..", "data", "wireframes")).map((file) => file.replace(/\.json$/, ""));
export const OUTFITS = readdirSync(join(process.cwd(), "mixer", "outfits")).flatMap((file) => file.match(/^(.+)\.module\.css$/)?.[1] ?? []);

/** The address of every page in the build, except the language chooser at /, the 404 pages and the unlisted prototype at /mix/. */
export const PAGES = readdirSync(join(process.cwd(), "out"), { recursive: true, encoding: "utf8" })
  .map((file) => `/${file.replaceAll("\\", "/")}`)
  .filter((file) => file.endsWith("/index.html") && file !== "/index.html" && !/^\/(404|_not-found)\//.test(file) && !/^\/\w+\/mix\//.test(file))
  .map((file) => file.replace(/index\.html$/, ""));

/** Collects uncaught errors and failed requests; call the returned function to assert there were none. */
export function watch(page: Page): () => void {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  return () => expect(problems).toEqual([]);
}

export async function expectNoSidewaysScroll(page: Page) {
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(extra, "pixels of sideways scroll").toBeLessThanOrEqual(0);
}
