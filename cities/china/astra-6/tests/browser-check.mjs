import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
const root=process.cwd();
if(existsSync(path.join(root,'.playwright-browsers')))process.env.PLAYWRIGHT_BROWSERS_PATH=path.join(root,'.playwright-browsers');
mkdirSync(path.join(root,'.browser-temp'),{recursive:true});
const {chromium}=await import('@playwright/test');
const port=5189;
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port',String(port),'--strictPort'],{cwd:root,stdio:['ignore','pipe','pipe']});
let browser;
const errors=[];
try {
  await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(new Error('Vite did not start')),15000);server.stdout.on('data',chunk=>{if(chunk.toString().includes('Local:')){clearTimeout(timeout);resolve();}});server.on('exit',code=>reject(new Error(`Vite exited ${code}`)));});
  browser=await chromium.launch({headless:true,env:{...process.env,TMPDIR:path.join(root,'.browser-temp'),LD_LIBRARY_PATH:path.join(root,'.browser-libs/usr/lib/x86_64-linux-gnu')+(process.env.LD_LIBRARY_PATH?':'+process.env.LD_LIBRARY_PATH:'')},args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page=await browser.newPage({viewport:{width:1512,height:982},deviceScaleFactor:1});
  page.on('pageerror',error=>errors.push(String(error)));page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
  const externalRequests=[];page.on('request',r=>{if(!r.url().startsWith(`http://127.0.0.1:${port}`)&&!r.url().startsWith('data:'))externalRequests.push(r.url());});
  const state=()=>page.evaluate(()=>window.__miniature.getState());
  await page.goto(`http://127.0.0.1:${port}`);
  await page.waitForFunction(()=>window.__MINIATURE_READY__,null,{timeout:90000});
  await page.waitForFunction(()=>document.querySelector('#loading').hidden);
  const initial=await state();assert.ok(initial.fontLoaded);assert.equal(initial.counts.people,53);assert.equal(initial.counts.vehicles,11);assert.equal(initial.counts.boats,3);assert.equal(initial.counts.train,3);
  assert.ok(initial.drawCalls<350,`GPU draw calls: ${initial.drawCalls}`);
  await page.screenshot({animations:'disabled',path:'tests/golden-hour.png'});
  console.log('PASS: generated 3D scene, local Chinese type, and GPU batching',JSON.stringify(initial));
  await page.locator('#pause-world').click();const paused=await state();assert.ok(paused.paused);await page.waitForTimeout(400);assert.equal((await state()).time,paused.time);
  await page.locator('#pause-world').click();await page.waitForFunction(t=>window.__miniature.getState().time>t,paused.time);assert.equal((await state()).paused,false);
  await page.locator('#zoom-in').click();assert.ok((await state()).zoom>1);await page.locator('#zoom-out').click();assert.ok(Math.abs((await state()).zoom-1)<.01);
  await page.locator('#rotate-view').click();assert.ok((await state()).autoRotate);await page.locator('#rotate-view').click();
  await page.locator('#toggle-labels').click();assert.equal((await state()).labelsVisible,false);await page.locator('#toggle-labels').click();
  console.log('PASS: pause/resume, zoom, rotation, and landmark visibility');
  await page.locator('[data-mood="night"]').click();await page.waitForFunction(()=>window.__miniature.getState().nightAmount>.99,null,{timeout:45000});assert.equal((await state()).mood,'night');await page.screenshot({animations:'disabled',path:'tests/after-dark.png'});
  assert.equal(await page.locator('#app').evaluate(el=>getComputedStyle(el).color),'rgb(226, 224, 205)');
  await page.locator('[data-mood="golden"]').click();await page.waitForFunction(()=>window.__miniature.getState().nightAmount<.01,null,{timeout:45000});
  console.log('PASS: complete golden-hour / night lighting transition');
  await page.locator('#tour-button').click();assert.equal((await state()).selected,0);await page.waitForTimeout(1800);await page.screenshot({animations:'disabled',path:'tests/hongya-tour.png'});
  const names=['Hongya Cave','Liziba monorail','River crossing','The Crystal','Yangtze cableway'];
  for(let i=1;i<5;i++){await page.locator('#next-landmark').click();assert.equal((await state()).selected,i);assert.equal(await page.locator('#card-title').textContent(),names[i]);}
  await page.locator('#next-landmark').click();assert.equal((await state()).selected,0);await page.locator('#prev-landmark').click();assert.equal((await state()).selected,4);await page.locator('#close-card').click();assert.equal((await state()).selected,-1);
  await page.waitForFunction(()=>Math.abs(window.__miniature.getState().zoom-1)<.01);
  console.log('PASS: all five landmark views, next/previous wraparound, and reset');
  await page.locator('#about-button').click();assert.ok(await page.locator('#about-dialog').evaluate(el=>el.open));await page.keyboard.press('Escape');assert.equal(await page.locator('#about-dialog').evaluate(el=>el.open),false);
  await page.locator('canvas').focus();await page.keyboard.press('+');assert.ok((await state()).zoom>1);await page.keyboard.press('Home');
  await page.setViewportSize({width:390,height:844});await page.waitForTimeout(1500);await page.screenshot({animations:'disabled',path:'tests/mobile.png'});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.locator('#tour-button').click();assert.ok(await page.locator('#landmark-card').isVisible());await page.waitForTimeout(1800);await page.screenshot({animations:'disabled',path:'tests/mobile-tour.png'});await page.locator('#close-card').click();
  console.log('PASS: accessible modal, keyboard camera controls, and mobile layout');
  // Orbit and pan change the actual camera, beyond a superficial button-state check.
  await page.setViewportSize({width:1280,height:800});await page.waitForTimeout(1800);const beforeDrag=(await state()).camera;
  await page.mouse.move(900,500);await page.mouse.down();await page.mouse.move(1050,520,{steps:8});await page.mouse.up();await page.waitForTimeout(300);assert.notDeepEqual((await state()).camera,beforeDrag);
  assert.equal(externalRequests.length,0,externalRequests.join('\n'));assert.deepEqual(errors,[]);
  console.log('PASS: real orbit interaction, zero runtime external requests, zero browser errors');
  console.log('ALL BROWSER CHECKS PASSED');
} finally {
  if(browser)await browser.close();server.kill('SIGTERM');
}
