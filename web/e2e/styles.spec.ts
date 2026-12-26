import { expect, test } from "@playwright/test";
import { DEMOS, expectNoSidewaysScroll, SLUGS, watch } from "./helpers";

for (const slug of SLUGS) {
  test(`style page and try: ${slug}`, async ({ page }) => {
    const expectClean = watch(page);
    await page.goto(`/en/styles/${slug}/`);
    await expect(page.locator("h1")).toBeVisible();
    await expectNoSidewaysScroll(page);

    await page.getByRole("button", { name: "Try this style on the whole site" }).click();
    await expect(page.locator("body")).toHaveAttribute("data-trying", slug);
    await expect(page.locator(".try-bar")).toBeInViewport();
    await expectNoSidewaysScroll(page);

    await page.locator(".try-bar button").click();
    await expect(page.locator("body")).not.toHaveAttribute("data-trying");
    await expect(page.locator(".try-bar")).toBeHidden();
    expectClean();
  });
}

for (const slug of DEMOS) {
  test(`demo: ${slug}`, async ({ page }) => {
    const expectClean = watch(page);
    await page.goto(`/en/styles/${slug}/demo/`);
    await expect(page.locator("main")).toBeVisible();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2));
    await page.waitForTimeout(300); // let scroll and animation handlers run
    await expectNoSidewaysScroll(page);
    expectClean();
  });
}
