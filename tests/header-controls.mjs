import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://127.0.0.1:3000/");
const trigger = page.locator(".design-header .topic-menu-link").first();
assert.equal(
  await page.getByRole("button", { name: "Close menu", exact: true }).count(),
  0,
);
await trigger.hover();
await page.locator(".mega-overview").hover();
await page.waitForTimeout(150);
assert.ok(await page.locator(".connected-mega").isVisible());
assert.equal(
  await page
    .locator(".mega-overview")
    .evaluate((e) => getComputedStyle(e).backgroundColor),
  "rgb(22, 50, 79)",
);
assert.equal(
  await page
    .locator(
      ".mega-groups p,.mega-reading p:not(.eyebrow),.mega-overview p:not(.eyebrow)",
    )
    .count(),
  0,
);
await page.getByRole("button", { name: "Search articles" }).hover();
await page.waitForTimeout(150);
assert.equal(await page.locator(".connected-mega").count(), 0);
await trigger.hover();
await page.getByRole("link", { name: "Play Your Cards Right home" }).hover();
await page.waitForTimeout(150);
assert.equal(await page.locator(".connected-mega").count(), 0);
await trigger.focus();
await page.keyboard.press("Escape");
assert.equal(await page.locator(".connected-mega").count(), 0);
const subscribe = page
  .locator(".design-header")
  .getByRole("link", { name: "Subscribe", exact: true });
assert.equal(await subscribe.getAttribute("href"), "/#newsletter");
await subscribe.click();
await page.locator("#newsletter input[type=email]").waitFor();
const posts = [];
page.on("request", (r) => {
  if (r.method() === "POST") posts.push(r.url());
});
await page.locator("#newsletter input[type=email]").fill("test@example.com");
await page
  .locator("#newsletter")
  .getByRole("button", { name: "Subscribe", exact: true })
  .click();
assert.ok(
  (await page.locator("#newsletter").innerText()).includes(
    "signup is not available",
  ),
);
assert.deepEqual(posts, []);
await page.goto("http://127.0.0.1:3000/learn/utilization-after-paying/");
assert.equal(await page.locator(".ed-article input[type=email]").count(), 1);
assert.deepEqual(errors, []);
await browser.close();
console.log(
  "Hover boundaries, blue panel, compact menu, Subscribe link and both newsletter forms passed.",
);
