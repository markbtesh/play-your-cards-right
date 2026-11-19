import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {
for(const touch of [false,true]) {
const context=await browser.newContext({viewport:{width:touch?390:1440,height:1000},hasTouch:touch,isMobile:touch});const page=await context.newPage();
await page.goto('http://127.0.0.1:3000/',{waitUntil:'networkidle'});await page.waitForTimeout(1200);
await page.locator('.fan-stage').scrollIntoViewIfNeeded();
for(let index=0;index<5;index++){
if(!touch){await page.mouse.move(1350,30);await page.waitForTimeout(600);}
const point=await page.evaluate(({index,touch})=>{
const found=[];
const rect=document.querySelector('.fan-stage').getBoundingClientRect();
for(let y=Math.max(0,rect.top);y<Math.min(innerHeight,rect.bottom);y+=5)for(let x=Math.max(0,rect.left);x<Math.min(innerWidth,rect.right);x+=5){const el=document.elementFromPoint(x,y)?.closest('[data-card-index]');if(el?.getAttribute('data-card-index')===String(index))found.push({x,y});}
return found[Math.floor(found.length/2)];
},{index,touch});
assert.ok(point,`Visible card ${index}, touch=${touch}`);
if(touch)await page.touchscreen.tap(point.x,point.y);else await page.mouse.move(point.x,point.y);
await page.waitForTimeout(700);
assert.equal(await page.locator('.fan-card[aria-pressed="true"]').getAttribute('data-card-index'),String(index),`Actual hit card ${index}, touch=${touch}`);
assert.equal(await page.locator('.fan-position').nth(index).evaluate(el=>getComputedStyle(el).zIndex),String(5-index));
}
await context.close();
}
console.log('Visible-card hit tests passed for all five cards with mouse and touch.');
}finally{await browser.close();}
