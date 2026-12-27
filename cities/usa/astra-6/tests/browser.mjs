import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const baseURL=process.env.BASE_URL||'http://localhost:5173';
const results=path.resolve('test-results');
await fs.mkdir(results,{recursive:true});
const env={...process.env};
const localLibs=path.resolve('.browser-libs/usr/lib/x86_64-linux-gnu');
try{await fs.access(localLibs);env.LD_LIBRARY_PATH=localLibs+(env.LD_LIBRARY_PATH?':'+env.LD_LIBRARY_PATH:'');}catch{}
const browser=await chromium.launch({headless:true,env,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']});
const errors=[],checks=[];
const context=await browser.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1});
const page=await context.newPage();
page.on('pageerror',error=>errors.push(String(error)));
page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text());});
const state=()=>page.evaluate(()=>window.__CITY__.state);
const check=(name,value)=>{assert.ok(value,name);checks.push(name);console.log('PASS',name);};
try{
  await page.goto(baseURL,{waitUntil:'networkidle'});
  await page.waitForFunction(()=>window.__CITY__?.state.ready,{},{timeout:60000});
  const initial=await state();
  check('WebGL scene rendered',initial.drawCalls>0&&initial.triangles>100000);
  check('64 inhabitants and 19 vehicles created',initial.citizens===64&&initial.vehicles===19);
  check('Static and moving geometry are batched',initial.drawCalls<200);
  check('City name appears inside experience',await page.locator('h1').innerText().then(t=>t.includes('Francisco')));
  await page.screenshot({animations:'disabled',path:path.join(results,'desktop-golden.png')});
  await page.waitForTimeout(700);
  check('City life advances',(await state()).cityTime>initial.cityTime);
  await page.locator('#pause').click();
  const frozen=await state();await page.waitForTimeout(500);
  check('Pause freezes animation time',Math.abs((await state()).cityTime-frozen.cityTime)<.001);
  await page.locator('#pause').click();
  check('Resume restarts city life',!(await state()).paused);
  await page.locator('[data-mood="night"]').click();
  await page.waitForFunction(()=>document.body.classList.contains('night'));
  check('Night mode selected',(await state()).mood==='night');
  // Enough rendered frames for the light interpolation, including software WebGL.
  await page.waitForFunction(()=>window.__CITY__.state.night>.99,{},{timeout:30000});
  check('Night lighting finishes its transition',(await state()).night>.99);
  check('Night button reflects the selected mood',await page.locator('[data-mood=night]').getAttribute('aria-pressed')==='true');
  await page.screenshot({animations:'disabled',path:path.join(results,'desktop-night.png')});
  await page.locator('[data-mood="day"]').click();
  check('Daylight mode selected',(await state()).mood==='day');
  await page.locator('[data-mood="golden"]').click();
  await page.locator('#fog').click();check('Fog switches off',!(await state()).fog);
  await page.locator('#fog').click();check('Fog switches on',(await state()).fog);
  for(const id of ['bridge','painted','lombard','chinatown','waterfront','skyline']){
    await page.locator(`[data-place="${id}"]`).click();
    await page.waitForFunction(id=>window.__CITY__.state.selected===id,id);
    check(`Landmark postcard opens: ${id}`,await page.locator('#postcard').isVisible());
    if(id==='painted'){await page.waitForTimeout(2100);await page.screenshot({animations:'disabled',path:path.join(results,'painted-ladies.png')});}
  }
  await page.locator('#back-city').click();await page.waitForTimeout(2100);
  check('Reset restores the city view',!(await state()).selected&&Math.abs((await state()).zoom-1)<.01);
  const oldCamera=(await state()).camera;
  await page.mouse.move(980,620);await page.mouse.down();await page.mouse.move(1070,590,{steps:8});await page.mouse.up();
  await page.waitForTimeout(400);
  check('Dragging orbits the camera',(await state()).camera.some((v,i)=>Math.abs(v-oldCamera[i])>.1));
  const beforeZoom=(await state()).zoom;await page.mouse.wheel(0,-180);await page.waitForTimeout(500);
  check('Wheel zoom works',(await state()).zoom>beforeZoom);
  await page.locator('#scene').focus();const beforePan=(await state()).target;await page.keyboard.press('ArrowRight');
  check('Keyboard panning works',(await state()).target[0]>beforePan[0]);
  await page.keyboard.press('r');await page.waitForTimeout(1900);
  await page.locator('#tour').click();check('Guided tour starts',(await state()).tour);
  await page.waitForFunction(()=>window.__CITY__.state.tourIndex===1,{},{timeout:25000});
  check('Guided tour advances to second stop',(await state()).selected==='painted');
  await page.locator('#tour').click();check('Guided tour stops',!(await state()).tour);
  await page.locator('#reset').click();
  await page.locator('#help-open').click();check('Help dialog opens',await page.locator('#help').isVisible());
  await page.keyboard.press('Escape');check('Help closes with Escape',!(await page.locator('#help').isVisible()));
  check('Desktop has no horizontal overflow',await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  const desktopFinal=await state();
  await context.close();
  const mobile=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const mobilePage=await mobile.newPage();mobilePage.on('pageerror',e=>errors.push(String(e)));
  await mobilePage.goto(baseURL,{waitUntil:'networkidle'});
  await mobilePage.waitForFunction(()=>window.__CITY__?.state.ready,{},{timeout:60000});
  check('Reduced motion initially pauses animation',await mobilePage.evaluate(()=>window.__CITY__.state.paused));
  check('Mobile has no horizontal overflow',await mobilePage.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
  await mobilePage.screenshot({path:path.join(results,'mobile.png')});
  await mobilePage.locator('[data-place="painted"]').tap();
  check('Mobile touch opens a landmark',await mobilePage.locator('#postcard').isVisible());
  await mobilePage.screenshot({path:path.join(results,'mobile-landmark.png'),animations:'disabled'});
  await mobilePage.locator('#back-city').tap();
  await mobilePage.locator('[data-mood="night"]').tap();
  check('Mobile lighting controls work',await mobilePage.evaluate(()=>window.__CITY__.state.mood==='night'));
  await mobile.close();
  check('No browser or WebGL errors',errors.length===0);
  await fs.writeFile(path.join(results,'report.json'),JSON.stringify({passed:checks.length,checks,errors,initial,final:desktopFinal},null,2));
  console.log(`${checks.length} browser checks passed.`);
}finally{
  if(errors.length)console.error(errors);
  await browser.close();
}
