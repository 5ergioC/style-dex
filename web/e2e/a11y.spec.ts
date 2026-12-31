import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { hasOpening } from "../mixer/openings";
import { OUTFITS, SLUGS, WIREFRAMES } from "./helpers";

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

test.describe("with motion", () => {
  test.use({ contextOptions: { reducedMotion: "no-preference" } });
  test("axe: mixer, a picture that opens", async ({ page }) => {
    await page.goto("/en/mix/?page=store&style=view-transitions");
    await expect(page.locator("[data-opens]").first()).toBeAttached();
    expect(await violations(page)).toEqual([]);
    await page.locator('[data-block="panel"] [data-opens]').first().click();
    await page.waitForTimeout(600);
    expect(await violations(page)).toEqual([]);
  });
});

for (const slug of SLUGS) {
  test(`axe: ${slug}`, async ({ page }) => {
    await page.goto(`/en/styles/${slug}/`);
    expect(await violations(page, EXCEPTIONS[slug])).toEqual([]);
  });
}

for (const style of OUTFITS) {
  for (const wireframe of WIREFRAMES) {
    test(`axe: mixer, ${wireframe} in ${style}, wide and phone`, async ({ page }) => {
      await page.goto(`/en/mix/?page=${wireframe}&style=${style}`);
      await expect(page.locator(`[data-dress="${style}"][data-page="${wireframe}"]`)).toBeVisible();
      expect(await violations(page)).toEqual([]);
      await page.locator("#mix-width").selectOption("phone");
      expect(await violations(page)).toEqual([]);
      await page.getByRole("button", { name: "Full screen" }).click();
      expect(await violations(page)).toEqual([]);
    });
  }

  test(`mixer: ${style} keeps its title with forced colors and stays still with reduced motion`, async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
    for (const wireframe of WIREFRAMES) {
      await page.goto(`/en/mix/?page=${wireframe}&style=${style}`);
      const mixed = page.locator(`[data-dress="${style}"][data-page="${wireframe}"]`);
      await expect(mixed).toBeVisible();
      const found = await mixed.evaluate((root) => ({
        title: getComputedStyle(root.querySelector("h3")!).color,
        moving: [...root.querySelectorAll("*")].filter((el) => {
          const { transitionDuration, animationName } = getComputedStyle(el);
          return animationName !== "none" || transitionDuration.split(", ").some((time) => time !== "0s");
        }).length,
      }));
      expect(found.title, "a see-through title").not.toMatch(/^rgba\(.*, 0\)$/);
      expect(found.moving).toBe(0);
    }
  });
}

/**
 * Texts of the mixed page that are hard to read against what is painted behind them, gradients included, which axe leaves
 * undecided. Photographs the page without its text and compares. Text painted with a background has no color to measure.
 */
async function fadedTexts(page: Page) {
  const root = page.locator("[data-page]");
  const texts = await root.evaluate((el) => {
    const outer = el.getBoundingClientRect();
    return [...el.querySelectorAll("h3, h4, p, button, strong, span > span, li:not(:has(*)), li > span, blockquote, figcaption, caption, th, td")].map((node) => {
      const range = document.createRange();
      range.selectNodeContents(node);
      const box = range.getBoundingClientRect();
      const { color, fontSize, fontWeight } = getComputedStyle(node);
      const large = parseFloat(fontSize) >= 24 || (parseFloat(fontSize) >= 18.66 && Number(fontWeight) >= 700);
      return { words: node.textContent, color, needed: large ? 3 : 4.5, x: box.x - outer.x, y: box.y - outer.y, w: box.width, h: box.height };
    });
  });
  const hide = await page.addStyleTag({
    content: `[data-page] *, [data-page] *::first-letter { color: transparent !important; -webkit-text-stroke: 0 !important; text-shadow: none !important; text-decoration: none !important }
      [data-page] h3 { background: none !important; filter: none !important }`,
  });
  const photo = (await root.screenshot({ scale: "css" })).toString("base64");
  await hide.evaluate((el) => (el as Element).remove());
  return page.evaluate(
    async ({ photo, texts }) => {
      const image = new Image();
      image.src = `data:image/png;base64,${photo}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      [canvas.width, canvas.height] = [image.width, image.height];
      const context = canvas.getContext("2d")!;
      context.drawImage(image, 0, 0);
      const luminance = (rgb: number[]) => {
        const [r, g, b] = rgb.map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      return texts.flatMap(({ words, color, needed, x, y, w, h }) => {
        const [r, g, b, alpha = 1] = color.match(/[\d.]+/g)!.map(Number);
        if (alpha === 0) return [];
        const ink = luminance([r, g, b]);
        const { data } = context.getImageData(Math.max(0, x), Math.max(0, y), Math.max(1, w), Math.max(1, h));
        const ratios: number[] = [];
        for (let i = 0; i < data.length; i += 4 * 29) {
          const behind = luminance([data[i], data[i + 1], data[i + 2]]);
          ratios.push((Math.max(ink, behind) + 0.05) / (Math.min(ink, behind) + 0.05));
        }
        // Not the single worst pixel: a thin line that crosses the text does not make it unreadable.
        const ratio = ratios.sort((p, q) => p - q)[Math.floor(ratios.length * 0.03)];
        return ratio < needed ? [`${words}: ${ratio.toFixed(2)}, needs ${needed}`] : [];
      });
    },
    { photo, texts },
  );
}

for (const style of SLUGS) {
  test(`mixer: text is readable in ${style}`, async ({ page }) => {
    for (const wireframe of WIREFRAMES) {
      await page.goto(`/en/mix/?page=${wireframe}&style=${style}`);
      await expect(page.locator(`[data-dress="${style}"][data-page="${wireframe}"]`)).toBeVisible();
      expect(await fadedTexts(page), wireframe).toEqual([]);
    }
  });
}

for (const style of OUTFITS.filter(hasOpening)) {
  test(`mixer: the first screen of ${style} is readable and passes axe`, async ({ page }) => {
    for (const wireframe of WIREFRAMES.filter((slug) => slug !== "dashboard")) {
      await page.goto(`/en/mix/?page=${wireframe}&style=${style}&first=style`);
      await expect(page.locator(`[data-dress="${style}"][data-page="${wireframe}"]`)).toBeVisible();
      await expect(page.locator("#mix-first")).toHaveValue("style");
      expect(await fadedTexts(page), wireframe).toEqual([]);
      expect(await violations(page), wireframe).toEqual([]);
    }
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

test("axe: the copied HTML of every wireframe, with its landmarks", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => void ((window as unknown as { copied: string }).copied = text) } });
  });
  for (const wireframe of WIREFRAMES) {
    await page.goto(`/en/mix/?page=${wireframe}&style=risograph&first=style`);
    await expect(page.locator(`[data-dress="risograph"][data-page="${wireframe}"]`)).toBeVisible();
    await page.getByRole("button", { name: "Copy HTML" }).click();
    await expect(page.getByText("Copied").first()).toBeVisible();
    await page.setContent(await page.evaluate(() => (window as unknown as { copied: string }).copied));
    const { violations: found } = await new AxeBuilder({ page }).analyze();
    expect(found.map(({ id }) => id), wireframe).toEqual([]);
  }
});
