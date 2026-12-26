import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { SLUGS } from "./helpers";

/** What a screen reader depends on: names, roles, labels, headings, landmarks, language and contrast (WCAG 2.2 A and AA). */
async function violations(page: Page, except: string[] = []) {
  const { violations: found } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).disableRules(except).analyze();
  return found.map((rule) => `${rule.id}: ${rule.nodes.map((node) => node.target.join(" ")).slice(0, 3).join(", ")} (${rule.nodes.length})`);
}

test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const path of ["/en/", "/es/", "/en/compare/?s=bauhaus,pc-98", "/en/pick/", "/en/about/"]) {
  test(`axe: ${path}`, async ({ page }) => {
    await page.goto(path);
    expect(await violations(page)).toEqual([]);
  });
}

/** Accepted on purpose: the net art sample is built from the tiny native form controls of a 1990s page. */
const EXCEPTIONS: Record<string, string[]> = { "net-art": ["target-size"] };

for (const slug of SLUGS) {
  test(`axe: ${slug}`, async ({ page }) => {
    await page.goto(`/en/styles/${slug}/`);
    expect(await violations(page, EXCEPTIONS[slug])).toEqual([]);
  });
}

test("keyboard: tab reaches the skip link first, and Enter moves to the content", async ({ page }) => {
  await page.goto("/en/about/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveAttribute("href", "#main");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("trying a style is announced and can be removed with the keyboard", async ({ page }) => {
  await page.goto("/en/styles/bauhaus/");
  await page.getByRole("button", { name: "Try this style on the whole site" }).press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "Trying Bauhaus on the whole site." })).toHaveCount(1);
  await page.locator(".try-bar button").press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "Style removed." })).toHaveCount(1);
  await expect(page.locator("#main")).toBeFocused();
});
