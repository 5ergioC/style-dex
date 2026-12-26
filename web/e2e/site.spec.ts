import { expect, test } from "@playwright/test";
import { expectNoSidewaysScroll, SLUGS, watch } from "./helpers";

for (const path of ["/en/", "/es/", "/en/compare/", "/en/pick/", "/en/about/"]) {
  test(`loads cleanly: ${path}`, async ({ page }) => {
    const expectClean = watch(page);
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
    await expectNoSidewaysScroll(page);
    expectClean();
  });
}

test.describe("root", () => {
  test.use({ locale: "es-CO" });
  test("sends a Spanish browser to /es/", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/es\/$/);
  });
});

test("an unknown address shows the 404 page", async ({ page }) => {
  const response = await page.goto("/en/styles/not-a-style/");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1").first()).toBeVisible();
});

test("search narrows the gallery and opens a style", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator(".card")).toHaveCount(SLUGS.length);
  // Text typed before the script is ready is lost, so the test types again until the gallery answers.
  await expect(async () => {
    await page.locator("#gallery-search").fill("pc-98");
    await expect(page.locator(".card")).toHaveCount(1, { timeout: 1000 });
  }).toPass();
  await page.locator(".card a").first().click();
  await expect(page).toHaveURL(/\/en\/styles\/pc-98\/$/);
});

test("a tried style survives navigation and a reload", async ({ page }) => {
  await page.goto("/en/styles/bauhaus/");
  await page.getByRole("button", { name: "Try this style on the whole site" }).click();
  await page.goto("/en/about/");
  await expect(page.locator("body")).toHaveAttribute("data-trying", "bauhaus");
  await page.reload();
  await expect(page.locator(".try-bar")).toBeInViewport();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.locator(".try-bar")).toBeInViewport();
});

test("language and theme selects work", async ({ page }) => {
  await page.goto("/en/about/");
  await page.getByLabel("Theme").selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByLabel("Language").selectOption("es");
  await expect(page).toHaveURL(/\/es\/about\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

test("compare shows the chosen styles", async ({ page }) => {
  await page.goto("/en/compare/");
  await expect(async () => {
    await page.locator("#compare-0").selectOption("bauhaus");
    await page.locator("#compare-1").selectOption("pc-98");
    await expect(page.locator(".compare-col")).toHaveCount(2, { timeout: 1000 });
  }).toPass();
  await expectNoSidewaysScroll(page);
});

test("the picker answers with a shortlist", async ({ page }) => {
  await page.goto("/en/pick/");
  await expect(async () => {
    await page.locator(".option input").nth(1).check({ timeout: 1000 });
    await expect(page).toHaveURL(/\?/, { timeout: 1000 });
  }).toPass();
  await expect(page.locator(".shortlist a").first()).toBeVisible();
});

test("copy brief puts the brief in the clipboard", async ({ page }) => {
  // Headless engines differ in clipboard permissions, so the test replaces the write and checks what the page sends.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => void (document.documentElement.dataset.copied = text) },
    });
  });
  await page.goto("/en/styles/bauhaus/");
  await page.getByRole("button", { name: "Copy brief for my agent" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-copied", /Bauhaus/);
});
