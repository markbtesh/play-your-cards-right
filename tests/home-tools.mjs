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
    await page
      .getByRole("button", { name: "Compare Travel rewards", exact: true })
      .click();
    await page
      .getByRole("button", { name: "Compare Business", exact: true })
      .click();
    assert.equal(
      await page
        .getByRole("button", { name: "Compare Cash back", exact: true })
        .isDisabled(),
      true,
    );
    assert.equal(
      await page
        .getByRole("link", { name: "Compare types", exact: true })
        .getAttribute("href"),
      "/compare/?first=travel&second=business",
    );
    await page.getByRole("button", { name: "Clear", exact: true }).click();
    await page.getByLabel("First card type").selectOption("building-credit");
    await page.getByLabel("Second card type").selectOption("business");
    assert.equal(
      await page
        .locator('select[name="second"] option[value="building-credit"]')
        .isDisabled(),
      true,
    );
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    if (width === 1440 || width === 390)
      await page.screenshot({
        path: `../../work/qa/home-tools-${width}.png`,
        fullPage: true,
      });
    await page
      .getByRole("button", { name: "Compare selected types", exact: true })
      .click();
    await page.waitForURL("**/compare/?first=building-credit&second=business");
    await page.waitForFunction(
      () => document.querySelector("#card-0")?.value === "building-credit",
    );
    assert.equal(await page.locator("#card-1").inputValue(), "business");
  }
  assert.deepEqual(errors, []);
  console.log(
    "Homepage checks passed: shared tray, two-item limit, clear, live selectors, query transfer, mobile overflow.",
  );
} finally {
  await browser.close();
}
