import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
const dir = 'design-reference/homepage-v3-handoff/build-check';
await mkdir(dir, { recursive: true });
try {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('h1').count(), 1);
    assert.match(await page.locator('h1').textContent(), /Know the card/);
    assert.match(await page.locator('#site-main-nav > button').textContent(), /Blog/);
    assert.equal(await page.locator('#site-main-nav > a[href="/learn/"]').textContent(), 'Guides');
    assert.equal(await page.locator('#site-main-nav > a[href="/journal/"]').count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `overflow at ${width}`);
    const tiles = page.locator('.hv-topics a');
    assert.equal(await tiles.count(), 6);
    assert.equal(await page.locator('.hv-hero + .hv-topics').count(), 1);
    assert.equal(await page.locator('.hv-journal .hv-topics').count(), 0);
    assert.equal(await page.locator('.hv-topic-total').count(), 0);
    assert.equal(await page.locator('.hv-latest .hv-all').textContent(), 'All blog posts >');
    assert.equal(await page.locator('.hv-journal .hv-latest-label').textContent(), 'Guides');
    assert.equal(await page.locator('.hv-latest a[href^="/learn/"]').count(), 0);
    assert.equal(await page.locator('.hv-latest .hv-post-by').count(), 15, 'every Blog post carries its byline');
    assert.equal(await page.locator('.hv-journal-grid a[href^="/learn/"]').count(), 6);
    assert.equal(await page.locator('.hv-journal-grid a[href^="/journal/"]').count(), 0);
    for (const img of await page.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(el => el.complete && el.naturalWidth ? undefined : new Promise((resolve, reject) => { el.onload = resolve; el.onerror = reject; }));
      assert.ok(await img.evaluate(el => el.naturalWidth > 0));
    }
    assert.equal(await page.locator('#newsletter').count(), 1);
    assert.equal(await page.locator('#card-desk').count(), 1);
    await page.locator('#desk-tab-0').focus();
    assert.match(await page.locator('#desk-panel-0 output').textContent(), /24.0%/);
    const early = page.locator('#desk-panel-0 input[type=range]').nth(2);
    await early.focus(); for (let i = 0; i < 10; i++) await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('#desk-panel-0 .hv-util-result').innerText(), '14.0%\nreported, down from 24.0%', 'paying $500 before the statement closes');
    await early.press('Home'); await page.locator('#desk-tab-0').focus();
    assert.equal(await page.locator('[role=tablist] [role=tab]').count(), 2, 'carrying a balance lives in the hero, not the desk');
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('#desk-tab-1').getAttribute('aria-selected'), 'true');
    assert.equal(await page.locator('#desk-panel-1').isVisible(), true);
    assert.deepEqual(await page.locator('#desk-panel-1 output').allTextContents(), ['$324', '$95', '$229']);
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('#desk-tab-0').getAttribute('aria-selected'), 'true');
    await page.keyboard.press('End');
    assert.equal(await page.locator('#desk-tab-1').getAttribute('aria-selected'), 'true');
    await page.keyboard.press('ArrowLeft');
    assert.equal(await page.locator('#desk-tab-0').getAttribute('aria-selected'), 'true');
    await page.keyboard.press('End');
    await page.keyboard.press('Home');
    assert.equal(await page.locator('#desk-tab-0').getAttribute('aria-selected'), 'true');
    const chip = page.locator('.hv-chips button').first();
    assert.equal(await chip.getAttribute('aria-pressed'), 'true');
    await chip.click();
    assert.equal(await chip.getAttribute('aria-pressed'), 'false');
    assert.match(await page.locator('.hv-topic-count').textContent(), /2 OF 6/);
    await chip.click();
    await page.locator('#home-email').fill('reader@example.com');
    await page.waitForLoadState('networkidle');
    const requests = [];
    const track = r => requests.push(r.url());
    page.on('request', track);
    await page.locator('.hv-email-row button').click();
    await page.waitForTimeout(250);
    page.off('request', track);
    assert.deepEqual(requests, []);
    assert.match(await page.locator('.hv-news-form [role=status]').textContent(), /wasn't saved/);
    if ([390, 768, 1440].includes(width)) {
      await page.reload({ waitUntil: 'networkidle' });
      await page.evaluate(async () => { await document.fonts.ready; for (const img of document.images) img.loading = 'eager'; });
      await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth));
      await page.evaluate(async () => { await Promise.all([...document.images].map(i => i.decode())); for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 30)); } scrollTo({ top: 0, behavior: 'instant' }); });
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${dir}/homepage-${width}.png`, fullPage: true });
    }
    if (width === 1440) {
      const font = await page.locator('h1').evaluate(el => ({ stretch: getComputedStyle(el).fontStretch, height: el.getBoundingClientRect().height, line: parseFloat(getComputedStyle(el).lineHeight), loaded: document.fonts.check('42px Archivo') }));
      assert.equal(font.stretch, '125%'); assert.ok(font.loaded); assert.ok(Math.abs(font.height / font.line - 2) < .05);
      for (const [name, selector] of Object.entries({ hero: '.hv-hero', latest: '.hv-latest', 'quick-answers': '.hv-quick', 'card-desk': '.hv-desk', 'newsletter-footer': '.hv-newsletter' })) await page.locator(selector).screenshot({ path: `${dir}/${name}-1440.png` });
      await page.locator('#desk-tab-1').click();
      await page.locator('.hv-desk').screenshot({ path: `${dir}/card-desk-tab2-1440.png` });
    }
  }
  assert.deepEqual(errors, []);
  console.log('Homepage v3 checks passed: 5 widths, headings, topic navigation, images, anchors, calculator keyboard/defaults, newsletter without requests, Archivo and screenshots.');
} finally { await browser.close(); }
