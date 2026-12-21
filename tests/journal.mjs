import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';

const base = process.env.TEST_URL || 'http://127.0.0.1:3000';
const output = new URL('../../../work/qa/', import.meta.url).pathname;
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${base}/journal/`, { waitUntil: 'networkidle' });
  assert.match(await page.locator('h1').textContent(), /The Blog/);
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await page.locator('.ed-journal-all-grid article').count(), 29);
  assert.equal(await page.locator('.ed-journal-all-grid a[href^="/journal/"]').count(), 29);
  assert.equal(await page.locator('.ed-journal-all-grid a[href^="/news/"]').count(), 0);
  assert.equal(await page.locator('.journal-v3-starter-grid a').count(), 4);
  assert.equal(await page.locator('.ed-journal-all-grid img:not([src])').count(), 0);
  assert.ok(await page.locator('.ed-journal-all-grid img').evaluateAll(images => images.every(image => image.naturalWidth > 0)));
  await page.getByRole('searchbox', { name: 'Find an answer in the Blog' }).fill('balance transfer');
  assert.ok(await page.locator('.journal-v3-search-results a[href="/journal/balance-transfer-payoff-check/"]').count() > 0);
  await page.getByRole('button', { name: 'Clear Blog search' }).click();
  assert.equal(await page.locator('.journal-v3-search-results').count(), 0);
  assert.equal(await page.locator('.ed-page-head a[href="/news/"]').count(), 1);
  await page.goto(`${base}/news/`, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('.news-v3 :is(h2,h3) a[href^="/news/"]').count(), 2);
  await page.goto(`${base}/topics/credit-cards/`, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('#topic-guides').count(), 0);
  assert.ok(await page.locator('#topic-posts a[href^="/journal/"]').count() > 0);
  assert.equal(await page.locator('#topic-posts a[href^="/news/"]').count(), 0);
  await page.goto(`${base}/learn/`, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('.ed-filterbar').count(), 0);
  await page.goto(`${base}/journal/`, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `${output}/journal-desktop.png`, fullPage: true });
  await page.getByRole('link', { name: /Why your credit report can show a balance after you paid/ }).first().click();
  await page.waitForURL('**/journal/utilization-after-paying/');
  assert.equal(await page.locator('.ed-short-answer').count(), 0);
  assert.equal(await page.locator('.ed-article-hero img.rv-blog-hero-image').count(), 1);
  assert.ok(await page.locator('.ed-toc a[href^="#section-"]').count() > 0);
  assert.equal(await page.locator('.ed-reading-rail a[href^="/learn/"]').count(), 1);
  assert.equal(await page.locator('.rv-blog-tools > *').count(), 3);
  assert.equal(await page.locator('.rv-blog-contents-menu').count(), 0);
  assert.equal(await page.locator('.rv-blog-story .rv-section').first().evaluate(el => getComputedStyle(el).borderBottomWidth), '0px');
  const helpful = page.getByRole('button', { name: /Helpful\?/ });
  const sampleCount = Number(await helpful.locator('.rv-helpful-count').textContent());
  assert.ok(sampleCount >= 24 && sampleCount <= 136);
  assert.equal(await helpful.getAttribute('aria-pressed'), 'false');
  await helpful.click();
  assert.equal(await helpful.getAttribute('aria-pressed'), 'true');
  assert.equal(Number(await helpful.locator('.rv-helpful-count').textContent()), sampleCount + 1);
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await helpful.getAttribute('aria-pressed'), 'true');
  assert.equal(Number(await helpful.locator('.rv-helpful-count').textContent()), sampleCount + 1);
  const relatedLinks = await page.locator('.rv-blog-more-grid > a').evaluateAll(items => items.map(item => item.getAttribute('href')));
  assert.equal(relatedLinks.length, 3);
  assert.equal(new Set(relatedLinks).size, 3);
  assert.ok(!relatedLinks.includes('/journal/utilization-after-paying/'));
  assert.equal(await page.locator('.rv-blog-more-grid img').count(), 3);
  assert.equal(await page.locator('.rv-blog-more-heading > a[href="/journal/"]').count(), 1);
  const columns = await page.evaluate(() => {
    const box = selector => document.querySelector(selector).getBoundingClientRect();
    return { toc: box('.rv-blog-left-toc'), body: box('.rv-blog-story-grid > .ed-reading-body'), rail: box('.rv-blog-reading-rail') };
  });
  assert.ok(columns.toc.right < columns.body.left);
  assert.ok(columns.body.right < columns.rail.left);
  assert.ok(columns.body.width >= 750 && columns.body.width <= 770);
  assert.ok(columns.toc.width >= 260 && columns.rail.width >= 260);
  assert.ok(columns.body.left - columns.toc.right >= 28);
  assert.ok(columns.rail.left - columns.body.right >= 28);
  assert.ok(Math.abs((columns.body.left + columns.body.right) / 2 - 720) < 2);
  assert.equal(await page.locator('body > header').getAttribute('data-scrolled'), 'false');
  assert.equal(await page.locator('body > header').evaluate(el => getComputedStyle(el).boxShadow), 'none');
  assert.equal(await page.locator('.rv-blog-left-toc nav a[aria-current="location"]').getAttribute('href'), '#section-1');
  assert.equal(await page.locator('.rv-blog-progress').getAttribute('data-visible'), 'false');
  await page.evaluate(() => scrollTo(0, document.querySelector('#blog-hero').getBoundingClientRect().bottom + scrollY + 20));
  await page.waitForFunction(() => document.querySelector('.rv-blog-progress')?.getAttribute('data-visible') === 'true');
  assert.ok(Number(await page.locator('.rv-blog-progress').evaluate(el => getComputedStyle(el).opacity)) > 0);
  await page.evaluate(() => scrollTo(0, 1200));
  await page.waitForFunction(() => document.querySelector('body > header')?.getAttribute('data-scrolled') === 'true');
  assert.ok(await page.locator('body > header').evaluate(el => Math.abs(el.getBoundingClientRect().top) < 2));
  assert.ok(await page.locator('.rv-blog-left-toc').evaluate(el => {
    const gap = el.getBoundingClientRect().top - document.querySelector('body > header').getBoundingClientRect().bottom;
    return gap >= 14 && gap <= 18;
  }));
  await page.evaluate(() => {
    const section = document.querySelector('#section-2');
    scrollTo(0, section.getBoundingClientRect().top + scrollY - 170);
  });
  await page.waitForFunction(() => document.querySelector('.rv-blog-left-toc nav a[aria-current="location"]')?.getAttribute('href') === '#section-2');
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForFunction(() => document.querySelector('body > header')?.getAttribute('data-scrolled') === 'false');
  await page.waitForFunction(() => document.querySelector('.rv-blog-progress')?.getAttribute('data-visible') === 'false');
  assert.equal(await page.locator('.rv-blog-contents-menu').count(), 0);
  assert.equal(await page.locator('.rv-blog-tools a[href="#comments"]').count(), 1);
  await page.goto(`${base}/journal/cfpb-card-trends-update-2026/`, { waitUntil: 'networkidle' });
  await page.waitForURL('**/news/cfpb-card-trends-update-2026/');
  assert.equal(await page.locator('.ed-news-record').count(), 0);
  assert.ok(await page.locator('#article-sources a[href*="consumerfinance.gov"]').count() > 0);
  assert.equal(await page.locator('.rv-classic-helpful .rv-helpful-button').count(), 1);
  assert.match(await page.locator('.ed-reading-body').textContent(), /April 2026/);
  assert.equal(await page.locator('.ed-article-hero img.rv-blog-hero-image').count(), 1);
  assert.ok(await page.locator('.ed-toc a[href^="#section-"]').count() > 0);
  assert.equal(await page.locator('.rv-blog-more-grid > a[href^="/news/"]').count(), 1);
  assert.equal(await page.locator('.rv-blog-more-grid > a[href^="/journal/"]').count(), 2);
  assert.equal(await page.locator('.rv-blog-more-heading > a[href="/news/"]').count(), 1);
  assert.equal(await page.locator('.ed-toc nav a[aria-current="location"]').getAttribute('href'), '#section-1');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/journal/', '/journal/utilization-after-paying/', '/news/', '/news/cfpb-card-trends-update-2026/']) {
      await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${path} ${width}px overflow`);
    }
    if (width === 390) await page.screenshot({ path: `${output}/journal-mobile.png`, fullPage: true });
  }
  await page.goto(`${base}/journal/statement-balance-vs-current-balance/`, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('#comments').count(), 1);
  assert.equal(await page.locator('.discussion-head p').count(), 0);
  await page.getByLabel(/^Ask /).focus();
  await page.getByRole('button', { name: 'Post', exact: true }).click();
  assert.equal(await page.locator('.discussion-error').count(), 2);
  await page.getByLabel(/^Ask /).fill('A question with <img src=x onerror="window.__commentXss=1">');
  await page.getByRole('button', { name: 'Post', exact: true }).click();
  assert.equal(await page.locator('.discussion-error').count(), 1);
  await page.getByLabel('Display name').fill('Sam Lee');
  await page.getByRole('button', { name: 'Post', exact: true }).click();
  const posted = page.locator('.discussion-item', { hasText: 'Only visible to you' });
  assert.match(await posted.textContent(), /<img src=x onerror=/);
  assert.equal(await page.evaluate(() => window.__commentXss), undefined);
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.locator('.discussion-item', { hasText: 'Only visible to you' }).count(), 1);
  await page.locator('.discussion-item', { hasText: 'Only visible to you' }).getByRole('button', { name: 'Delete' }).click();
  assert.equal(await page.locator('.discussion-item', { hasText: 'Only visible to you' }).count(), 0);
  await page.goto(`${base}/news/cfpb-card-trends-update-2026/`, { waitUntil: 'networkidle' });
  assert.equal(await page.locator('#comments').count(), 1);
  await page.goto(`${base}/learn/credit-card-repayment-plan/`, { waitUntil: 'networkidle' });
  assert.ok(await page.locator('.ed-toc a[href^="#section-"]').count() >= 4);
  assert.equal(await page.locator('.rv-classic-helpful .rv-helpful-button').count(), 1);
  assert.equal(await page.locator('.ed-toc nav a[aria-current="location"]').getAttribute('href'), '#section-1');
  await page.evaluate(() => {
    const section = document.querySelector('#section-2');
    scrollTo(0, section.getBoundingClientRect().top + scrollY - 170);
  });
  await page.waitForFunction(() => document.querySelector('.ed-toc nav a[aria-current="location"]')?.getAttribute('href') === '#section-2');
  assert.equal(await page.locator('.ed-action-list li').count(), 3);
  assert.equal(await page.locator('.rv-payment-math').count(), 1);
  assert.equal(await page.locator('.ed-story-index').count(), 0);
  assert.equal(await page.locator('#comments').count(), 0);
  assert.deepEqual(errors, []);
  console.log('Blog and News checks passed: 29 Blog posts, separate News route, comment preview, and four viewport widths.');
} finally {
  await browser.close();
}
