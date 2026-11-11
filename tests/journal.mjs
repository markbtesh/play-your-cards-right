import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";

const base = process.env.TEST_URL || "http://127.0.0.1:3000";
const output = new URL("../../../work/qa/", import.meta.url).pathname;
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto(`${base}/journal/`, { waitUntil: "networkidle" });
  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.locator(".journal-story").count(), 3);
  await page.screenshot({
    path: `${output}/journal-desktop.png`,
    fullPage: true,
  });
  for (const [topic, title] of [
    ["Choosing a card", "The right card starts with you. Not a welcome bonus."],
    ["Costs & value", "Is that annual fee really worth it?"],
    ["Credit basics", "A little credit knowledge goes a long way."],
  ]) {
    await page.getByRole("button", { name: topic, exact: true }).click();
    assert.equal(await page.locator(".journal-story").count(), 1);
    assert.equal(await page.locator(".journal-story h3").textContent(), title);
    assert.equal(await page.locator(".journal-count").textContent(), "1 story");
  }
  await page.getByRole("button", { name: "All stories", exact: true }).focus();
  await page.keyboard.press("Space");
  assert.equal(await page.locator(".journal-story").count(), 3);
  await page.locator("summary").filter({ hasText: "APR" }).click();
  assert.equal(
    await page.locator(".reference-terms details").first().getAttribute("open"),
    "",
  );
  assert.ok(
    await page
      .locator(".reference-terms details")
      .first()
      .locator("p")
      .isVisible(),
  );
  await page.locator("summary").filter({ hasText: "APR" }).click();
  const links = await page
    .locator('main a[href^="/"]')
    .evaluateAll((els) => [
      ...new Set(els.map((el) => el.getAttribute("href").split("#")[0])),
    ]);
  for (const path of links)
    assert.equal(
      (await page.request.get(`${base}${path}`)).status(),
      200,
      path,
    );
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${base}/journal/`, { waitUntil: "networkidle" });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
      `${width}px overflow`,
    );
    if (width === 390)
      await page.screenshot({
        path: `${output}/journal-mobile.png`,
        fullPage: true,
      });
    await page
      .getByRole("button", { name: "Costs & value", exact: true })
      .click();
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
      `${width}px filtered overflow`,
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "Journal checks passed: topic filters, keyboard selection, glossary, links, console, and four viewport widths.",
  );
} finally {
  await browser.close();
}
