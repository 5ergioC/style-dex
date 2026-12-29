import { expect, test, type Page } from "@playwright/test";
import { expectNoSidewaysScroll, PAGES, SLUGS, watch } from "./helpers";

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

test("the sitemap lists every page and robots.txt allows crawling", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  // The origin depends on NEXT_PUBLIC_SITE_URL at build time, so only the paths are compared.
  const listed = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url, "http://localhost").pathname);
  expect(listed.sort()).toEqual([...PAGES].sort());
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toMatch(/User-Agent: \*\s+Allow: \//i);
});

test("every page points to itself in each language", async ({ request }) => {
  for (const page of PAGES) {
    const html = await (await request.get(page)).text();
    const links = [...html.matchAll(/hrefLang="(\w+)" href="([^"]+)"/g)].map(([, lang, url]) => [lang, new URL(url, "http://localhost").pathname]);
    const rest = page.replace(/^\/\w+\//, "");
    expect(links, page).toEqual(["en", "es"].map((lang) => [lang, `/${lang}/${rest}`]));
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
    expect(new URL(canonical, "http://localhost").pathname, page).toBe(page);
  }
});

test("search narrows the gallery and opens a style", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator(".card")).toHaveCount(SLUGS.length);
  await page.locator("#gallery-search").fill("pc-98");
  await expect(page.locator(".card")).toHaveCount(1);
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
  await page.locator("#compare-0").selectOption("bauhaus");
  await page.locator("#compare-1").selectOption("pc-98");
  await expect(page.locator(".compare-col")).toHaveCount(2);
  await expectNoSidewaysScroll(page);
});

test("the picker answers with a shortlist", async ({ page }) => {
  await page.goto("/en/pick/");
  await page.locator(".option input").nth(1).check();
  await expect(page).toHaveURL(/\?/);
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

test.describe("what the visitor enters before the script loads is kept", () => {
  /** Opens the page with its scripts held back, lets `act` use it, then releases them. */
  async function beforeReady(page: Page, path: string, act: () => Promise<unknown>) {
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route("**/*.js", async (route) => {
      await held;
      await route.continue();
    });
    await page.goto(path, { waitUntil: "commit" });
    await act();
    release();
  }

  test("search", async ({ page }) => {
    await beforeReady(page, "/en/", () => page.locator("#gallery-search").fill("pc-98"));
    await expect(page.locator(".card")).toHaveCount(1);
    await expect(page.locator("#gallery-search")).toHaveValue("pc-98");
  });

  test("compare", async ({ page }) => {
    await beforeReady(page, "/en/compare/?s=y2k,pc-98", () => page.locator("#compare-0").selectOption("bauhaus"));
    await expect(page).toHaveURL(/s=bauhaus(,|%2C)pc-98/);
    await expect(page.locator(".compare-col")).toHaveCount(2);
  });

  test("picker", async ({ page }) => {
    const option = page.locator(".option input").nth(1);
    await beforeReady(page, "/en/pick/", () => option.check());
    await expect(page).toHaveURL(/\?/);
    await expect(option).toBeChecked();
  });
});

test("quick typing is not lost and does not animate the page", async ({ page }) => {
  await page.addInitScript(() => {
    if (!document.startViewTransition) return;
    const original = document.startViewTransition.bind(document);
    document.startViewTransition = (update) => {
      document.documentElement.dataset.transitioned = "";
      return original(update);
    };
  });
  await page.goto("/en/");
  await page.locator("#gallery-search").pressSequentially("pc-98");
  await expect(page.locator(".card")).toHaveCount(1);
  await expect(page).toHaveURL(/\?q=pc-98$/);
  await expect(page.locator("html")).not.toHaveAttribute("data-transitioned");
});

test("going back from a style returns to the filtered gallery", async ({ page }) => {
  await page.goto("/en/");
  await page.locator("#gallery-search").fill("pc-98");
  await expect(page).toHaveURL(/\?q=pc-98$/);
  await page.locator(".card a").first().click();
  await expect(page).toHaveURL(/\/styles\/pc-98\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/\?q=pc-98$/);
  await expect(page.locator(".card")).toHaveCount(1);
});

test("a style with a layout shows its wireframe on its page, in the comparison and in its brief", async ({ page, request }) => {
  await page.goto("/en/styles/bauhaus/");
  await expect(page.locator(".composition .wireframe")).toBeVisible();
  await expect(page.locator(".composition ol li")).toHaveCount(await page.locator(".composition .wf-badge").count());
  await expectNoSidewaysScroll(page);
  await page.goto("/en/compare/?s=bauhaus,neubrutalism,pc-98");
  await expect(page.locator(".compare-col .wireframe")).toHaveCount(2);
  await expectNoSidewaysScroll(page);
  expect(await (await request.get("/styles/bauhaus.md")).text()).toContain("## Layout and hierarchy");
  expect(await (await request.get("/styles/pc-98.md")).text()).not.toContain("## Layout and hierarchy");
});

test("the mixer prototype shows every page in every dressed style and stays out of search", async ({ page }) => {
  const expectClean = watch(page);
  await page.goto("/en/mix/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  for (const style of ["bauhaus", "neubrutalism", "y2k"]) {
    await page.locator("#mix-style").selectOption(style);
    for (const slug of ["landing", "store", "portfolio"]) {
      await page.locator(`input[name="page"][value="${slug}"]`).check();
      await expect(page.locator(`[data-dress="${style}"][data-page="${slug}"]`)).toBeVisible();
      await expectNoSidewaysScroll(page);
    }
  }
  expectClean();
});
