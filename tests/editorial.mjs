import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await mkdir('work/editorial-qa',{recursive:true});
await page.goto('http://127.0.0.1:3000/topics/credit-health/');
await page.getByText('Credit health',{exact:true}).filter({has:page.locator('span')}).count();
const menus=page.locator('.topic-menu');assert.equal(await menus.count(),5);
await menus.nth(2).locator('summary').click();assert.equal(await page.locator('.topic-menu[open]').count(),1);
await menus.nth(4).locator('summary').click();assert.equal(await page.locator('.topic-menu[open]').count(),1);
await page.screenshot({path:'work/editorial-qa/mega-menu.png'});
await page.keyboard.press('Escape');assert.equal(await page.locator('.topic-menu[open]').count(),0);
await page.screenshot({path:'work/editorial-qa/credit-health-desktop.png',fullPage:true});
assert.equal(await page.locator('.subtopic-card').count(),4);
await page.getByRole('link',{name:'Balances & utilization',exact:true}).first().click();assert.ok(page.url().endsWith('#utilization'));
for(const width of [390,768,1024,1440]){
 await page.setViewportSize({width,height:900});await page.goto('http://127.0.0.1:3000/topics/security-disputes/');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`Overflow ${width}`);
 if(width===390){await page.getByRole('button',{name:'Menu',exact:false}).click();await menus.nth(4).locator('summary').click();await page.getByRole('link',{name:'Everyday security',exact:false}).first().click();await page.waitForURL('**/#prevention');assert.equal(await page.locator('.topic-menu[open]').count(),0);await page.screenshot({path:'work/editorial-qa/security-mobile.png',fullPage:true});}
}
await page.goto('http://127.0.0.1:3000/learn/annual-fee-checklist/');assert.equal(await page.locator('.article-next-question').count(),3);assert.equal(await page.locator('.reading-card').count(),2);
await page.goto('http://127.0.0.1:3000/');await page.screenshot({path:'work/editorial-qa/home-desktop.png',fullPage:true});assert.equal(await page.locator('.home-topic-card').count(),5);assert.deepEqual(errors,[]);
await browser.close();console.log('Editorial navigation, exclusive menus, Escape, mobile links, anchors, responsive overflow and article discovery passed.');
