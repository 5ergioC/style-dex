import { expect, test, type Page } from "@playwright/test";
import { expectNoSidewaysScroll, OUTFITS, watch, WIREFRAMES } from "./helpers";

/** Blocks that overlap another, leave the page, or cut their own content, and title words split between two lines. Empty when the page holds together. */
const broken = (page: Page) =>
  page.locator("[data-page]").evaluate((root) => {
    const name = (el: Element) => `${el.getAttribute("data-block")} ${[...root.children].indexOf(el)}`;
    const outer = root.getBoundingClientRect();
    const blocks = [...root.children].map((el) => ({ el, box: el.getBoundingClientRect() }));
    // Neighbours may share a ruled line of up to 2px; the rest allows for rounding.
    const slack = 2.5;
    const letters = root.querySelector("h3")!.firstChild as Text;
    const splitWords = [...letters.data.matchAll(/\S+/g)].flatMap(({ 0: word, index }) => {
      const range = document.createRange();
      range.setStart(letters, index);
      range.setEnd(letters, index + word.length);
      return range.getBoundingClientRect().height > parseFloat(getComputedStyle(root.querySelector("h3")!).fontSize) * 1.8 ? [`"${word}" is split`] : [];
    });
    return splitWords.concat(blocks.flatMap(({ el, box }, i) => [
      ...(box.left < outer.left - slack || box.right > outer.right + slack || box.bottom > outer.bottom + slack ? [`${name(el)} leaves the page`] : []),
      ...(el.scrollWidth > el.clientWidth + slack ? [`${name(el)} is wider than its place`] : []),
      ...blocks
        .slice(0, i)
        .filter(({ box: other }) => box.left < other.right - slack && other.left < box.right - slack && box.top < other.bottom - slack && other.top < box.bottom - slack)
        .map(({ el: other }) => `${name(el)} overlaps ${name(other)}`),
    ]));
  });

for (const style of OUTFITS) {
  for (const wireframe of WIREFRAMES) {
    test(`mixer: ${wireframe} in ${style}`, async ({ page }) => {
      const expectClean = watch(page);
      await page.goto(`/en/mix/?page=${wireframe}&style=${style}`);
      await expect(page.locator(`[data-dress="${style}"][data-page="${wireframe}"]`)).toBeVisible();
      await expect(page.locator("#mix-style optgroup").first().locator(`option[value="${style}"]`)).toHaveCount(1);
      for (const width of ["wide", "phone"]) {
        await page.locator("#mix-width").selectOption(width);
        await expectNoSidewaysScroll(page);
        expect(await broken(page), width).toEqual([]);
      }
      expectClean();
    });
  }
}

test("mixer: choosing changes the preview, the address and the brief", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => void (document.documentElement.dataset.copied = text) },
    });
  });
  await page.goto("/en/mix/");
  await page.locator('input[name="page"][value="store"]').check();
  await page.locator("#mix-style").selectOption("y2k");
  await expect(page.locator('[data-dress="y2k"][data-page="store"]')).toBeVisible();
  await expect(page).toHaveURL(/\?page=store&style=y2k$/);
  await page.getByRole("button", { name: "Copy brief for my agent" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-copied", /Page to build: Shop[\s\S]*panel \(image, title, price, action\)[\s\S]*Y2K/);
});

test("mixer: stays out of search while it is unfinished", async ({ page }) => {
  await page.goto("/en/mix/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("mixer: recommends pages for a style, and warns about the others", async ({ page }) => {
  await page.goto("/en/mix/?style=terminal-ui");
  await expect(page.locator('[data-dress="terminal-ui"][data-page="dashboard"]')).toBeVisible();
  await expect(page.getByText("One of the best pages for Terminal UI.")).toBeVisible();
  await expect(page.locator('label:has([name="page"])', { hasText: "Recommended" })).toHaveCount(3);
  await page.locator('input[name="page"][value="article"]').check();
  await expect(page.getByText("This page may not look as good in Terminal UI.")).toBeVisible();
  await page.getByRole("button", { name: "Portfolio" }).click();
  await expect(page.locator('[data-dress="terminal-ui"][data-page="portfolio"]')).toBeVisible();
});
