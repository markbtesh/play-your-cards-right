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
    await page.getByRole("tab", { name: "Cash back" }).click();
    assert.equal(
      await page.locator(".goal-title h3").textContent(),
      "Cash back",
    );
    assert.equal(
      await page.locator('#goal-other option[value="cash-back"]').count(),
      0,
    );
    await page.getByRole("tab", { name: "Cash back" }).focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(
      await page.locator(".goal-title h3").textContent(),
      "Premium perks",
    );
    await page.keyboard.press("End");
    assert.equal(
      await page.locator(".goal-title h3").textContent(),
      "Business",
    );
    await page.getByRole("button", {name:"Compare with another category"}).click();
    await page.getByLabel("Compare business with", {exact:true}).selectOption("building-credit");
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    if (width === 390 || width === 1440)
      await page.screenshot({
        path: `../../work/qa/home-discovery-${width}.png`,
        fullPage: true,
      });
    await page.getByRole("button", { name: "Compare business vs. build credit", exact: true }).click();
    await page.waitForURL("**/compare/?first=business&second=building-credit");
    await page.waitForFunction(
      () => document.querySelector("#card-0")?.value === "business",
    );
    assert.equal(await page.locator("#card-1").inputValue(), "building-credit");
  }
  assert.deepEqual(errors, []);
  console.log(
    "Homepage discovery passed: goals, keyboard navigation, duplicate prevention, comparison handoff, responsive layout.",
  );
} finally {
  await browser.close();
}
