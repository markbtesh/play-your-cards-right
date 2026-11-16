import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const base = process.env.TEST_URL || "http://127.0.0.1:3000";
const output = new URL("../../../work/qa/", import.meta.url).pathname;
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const errors = [];
const requests = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.on("pageerror", (error) => errors.push(error.message));
page.on("response", (response) => {
  if (response.status() >= 400)
    errors.push(`${response.status()} ${response.url()}`);
});
page.on("request", (request) =>
  requests.push({ url: request.url(), type: request.resourceType() }),
);
await page.addInitScript(() => {
  window.__metrics = { cls: 0, lcp: 0 };
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries())
      if (!entry.hadRecentInput) window.__metrics.cls += entry.value;
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries())
      window.__metrics.lcp = entry.startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });
});
await page.goto(base, { waitUntil: "networkidle" });
await page.screenshot({ path: `${output}/home-desktop.png`, fullPage: true });
assert.equal(await page.locator("h1").count(), 1);
const originalStack = await page.locator(".fan-position").evaluateAll(nodes => nodes.map(node => getComputedStyle(node).zIndex));
assert.match(
  await page.locator('meta[name="robots"]').getAttribute("content"),
  /noindex/,
);
await page
  .getByRole("button", { name: "Select cash back", exact: true })
  .click();
await page.locator(".fan-selected").filter({ hasText: "Cash back" }).waitFor();
assert.equal(
  await page.locator(".fan-selected").getAttribute("href"),
  "/cards/cash-back/",
);
await page.mouse.move(350, 420);
await page.waitForTimeout(500);
const firstHover = await page.locator(".fan-selected").textContent();
await page.mouse.move(450, 700, { steps: 12 });
await page.waitForTimeout(500);
const secondHover = await page.locator(".fan-selected").textContent();
assert.deepEqual(await page.locator(".fan-position").evaluateAll(nodes => nodes.map(node => getComputedStyle(node).zIndex)), originalStack, "Hover must preserve the card stack");
const peekOffset = await page.locator('.fan-card[aria-pressed="true"]').evaluate(node => new DOMMatrix(getComputedStyle(node.parentElement).transform).m41);
assert.ok(peekOffset > 80, "Hovered card should peek to the right");
assert.notEqual(
  firstHover,
  secondHover,
  "Sweeping the fan should select a different card",
);
assert.notEqual(
  await page
    .locator('.fan-card[aria-pressed="true"]')
    .evaluate((el) => getComputedStyle(el).transform),
  "none",
  "Selected card should tilt",
);
await page.mouse.move(1350, 50);
await page.waitForTimeout(500);
assert.equal(
  await page.locator(".fan-selected").textContent(),
  secondHover,
  "Selection must persist when reaching its link",
);
const homeMetrics = await page.evaluate(() => ({
  ...window.__metrics,
  jsBytes: performance
    .getEntriesByType("resource")
    .filter((r) => r.initiatorType === "script")
    .reduce((sum, r) => sum + r.encodedBodySize, 0),
}));
const links = await page
  .locator('a[href^="/"]')
  .evaluateAll((anchors) => [
    ...new Set(anchors.map((a) => a.getAttribute("href"))),
  ]);
for (const path of links) {
  const response = await page.request.get(`${base}${path}`);
  assert.equal(response.status(), 200, path);
}
await page.goto(`${base}/cards/`);
await page.getByRole("searchbox").fill("cash back");
assert.equal(await page.locator(".profile-card").count(), 1);
await page.getByRole("searchbox").fill("missing");
await page.getByRole("button", { name: "Clear search" }).click();
assert.equal(await page.locator(".profile-card").count(), 5);
await page.goto(`${base}/compare/`);
await page.getByRole("combobox", { name: "Left card type" }).selectOption("premium");
assert.equal(await page.getByRole("group", { name: "Right card types" })
  .getByRole("button", { name: "Premium perks", exact: true }).isVisible(), true);
await page.getByRole("combobox", { name: "Right card type" }).selectOption("premium");
assert.equal(await page.getByRole("columnheader", { name: "Premium perks" }).count(), 2);
await page.goto(`${base}/learn/credit-card-terms/`);
await page
  .getByRole("heading", { name: "Grace period", exact: true })
  .waitFor();
const structured = await page
  .locator('script[type="application/ld+json"]')
  .allTextContents();
assert.ok(
  structured.map((s) => JSON.parse(s)).some((s) => s["@type"] === "Article"),
);
await page.screenshot({
  path: `${output}/article-desktop.png`,
  fullPage: true,
});

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base, { waitUntil: "networkidle" });
await page.screenshot({ path: `${output}/home-mobile.png`, fullPage: true });
await page.getByRole("button", { name: "Menu" }).click();
await page
  .getByRole("navigation", { name: "Main navigation" })
  .getByRole("link", { name: "Compare", exact: true })
  .click();
await page
  .getByRole("heading", { level: 1 })
  .filter({ hasText: "Compare card types" })
  .waitFor();
assert.equal(
  await page
    .getByRole("button", { name: "Menu" })
    .getAttribute("aria-expanded"),
  "false",
);
await page.screenshot({ path: `${output}/compare-mobile.png`, fullPage: true });
for (const width of [320, 390, 768, 1440]) {
  await page.setViewportSize({ width, height: 900 });
  for (const path of [
    "/",
    "/cards/",
    "/cards/premium/",
    "/compare/",
    "/learn/credit-card-terms/",
  ]) {
    await page.goto(`${base}${path}`, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    );
    assert.equal(overflow, false, `${width}px ${path} overflows`);
  }
}
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(base);
await page
  .getByRole("button", { name: "Select travel rewards", exact: true })
  .click();
await page
  .locator(".fan-selected")
  .filter({ hasText: "Travel rewards" })
  .waitFor();
assert.deepEqual(errors, []);
assert.equal(
  requests.filter((r) => !r.url.startsWith(base)).length,
  0,
  "Unexpected external requests",
);
const report = {
  homeMetrics,
  errors,
  externalRequests: 0,
  viewportWidths: [320, 390, 768, 1440],
  checked: [
    "home links",
    "hero selection and tilt",
    "search and empty state",
    "comparison selection",
    "article schema",
    "mobile menu",
    "horizontal overflow",
    "reduced motion",
  ],
};
await writeFile(`${output}/report.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();
