import { readdirSync, readFileSync } from "node:fs";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { expectNoSidewaysScroll, OUTFITS, SLUGS, watch, WIREFRAMES } from "./helpers";
import { hasOpening } from "../mixer/openings";
import { dataUri } from "../mixer/data-uri";

/** Blocks that overlap another, leave the page, or cut their own content, title words split between two lines, and pictures squeezed to nothing. Empty when the page holds together. */
const broken = (page: Page | Locator) =>
  page.locator("[data-page]").evaluate((root) => {
    const name = (el: Element) => `${el.getAttribute("data-block")} ${[...root.children].indexOf(el)}`;
    const outer = root.getBoundingClientRect();
    const blocks = [...root.children].map((el) => ({ el, box: el.getBoundingClientRect() })).filter(({ box }) => box.width > 0);
    // Neighbours may share a ruled line of up to 2px; the rest allows for rounding.
    const slack = 2.5;
    const letters = root.querySelector("h3")!.firstChild as Text;
    const splitWords = [...letters.data.matchAll(/\S+/g)].flatMap(({ 0: word, index }) => {
      const range = document.createRange();
      range.setStart(letters, index);
      range.setEnd(letters, index + word.length);
      return range.getBoundingClientRect().height > parseFloat(getComputedStyle(root.querySelector("h3")!).fontSize) * 1.8 ? [`"${word}" is split`] : [];
    });
    const thinPictures = [...root.querySelectorAll('[data-mix="image"]')].flatMap((el) => {
      const { width, height } = el.getBoundingClientRect();
      return width < outer.width * 0.15 || height < 80 ? [`picture of ${Math.round(width)}x${Math.round(height)}`] : [];
    });
    return splitWords.concat(thinPictures, blocks.flatMap(({ el, box }, i) => [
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
      await expect(page.locator(`fieldset > div input[name="style"][value="${style}"]`), "among the complete styles").toHaveCount(1);
      for (const width of ["wide", "phone"]) {
        await page.locator("#mix-width").selectOption(width);
        await expectNoSidewaysScroll(page);
        expect(await broken(page), width).toEqual([]);
      }
      await page.getByRole("button", { name: "Full screen" }).click();
      expect(await broken(page.getByRole("dialog")), "full screen").toEqual([]);
      expectClean();
    });
  }

  test(`mixer: first screen as ${style} does it`, async ({ page }) => {
    const expectClean = watch(page);
    for (const wireframe of WIREFRAMES) {
      await page.goto(`/en/mix/?page=${wireframe}&style=${style}&first=style`);
      await expect(page.locator(`[data-dress="${style}"][data-page="${wireframe}"]`)).toBeVisible();
      const first = page.locator("#mix-first");
      if (wireframe === "dashboard" || !hasOpening(style)) {
        await expect(first).toBeDisabled();
        continue;
      }
      await expect(first).toHaveValue("style");
      for (const width of ["wide", "phone"]) {
        await page.locator("#mix-width").selectOption(width);
        await expectNoSidewaysScroll(page);
        expect(await broken(page), `${wireframe} ${width}`).toEqual([]);
      }
    }
    expectClean();
  });
}

test("mixer: the first screen changes the page, the address and the brief, and can go back", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => void (document.documentElement.dataset.copied = text) },
    });
  });
  await page.goto("/en/mix/?page=landing&style=art-deco");
  const [title, image] = ["title", "image"].map((role) => page.locator(`[data-page] > [data-block="${role}"]`));
  // The row it is given, not where it is drawn: on a phone the page is one column whatever the style says.
  const row = (block: Locator) => block.evaluate((el) => parseInt((el as HTMLElement).style.getPropertyValue("--row")));
  const imageIsAbove = async () => (await row(image)) < (await row(title));
  expect(await imageIsAbove()).toBe(false);
  await page.locator("#mix-first").selectOption("style");
  expect(await imageIsAbove()).toBe(true);
  await expect(page).toHaveURL(/first=style$/);
  await page.getByRole("button", { name: "Copy brief for my agent" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-copied", /\*\*Page title\*\* \(centred\), columns 2-11, rows 7-8:[\s\S]*Layout and hierarchy[\s\S]*First screen/);
  // One grid only: the style's own would contradict the page's.
  await expect(page.locator("html")).not.toHaveAttribute("data-copied", /Wireframe of the first screen/);
  await page.locator("#mix-first").selectOption("page");
  expect(await imageIsAbove()).toBe(false);
  await expect(page).toHaveURL(/style=art-deco$/);
  await page.getByRole("searchbox", { name: "Search a style" }).fill("custom cursor");
  await page.getByRole("radio", { name: "Custom Cursor" }).check();
  await expect(page.getByText("so it does not order the first screen")).toBeVisible();
  await expect(page.locator("#mix-first")).toBeDisabled();
});

test("mixer: choosing changes the preview, the address and the brief", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text: string) => void (document.documentElement.dataset.copied = text) },
    });
  });
  await page.goto("/en/mix/");
  await page.locator('input[name="page"][value="store"]').check();
  await page.getByRole("radio", { name: "Y2K" }).check();
  await expect(page.locator('[data-dress="y2k"][data-page="store"]')).toBeVisible();
  await expect(page).toHaveURL(/\?page=store&style=y2k$/);
  await page.getByRole("button", { name: "Copy brief for my agent" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-copied", /Page to build: Shop[\s\S]*\*\*Panel\*\*, columns 1-4, rows 5-8: picture \+ title "[\s\S]*Y2K/);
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

test("mixer: full screen opens on top, closes with Escape and gives the focus back", async ({ page }) => {
  await page.goto("/en/mix/?page=store&style=y2k");
  const button = page.getByRole("button", { name: "Full screen" });
  for (const close of [() => page.keyboard.press("Escape"), () => page.getByRole("button", { name: "Close" }).click()]) {
    await button.click();
    const dialog = page.getByRole("dialog", { name: "Shop + Y2K" });
    await expect(dialog.locator('[data-page="store"]')).toBeVisible();
    expect((await dialog.boundingBox())!.width).toBe(await page.evaluate(() => window.innerWidth));
    await close();
    await expect(dialog).toHaveCount(0);
    await expect(button).toBeFocused();
  }
});

test("mixer: a style is found by name or alias, and an unknown one says so", async ({ page }) => {
  await page.goto("/en/mix/");
  const search = page.getByRole("searchbox", { name: "Search a style" });
  await expect(page.locator('input[name="style"]')).toHaveCount(SLUGS.length);
  await search.fill("STÍJL");
  await expect(page.getByRole("radio", { name: "De Stijl" })).toBeVisible();
  await expect(page.locator('input[name="style"]')).toHaveCount(1);
  await search.fill("nothing is called this");
  await expect(page.getByText("No style has that name.")).toBeVisible();
  await expect(page.locator('input[name="style"]')).toHaveCount(0);
  await search.fill("");
  await expect(page.locator('input[name="style"]')).toHaveCount(SLUGS.length);
});

test("mixer: a style's page leads to its best wireframe", async ({ page }) => {
  await page.goto("/en/styles/terminal-ui/");
  await page.getByRole("link", { name: "See it on a page" }).click();
  await expect(page.locator('[data-dress="terminal-ui"][data-page="dashboard"]')).toBeVisible();
});

const withoutSites = (text: string) => text.replaceAll(/https?:\/\/[^/"]+/g, "");

/** The site links each drawing and the copied file carries it inside: both become its name, so they can be compared. */
const DRAWINGS = readdirSync("mixer/drawings").map((file) => ({ file, inside: withoutSites(dataUri(readFileSync(`mixer/drawings/${file}`, "utf8"))) }));
const named = (looks: string[]) =>
  looks.map((look) => DRAWINGS.reduce((text, { file, inside }) => text.replaceAll(inside, file), look).replace(/[^"]*\/media\/([\w-]+?)\.[\w-]+\.svg/g, "$1.svg"));

/** The copied file must look like the preview: same size and place for every element, and the same paint. */
const looks = (root: Locator) =>
  root.evaluate((el) => {
    const { left, top } = el.getBoundingClientRect();
    const paint = ["color", "backgroundColor", "backgroundImage", "fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "textTransform", "textDecorationLine", "borderTopWidth", "borderTopColor", "borderRadius", "boxShadow", "padding", "clipPath", "opacity", "transform", "rotate"] as const;
    return [...el.querySelectorAll("*")].map((node) => {
      const box = node.getBoundingClientRect();
      const styles = ["", "::before", "::after"].map((part) => paint.map((key) => getComputedStyle(node, part)[key]).join("|").replaceAll(/https?:\/\/[^/"]+/g, ""));
      // Something not drawn has no place to compare.
      const place = box.width || box.height ? [box.left - left, box.top - top, box.width, box.height].map((n) => Math.round(n)) : [];
      return [node.getAttribute("data-block") ?? node.getAttribute("data-mix") ?? "", ...place, ...styles].join(" ");
    });
  });

for (const style of [...OUTFITS, ...SLUGS.filter((slug) => !OUTFITS.includes(slug)).slice(0, 2)]) {
  test(`mixer: the copied HTML of ${style} works alone and looks the same`, async ({ page, context, browserName }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => void ((window as unknown as { copied: string }).copied = text) } });
    });
    // Reduced motion, so a blinking cursor is not caught at two different moments.
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const wireframe of ["landing", "article", "dashboard"]) {
      await page.goto(`/en/mix/?page=${wireframe}&style=${style}&first=style`);
      const preview = page.locator(`[data-dress="${style}"][data-page="${wireframe}"]`);
      await expect(preview).toBeVisible();
      // Firefox paints with a fallback and finds some installed fonts, such as Arial Black, about a second later.
      if (browserName === "firefox") await page.waitForTimeout(2000);
      await page.getByRole("button", { name: "Copy HTML" }).click();
      await expect(page.getByText("Copied").first()).toBeVisible();
      const html = await page.evaluate(() => (window as unknown as { copied: string }).copied);
      expect(html).not.toMatch(/module__|_next|undefined/);
      for (const once of [/<h1/g, /<header/g, /<main/g]) expect(html.match(once)).toHaveLength(1);

      const alone = await context.newPage();
      // Only the look is compared: the test does not depend on the published site.
      await alone.route("https://**", (route) => route.abort());
      const width = await preview.evaluate((el) => el.getBoundingClientRect().width);
      await alone.setViewportSize({ width: Math.round(width), height: 400 });
      await alone.emulateMedia({ reducedMotion: "reduce" });
      await alone.setContent(html);
      // A window has whole pixels and the preview may not: sizes follow the width of the page.
      await alone.addStyleTag({ content: `body { width: ${width}px; }` });
      // Firefox may measure a moment before it has the installed fonts, so a difference counts only if it stays.
      await expect(async () => expect(named(await looks(alone.locator("[data-page]"))), wireframe).toEqual(named(await looks(preview)))).toPass({ timeout: 5000 });
      await alone.close();
    }
  });
}

test("mixer: styles.json carries the wireframes and the ones that suit each style", async ({ request }) => {
  for (const path of ["/styles.json", "/es/styles.json"]) {
    const { wireframes, styles } = await (await request.get(path)).json();
    const slugs = wireframes.map((wireframe: { slug: string }) => wireframe.slug);
    expect([...slugs].sort()).toEqual([...WIREFRAMES].sort());
    for (const style of styles) {
      expect(style.wireframes.length, style.slug).toBeGreaterThanOrEqual(2);
      expect(slugs, style.slug).toEqual(expect.arrayContaining(style.wireframes));
    }
  }
});
