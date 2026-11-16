import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
try {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 950 });
    await page.goto("http://127.0.0.1:3000/", { waitUntil: "networkidle" });
    assert.equal(await page.locator(".hero-cta > span").isVisible(), true);
    await page
      .getByRole("link", { name: "Find your card type", exact: true })
      .click();
    await page.waitForURL("**/#card-index");
    assert.equal(await page.locator(".edit-index-row").count(), 5);
    assert.equal(await page.locator(".edit-journal article").count(), 3);
    await page.locator(".edit-lead-image").scrollIntoViewIfNeeded();
    await page.waitForFunction(
      () => document.querySelector(".edit-lead-image img")?.naturalWidth > 0,
    );
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    if (width === 390 || width === 1440) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.waitForTimeout(400);
      await page.screenshot({
        path: `../../work/qa/card-edit-${width}.png`,
        fullPage: true,
      });
    }
    await page.locator(".edit-index-row").last().click();
    await page.waitForURL("**/cards/business/");
    await page.goto("http://127.0.0.1:3000/");
    await page
      .getByRole("link", { name: "Compare card types", exact: true })
      .click();
    await page.waitForURL("**/compare/");
    await page.getByLabel("First card type").selectOption("business");
    assert.equal(await page.locator(".compare-slot").first().getAttribute("data-card"), "business");
  }
  assert.deepEqual(errors, []);
  console.log(
    "Card Edit checks passed: category index, story image, comparison link, category navigation and four viewport widths.",
  );
} finally {
  await browser.close();
}
