import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const base = "http://127.0.0.1:3000";
try {
  await page.goto(base, { waitUntil: "networkidle" });
  await page.locator(".card-menu summary").click();
  assert.equal(await page.locator(".card-menu-grid a").count(), 5);
  await page.screenshot({ path: "../../work/qa/category-menu.png" });
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".card-menu").getAttribute("open"), null);
  await page.locator(".card-menu summary").click();
  await page.mouse.click(1400, 600);
  assert.equal(await page.locator(".card-menu").getAttribute("open"), null);
  await page.goto(base + "/cards/");
  await page
    .getByRole("button", { name: "Compare Travel rewards", exact: true })
    .click();
  await page.getByRole("searchbox").fill("premium");
  await page
    .getByRole("button", { name: "Compare Premium perks", exact: true })
    .click();
  await page.getByRole("searchbox").fill("");
  assert.equal(
    await page
      .getByRole("button", { name: "Compare Cash back", exact: true })
      .isDisabled(),
    true,
  );
  await page.screenshot({
    path: "../../work/qa/directory-desktop.png",
    fullPage: true,
  });
  await page.getByRole("link", { name: "Compare types", exact: true }).click();
  await page.waitForFunction(
    () => document.querySelectorAll(".compare-slot")[1]?.getAttribute("data-card") === "premium",
  );
  assert.equal(await page.locator(".compare-slot").first().getAttribute("data-card"), "travel");
  await page.reload();
  assert.equal(await page.locator(".compare-slot").last().getAttribute("data-card"), "premium");
  await page.goto(base + "/compare/?first=invalid&second=invalid");
  assert.equal(await page.locator(".compare-slot").first().getAttribute("data-card"), "travel");
  assert.equal(await page.locator(".compare-slot").last().getAttribute("data-card"), "cash-back");
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base + "/cards/");
    await page
      .getByRole("button", { name: "Compare Travel rewards", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Compare Cash back", exact: true })
      .click();
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    if (width === 390)
      await page.screenshot({
        path: "../../work/qa/directory-mobile.png",
        fullPage: true,
      });
    await page
      .getByRole("button", { name: "Remove Travel rewards", exact: true })
      .click();
    assert.equal(
      await page
        .getByRole("button", { name: "Compare Premium perks", exact: true })
        .isEnabled(),
      true,
    );
    await page.getByRole("button", { name: "Clear", exact: true }).click();
    assert.equal(await page.locator(".compare-tray").count(), 0);
    if (width < 601)
      await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page.locator(".card-menu summary").click();
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    await page.locator(".card-menu-grid a").last().click();
    await page.waitForURL("**/cards/business/");
    assert.equal(await page.locator(".card-menu").getAttribute("open"), null);
  }
  assert.deepEqual(errors, []);
  console.log(
    "Directory/menu checks passed: selection limit, filtered selection, removal, clear, URL transfer/reload/fallback, keyboard dismissal, mobile navigation and overflow.",
  );
} finally {
  await browser.close();
}
