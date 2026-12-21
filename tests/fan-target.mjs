import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
// The hero hand: every card's date and whole headline must be readable with no hover, at every width.
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  let hrefs;
  for (const width of [1920, 1536, 1440, 1280, 1200, 1024, 390]) {
    await page.setViewportSize({ width, height: 1600 });
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
    await page.mouse.move(1, 1);
    const cards = page.locator('.hv-hand-card');
    assert.equal(await cards.count(), 4, `${width}px card count`);
    const found = await cards.evaluateAll(els => els.map(el => el.getAttribute('href')));
    assert.ok(found.every(h => /^\/(news|journal)\/[a-z0-9-]+\/$/.test(h)), found.join());
    hrefs ??= found;
    const dates = await page.locator('.hv-hand-card time').evaluateAll(els => els.map(el => el.getAttribute('datetime')));
    assert.ok(found[0].startsWith('/news/'), 'News leads the hand');
    assert.deepEqual(dates.slice(1), dates.slice(1).sort().reverse(), 'the rest newest first');
    const hidden = await cards.evaluateAll(els => els.flatMap((card, i) => {
      const hits = (x, y) => document.elementFromPoint(x, y)?.closest('.hv-hand-card') === card;
      const out = [];
      for (const part of ['.hv-hand-title', 'time', '.hv-hand-author', '.hv-hand-meta']) {
        const r = card.querySelector(part).getBoundingClientRect();
        for (const [x, y] of [[r.left + 2, r.top + 2], [r.right - 2, r.top + 2], [r.left + 2, r.bottom - 2], [r.right - 2, r.bottom - 2]])
          if (!hits(x, y)) out.push(`card ${i} ${part} at ${Math.round(x)},${Math.round(y)}`);
      }
      return out;
    }));
    assert.deepEqual(hidden, [], `${width}px: covered at rest`);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
  const cards = page.locator('.hv-hand-card');
  for (let i = 0; i < 4; i++) {
    await page.mouse.move(1, 1); await page.waitForTimeout(400);
    const r = await cards.nth(i).locator('.hv-hand-title').boundingBox();
    await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2); await page.waitForTimeout(450);
    const moved = await cards.nth(i).evaluate(el => new DOMMatrix(getComputedStyle(el).transform).e);
    assert.ok(moved < -5, `card ${i} pulls out of the hand on hover`);
  }
  await page.mouse.move(1, 1);
  await page.locator('.hv-calc-toggle').focus();
  for (let i = 0; i < 4; i++) {
    await page.keyboard.press('Tab'); await page.waitForTimeout(400);
    assert.ok(await cards.nth(i).evaluate(el => el === document.activeElement), `card ${i} focus order`);
    if (i === 1) await page.locator('.hv-hero').screenshot({ path: 'design-reference/homepage-v3-handoff/build-check/hero-card-raised-1440.png' });
  }
  // The hero has no search field; the header search still opens its dialog and gets focus back.
  assert.equal(await page.locator('.hv-hero input[type=search]').count(), 0, 'no hero search field');
  await page.setViewportSize({ width: 1440, height: 900 });
  const headerSearch = page.getByRole('button', { name: 'Search', exact: true });
  await headerSearch.click(); await page.locator('#site-search').waitFor();
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  assert.ok(await headerSearch.evaluate(el => el === document.activeElement), 'header search still gets focus back');
  // "Find your payoff date" slides the calculator in with a payoff month beside the payoff at $50 more and what that saves;
  // typed amounts and slider keys change the result, typed amounts are clamped to the range, a payment under the monthly
  // interest never pays off and says why, the plan form asks for a real address in words and says plainly that nothing is
  // saved yet, and Escape puts it away with focus back on the button.
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
    const calc = page.locator('.hv-hero-calc'), toggle = page.locator('.hv-calc-toggle'), [balance, apr, pay] = [0, 1, 2].map(i => calc.locator('input[type=range]').nth(i));
    assert.ok(!(await calc.isVisible()), `${width}px: calculator starts hidden`);
    await toggle.click();
    assert.equal(await toggle.getAttribute('aria-expanded'), 'true', `${width}px: toggle reports open`);
    await calc.waitFor({ state: 'visible' });
    const months = calc.locator('output').first();
    assert.match(await months.textContent(), /^[A-Z][a-z]{2} \d{4}$/, `${width}px: shows a payoff month`);
    assert.equal(await calc.locator('.hv-plan-save').textContent(), '7 months sooner, $268 less interest');
    assert.equal(await calc.locator('.hv-calc-month').textContent(), 'Month 1: $60 of your $150 goes to interest and $90 to the balance.');
    const form = calc.locator('.hv-plan-form'), email = form.locator('input[type=email]');
    assert.equal(await form.locator('input[type=checkbox]').count(), 0, `${width}px: no newsletter checkbox`);
    await form.locator('button[type=submit]').click();
    assert.equal(await form.locator('[role=status]').textContent(), 'Enter a full email address.', `${width}px: plan form needs an address`);
    assert.equal(await email.getAttribute('aria-invalid'), 'true');
    await email.fill('reader@example.test'); await form.locator('button[type=submit]').click();
    assert.match(await form.locator('[role=status]').textContent(), /wasn't saved/, `${width}px: says nothing was saved`);
    const typed = calc.locator('#calc-balance');
    await typed.fill('5000'); assert.match(await months.textContent(), /^[A-Z][a-z]{2} \d{4}$/);
    assert.notEqual(await calc.locator('.hv-calc-month').textContent(), 'Month 1: $60 of your $150 goes to interest and $90 to the balance.', `${width}px: typing a balance updates the sum`);
    await typed.fill('999999'); await typed.press('Enter'); assert.equal(await typed.inputValue(), '25,000', `${width}px: typed balance is clamped`);
    await typed.fill(''); await typed.press('Enter'); assert.equal(await typed.inputValue(), '25,000', `${width}px: an empty entry keeps the last amount`);
    await typed.fill('3000'); await typed.press('Enter');
    const before = await months.textContent();
    await balance.focus(); await page.keyboard.press('ArrowRight');
    assert.notEqual(await months.textContent(), before, `${width}px: balance slider updates months`);
    await balance.press('End'); await apr.press('End'); await pay.press('Home');
    assert.equal(await months.textContent(), 'Never', `${width}px: payment below interest shows Never`);
    assert.match(await calc.locator('.hv-calc-month').textContent(), /doesn’t cover the \$750 of interest/, `${width}px: explains why`);
    await pay.press('Escape'); await page.waitForTimeout(600);
    assert.ok(!(await calc.isVisible()), `${width}px: Escape hides the calculator`);
    assert.ok(await toggle.evaluate(el => el === document.activeElement), `${width}px: focus returns to the payoff-date button`);
  }
  // One grid in two columns: the copy is inset from the hero's left edge and centred on the hand, the hand is a symmetric
  // arc, and opening the calculator moves neither headline nor button, puts the calculator beside the copy in place of the
  // hand without making the hero taller, and clears the topic tiles.
  for (const width of [1680, 1440, 1280, 1200, 1100, 1024, 900]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const geo = () => page.evaluate(() => {
      const R = s => document.querySelector(s).getBoundingClientRect();
      const copy = R('.hv-hero-copy'), hand = R('.hv-hand'), calc = R('.hv-hero-calc'), box = R('.hv-hero-box'), tiles = R('.hv-topics');
      const range = document.createRange(); range.selectNodeContents(document.querySelector('#hero-title'));
      const lefts = [...document.querySelectorAll('.hv-hand-card')].map(c => c.getBoundingClientRect().left);
      const textLeft = Math.min(...[...range.getClientRects()].map(r => r.left)), textRight = Math.max(...[...range.getClientRects()].map(r => r.right));
      return { centre: (copy.top + copy.bottom - hand.top - hand.bottom) / 2, inset: textLeft - box.left, fits: textRight <= hand.left,
        arc: [lefts[0] - lefts[3], lefts[1] - lefts[2]], h1: R('#hero-title').top, toggle: R('.hv-calc-toggle').top,
        calcGap: calc.height ? tiles.top - calc.bottom : null, inBox: calc.height ? calc.bottom <= box.bottom && calc.right <= box.right && calc.top >= box.top : null,
        beside: calc.height ? calc.left - Math.max(R('.hv-hero-deck').right, textRight, R('.hv-calc-toggle').right) : null,
        handHidden: getComputedStyle(document.querySelector('.hv-hand')).visibility === 'hidden', boxH: box.height };
    });
    const closed = await geo();
    assert.ok(Math.abs(closed.centre) < 2, `${width}px: copy centred on the hand (${closed.centre})`);
    assert.ok(closed.inset >= 48 && closed.fits, `${width}px: headline inset ${closed.inset}px and clear of the hand`);
    assert.ok(closed.arc.every(d => Math.abs(d) < 2), `${width}px: hand is a symmetric arc (${closed.arc})`);
    await page.locator('.hv-calc-toggle').click(); await page.waitForTimeout(700);
    const open = await geo();
    assert.equal(open.h1, closed.h1, `${width}px: headline stays put`);
    assert.equal(open.toggle, closed.toggle, `${width}px: button stays under the pointer`);
    assert.ok(open.inBox && open.calcGap >= 16, `${width}px: calculator clears the topic tiles (${open.calcGap})`);
    assert.ok(open.beside >= 24 && open.handHidden, `${width}px: calculator sits beside the copy (${open.beside}) in place of the hand`);
    assert.equal(open.boxH, closed.boxH, `${width}px: opening the calculator keeps the hero's height`);
    await page.locator('.hv-calc-toggle').click(); await page.waitForTimeout(700);
    assert.ok(!(await geo()).handHidden, `${width}px: closing brings the hand back`);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.equal(await cards.first().evaluate(el => getComputedStyle(el).transitionDuration), '0s');
  const touch = await browser.newContext({ viewport: { width: 390, height: 900 }, hasTouch: true, isMobile: true });
  const mobile = await touch.newPage();
  for (const href of hrefs) {
    await mobile.goto('http://127.0.0.1:3000/', { waitUntil: 'networkidle' });
    await mobile.locator(`.hv-hand-card[href="${href}"] .hv-hand-title`).tap();
    await mobile.waitForURL(`**${href}`);
  }
  await touch.close();
  console.log('Hero hand checks passed: four cards with newest News on top, every date and headline inside the hero edge at rest from 1920 down to 390, hover slide, keyboard order, hero calculator, one inset grid from 1680 to 900, header search, reduced motion and touch navigation.');
} finally { await browser.close(); }
