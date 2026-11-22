import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
await mkdir("work/connections", { recursive: true });
await page.goto("http://127.0.0.1:4173/");
for (let i = 0; i < 5; i++) {
  await page.locator(".design-header .topic-menu-link").nth(i).hover();
  const menu = page.locator(".connected-mega");
  assert.equal(await menu.locator(".mega-groups section").count(), 5);
  assert.equal(await menu.locator(".mega-groups h3>a").count(), 5);
  for (const a of await menu.locator("a").all())
    assert.ok((await a.getAttribute("href"))?.startsWith("/"));
}
await page.screenshot({ path: "work/connections/menu.png" });
await page.mouse.move(1400, 999);
await page.waitForTimeout(150);
assert.equal(await page.locator(".connected-mega").count(), 0);
await page.getByRole("button", { name: "Search articles" }).click();
await page.locator("#site-search").fill("redemption");
assert.ok(
  (await page
    .locator('.design-search a[href="/topics/rewards/redemption-value/"]')
    .count()) > 0,
);
await page.keyboard.press("Escape");
assert.equal(await page.locator(".design-search").count(), 0);
await page.goto("http://127.0.0.1:4173/topics/rewards/redemption-value/");
assert.equal(await page.locator("h1").innerText(), "Redemption value");
assert.ok(
  (await page.locator('a[href="/learn/rewards-after-costs/"]').count()) > 0,
);
await page.screenshot({
  path: "work/connections/subtopic.png",
  fullPage: true,
});
await page.goto("http://127.0.0.1:4173/learn/authorized-user-agreement/");
assert.match(await page.locator(".ed-breadcrumb").innerText(), /Credit cards/);
const links = await page
  .locator(".connected-inline")
  .evaluateAll((a) => a.map((a) => a.getAttribute("href")));
assert.ok(links.length > 0 && links.length <= 6);
assert.equal(new Set(links).size, links.length);
assert.ok(!links.includes("/learn/authorized-user-agreement/"));
await page.goto("http://127.0.0.1:4173/compare/");
const right = await page
  .locator(".connected-comparison a")
  .last()
  .getAttribute("href");
await page.getByRole("combobox", { name: "Left card type" }).selectOption("3");
assert.equal(
  await page.locator(".connected-comparison a").first().getAttribute("href"),
  "/cards/building-credit/",
);
assert.equal(
  await page.locator(".connected-comparison a").last().getAttribute("href"),
  right,
);
await page.goto("http://127.0.0.1:4173/journal/");
await page.getByRole("button", { name: "Rewards", exact: true }).click();
assert.equal(await page.locator(".ed-results>article").count(), 2);
await page
  .getByRole("button", { name: "Security & fraud", exact: true })
  .click();
assert.equal(await page.locator(".ed-results>article").count(), 3);
for (const route of [
  "/",
  "/topics/credit-health/",
  "/topics/credit-cards/sharing-an-account/",
  "/learn/statement-balance-vs-current-balance/",
  "/tools/",
  "/glossary/",
  "/journal/",
]) {
  await page.goto("http://127.0.0.1:4173" + route);
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.waitForTimeout(100);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      route + " overflow " + width,
    );
  }
}
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://127.0.0.1:4173/");
await page.locator(".design-header .topic-menu-link").nth(2).focus();
assert.ok(await page.locator(".connected-mega").isVisible());
assert.ok(
  await page
    .locator(".design-mega")
    .evaluate((e) => e.getBoundingClientRect().bottom <= innerHeight),
);
await page.screenshot({
  path: "work/connections/mobile-menu.png",
  fullPage: true,
});
assert.deepEqual(errors, []);
await browser.close();
console.log(
  "Five menus, subtopics, search, article links, journal filters, comparison destinations and responsive checks passed.",
);
