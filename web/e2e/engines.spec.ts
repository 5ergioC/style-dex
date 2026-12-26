import { expect, test } from "@playwright/test";

// Safari accepts url() in backdrop-filter but paints nothing, which left white text on pale flowers.
test("liquid glass uses a filter that this engine can paint", async ({ page, browserName }) => {
  await page.goto("/en/styles/liquid-glass/");
  const filter = await page
    .locator('[data-part="button"]')
    .first()
    .evaluate((button) => getComputedStyle(button).backdropFilter);
  expect(filter).toMatch(browserName === "webkit" ? /^blur\(8px\)/ : /url\(/);
});
