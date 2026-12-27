import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root=process.cwd();
process.env.PLAYWRIGHT_BROWSERS_PATH ??= resolve('.browser-cache');
process.env.TMPDIR=resolve('.browser-cache');
process.env.LD_LIBRARY_PATH=[resolve('.browser-libs/usr/lib/x86_64-linux-gnu'),process.env.LD_LIBRARY_PATH].filter(Boolean).join(':');
const { chromium }=await import('@playwright/test');

async function waitForServer(url){for(let i=0;i<60;i++){try{if((await fetch(url)).ok)return;}catch{}await new Promise(r=>setTimeout(r,150));}throw new Error('Test server did not start');}

test('the miniature renders and its exploration controls work on desktop and mobile', {timeout:360000}, async()=>{
  await mkdir(resolve('.browser-cache'),{recursive:true});
  const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5197','--strictPort'],{cwd:root,stdio:'pipe',env:process.env});
  let serverOutput='';server.stdout.on('data',d=>serverOutput+=d);server.stderr.on('data',d=>serverOutput+=d);
  let browser;
  try{
    await waitForServer('http://127.0.0.1:5197');
    browser=await chromium.launch({headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage'],env:process.env});
    // Lower framebuffer density keeps software-only CI responsive; CSS viewport and real input remain unchanged.
    const page=await browser.newPage({viewport:{width:1200,height:750},deviceScaleFactor:.5,acceptDownloads:true});
    page.setDefaultTimeout(20000);
    const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
    await page.goto('http://127.0.0.1:5197');
    await page.waitForFunction(()=>window.__CITY__?.ready,undefined,{timeout:60000});
    await page.waitForFunction(()=>getComputedStyle(document.getElementById('loading')).visibility==='hidden');
    assert.match(await page.title(),/Little Big Easy/);
    const state=await page.evaluate(()=>({counts:__CITY__.counts,renderer:__CITY__.renderer}));
    assert.equal(state.counts.residents,50);assert.equal(state.counts.streetcars,2);assert.equal(state.counts.cars,8);assert.ok(state.renderer.triangles>10000);
    console.log('Rendered city:',JSON.stringify(state));

    const startTime=await page.evaluate(()=>__CITY__.time);
    await page.waitForFunction(t=>__CITY__.time>t+.08,startTime);
    await page.getByRole('button',{name:'Pause city life',exact:true}).click();
    const pausedTime=await page.evaluate(()=>__CITY__.time);
    await page.waitForTimeout(350);
    assert.equal(await page.evaluate(()=>__CITY__.time),pausedTime);
    assert.equal(await page.evaluate(()=>__CITY__.paused),true);

    await page.getByRole('button',{name:'Blue hour',exact:true}).click();
    await page.waitForFunction(()=>__CITY__.mood==='night'&&!__CITY__.transitioning);
    assert.equal(await page.locator('#mood-label').textContent(),'BLUE HOUR');
    console.log('Lighting and pause verified');
    await page.getByRole('button',{name:'Afternoon',exact:true}).click();
    await page.waitForFunction(()=>__CITY__.mood==='day'&&!__CITY__.transitioning);
    await page.getByRole('button',{name:'Golden hour',exact:true}).click();
    await page.waitForFunction(()=>__CITY__.mood==='golden'&&!__CITY__.transitioning);

    await page.locator('#landmarks-toggle').click();
    assert.equal(await page.locator('#landmark-menu').isVisible(),true);
    await page.locator('#landmark-list button').nth(2).click();
    assert.equal(await page.locator('#card-title').textContent(),'The French Quarter');
    assert.equal(await page.evaluate(()=>__CITY__.discoveries.includes('quarter')),true);
    await page.waitForFunction(()=>__CITY__.camera.zoom>1.5);
    await page.getByRole('button',{name:'Close landmark details'}).click();

    await page.waitForFunction(()=>!document.body.classList.contains('exploring'));
    await page.locator('#tour').click();
    assert.equal(await page.evaluate(()=>__CITY__.tourActive),true);
    assert.equal(await page.locator('#card-title').textContent(),'St. Louis Cathedral');
    await page.getByRole('button',{name:/Next little stop/}).click();
    assert.equal(await page.locator('#card-title').textContent(),'Jackson Square');
    assert.equal(await page.evaluate(()=>__CITY__.discoveries.length),3);
    await page.getByRole('button',{name:'Reset camera',exact:true}).click();
    await page.waitForFunction(()=>Math.abs(__CITY__.camera.zoom-1)<.001);
    assert.equal(await page.evaluate(()=>__CITY__.tourActive),false);console.log('Discoveries and tour verified');

    // Exercise the actual pointer handlers, not a camera helper.
    const beforeOrbit=await page.evaluate(()=>__CITY__.camera.position);
    await page.mouse.move(860,510);await page.mouse.down();await page.mouse.move(945,540,{steps:6});await page.mouse.up();
    assert.notDeepEqual(await page.evaluate(()=>__CITY__.camera.position),beforeOrbit);
    const beforeZoom=await page.evaluate(()=>__CITY__.camera.zoom);
    await page.mouse.wheel(0,-300);
    await page.waitForFunction(z=>__CITY__.camera.zoom>z,beforeZoom);
    const beforePan=await page.evaluate(()=>__CITY__.camera.target);
    await page.mouse.move(850,510);await page.mouse.down({button:'right'});await page.mouse.move(890,535,{steps:4});await page.mouse.up({button:'right'});
    assert.notDeepEqual(await page.evaluate(()=>__CITY__.camera.target),beforePan);
    await page.getByRole('button',{name:'Enable slow orbit',exact:true}).click();
    assert.equal(await page.evaluate(()=>__CITY__.orbiting),true);
    await page.getByRole('button',{name:'Reset camera',exact:true}).click();

    const downloadPromise=page.waitForEvent('download',{timeout:60000});
    await page.getByRole('button',{name:'Save a postcard',exact:true}).click();
    const download=await downloadPromise;await download.saveAs(resolve('tests/postcard.png'));
    const png=await readFile(resolve('tests/postcard.png'));assert.equal(png.subarray(1,4).toString(),'PNG');assert.ok(png.length>10000);console.log('Pointer controls and PNG export verified');
    await page.getByRole('button',{name:'About this miniature',exact:true}).click();
    assert.equal(await page.locator('#about-dialog').isVisible(),true);
    await page.getByRole('button',{name:'Close about',exact:true}).click();

    await page.setViewportSize({width:390,height:844});
    await page.waitForTimeout(500);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);
    const dock=await page.locator('.control-dock').boundingBox();assert.ok(dock.x>=0&&dock.x+dock.width<=390);
    await page.locator('#landmarks-toggle').click();
    await page.locator('#landmark-list button').nth(4).click();
    assert.equal(await page.locator('#card-title').textContent(),'Along the Mississippi');
    assert.equal(await page.evaluate(()=>__CITY__.discoveries.includes('river')),true);
    await page.getByRole('button',{name:/Next little stop/}).click();
    await page.getByRole('button',{name:'Close landmark details'}).click();
    await page.getByRole('button',{name:'Reset camera',exact:true}).click();
    await page.getByRole('button',{name:'Resume city life',exact:true}).click();
    assert.equal(await page.evaluate(()=>__CITY__.paused),false);
    await writeFile(resolve('tests/verification.json'),JSON.stringify({passed:true,errors,desktop:{width:1200,height:750},mobile:{width:390,height:844},...state},null,2)+'\n');
    assert.deepEqual(errors,[]);
  }catch(error){console.error(serverOutput);throw error;}
  finally{await browser?.close();server.kill('SIGTERM');}
});
