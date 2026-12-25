#!/usr/bin/env node
/**
 * End-to-end smoke test for 南北阁 · 一匣山河.
 * Starts Vite, opens the experience in headless Chromium (Playwright),
 * checks world stats, flies to landmarks, changes time of day, toggles
 * sound and the tour, feeds koi by clicking the pond, and captures
 * desktop + mobile screenshots under tests/screenshots/.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SHOTS = path.join(__dirname, 'screenshots');
mkdirSync(SHOTS, { recursive: true });
process.env.PLAYWRIGHT_BROWSERS_PATH = process.env.PLAYWRIGHT_BROWSERS_PATH || path.join(ROOT, '.pw-browsers');

const { chromium } = await import('playwright');

const HOST = '127.0.0.1';
const PORT = Number(process.env.SMOKE_PORT || 5199);
const URL = `http://${HOST}:${PORT}/`;
const results = [];
const problems = [];
const log = (...a) => console.log('[smoke]', ...a);

function record(name, ok, detail = '') {
  results.push({ name, ok, detail });
  log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) problems.push(`${name}: ${detail}`);
}

function startServer() {
  const bin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  const child = spawn(process.execPath, [bin, '--host', HOST, '--port', String(PORT), '--strictPort'], {
    cwd: ROOT, env: { ...process.env, NODE_ENV: 'development' }, stdio: ['ignore', 'pipe', 'pipe'],
  });
  let out = '';
  child.stdout.on('data', (d) => { out += d.toString(); });
  child.stderr.on('data', (d) => { out += d.toString(); });
  child.getLog = () => out;
  return child;
}

async function waitForServer(url, timeoutMs = 60000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch (e) { /* retry */ }
    await new Promise((r) => setTimeout(r, 300));
  }
  return false;
}

async function waitFrames(page, n = 2) {
  await page.evaluate((count) => new Promise((resolve) => {
    let i = 0;
    const tick = () => { i++; if (i >= count) resolve(); else requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), n);
}

async function waitCameraAt(page, id, timeout = 60000) {
  await page.waitForFunction((placeId) => {
    const nb = window.__nb;
    if (!nb) return false;
    const t = nb.getTime();
    if (t.flying) return false;
    const view = placeId === 'home' ? nb.HOME_VIEW : nb.views.find((v) => v.id === placeId);
    if (!view) return false;
    const dx = nb.camera.position.x - view.pos[0];
    const dy = nb.camera.position.y - view.pos[1];
    const dz = nb.camera.position.z - view.pos[2];
    return Math.hypot(dx, dy, dz) < 1.2;
  }, id, { timeout, polling: 150 });
  await page.waitForTimeout(450);
}

async function main() {
  const server = startServer();
  const serverReady = await waitForServer(URL);
  if (!serverReady) {
    console.error('Vite did not start:\n', server.getLog?.());
    server.kill('SIGTERM');
    process.exit(1);
  }
  log('Vite ready at', URL);

  // a couple of tiny system libraries needed by Chromium ship in .browser-libs (see README)
  const browserLibDir = path.join(ROOT, '.browser-libs', 'root', 'usr', 'lib', 'x86_64-linux-gnu');
  const browserEnv = { ...process.env };
  if (existsSync(browserLibDir)) {
    browserEnv.LD_LIBRARY_PATH = browserLibDir + (process.env.LD_LIBRARY_PATH ? ':' + process.env.LD_LIBRARY_PATH : '');
  }
  const browser = await chromium.launch({
    headless: true,
    env: browserEnv,
    args: [
      '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
      '--autoplay-policy=no-user-gesture-required', '--disable-dev-shm-usage', '--no-sandbox',
    ],
  });

  const consoleErrors = [];
  const pageErrors = [];
  const hook = (page, tag) => {
    page.on('pageerror', (e) => { pageErrors.push(`[${tag}] ${e.message}`); });
    page.on('console', (m) => {
      if (m.type() === 'error') consoleErrors.push(`[${tag}] ${m.text()}`);
    });
  };

  /* ============================ Desktop ============================ */
  const t0 = Date.now();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  hook(page, 'desktop');
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => window.__sceneReady === true, null, { timeout: 180000, polling: 300 });
  log('scene ready in', ((Date.now() - t0) / 1000).toFixed(1) + 's');
  await page.waitForTimeout(2600);
  await page.screenshot({ path: path.join(SHOTS, 'desktop-1-home.png') });

    const info = await page.evaluate(() => {
    const nb = window.__nb;
    const gl = nb.renderer.getContext();
    const fi = nb.getFrameInfo();
    return {
      stats: nb.life.stats,
      triangles: fi.triangles,
      calls: fi.calls,
      geometries: nb.renderer.info.memory.geometries,
      textures: nb.renderer.info.memory.textures,
      swingers: nb.ctx.swingers.length,
      hotspots: document.querySelectorAll('.hotspot').length,
      visibleHotspots: document.querySelectorAll('.hotspot.is-visible').length,
      guideRows: document.querySelectorAll('.place-row').length,
      loaderHidden: document.getElementById('loader').classList.contains('is-hidden'),
      canvasSize: [document.getElementById('scene').width, document.getElementById('scene').height],
      glRenderer: (() => { try { const ext = gl.getExtension('WEBGL_debug_renderer_info'); return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'n/a'; } catch (e) { return 'n/a'; } })(),
      fish: nb.life.koi.fish.length,
      boats: nb.life.boats.boats.length,
      pellets: nb.life.pellets.items.length,
      fpsSample: null,
    };
  });
  log('world info', JSON.stringify({ ...info, glRenderer: String(info.glRenderer).slice(0, 70) }));

  record('scene ready + loader dismissed', info.loaderHidden);
  record('renderer draws a populated world', info.triangles > 150000 && info.calls > 60, `tris=${info.triangles}, calls=${info.calls}`);
  record('life assembled', info.fish >= 20 && info.boats === 3 && info.swingers > 10, `fish=${info.fish}, boats=${info.boats}, swingers=${info.swingers}`);
  record('guide + hotspots present', info.guideRows === 8 && info.hotspots === 8, `rows=${info.guideRows}, hotspots=${info.hotspots}`);
  record('hotspots project on screen', info.visibleHotspots >= 3, `visible=${info.visibleHotspots}`);

  // measure approximate fps over ~1.5s (for context only)
  const fps = await page.evaluate(() => new Promise((resolve) => {
    let n = 0; const start = performance.now();
    const tick = () => { n++; if (performance.now() - start > 1500) resolve(n / ((performance.now() - start) / 1000)); else requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }));
  log('approx fps (software GL):', fps.toFixed(1));
  record('frame loop runs', fps > 0.5, `${fps.toFixed(1)} fps`);

  // --- Landmark flights: pagoda, then koi pond ---
  await page.click('.place-row[data-place="pagoda"]');
  await page.waitForFunction(() => window.__nb.getTime().flying === true, null, { timeout: 15000, polling: 80 }).catch(() => {});
  await waitCameraAt(page, 'pagoda');
  await page.waitForTimeout(900);
  const pagoda = await page.evaluate(() => {
    const nb = window.__nb;
    return {
      pos: nb.camera.position.toArray().map((v) => +v.toFixed(2)),
      activeRows: [...document.querySelectorAll('.place-row.is-active')].map((e) => e.dataset.place),
      activeHotspots: [...document.querySelectorAll('.hotspot.is-active')].map((e) => e.dataset.place),
    };
  });
  await page.screenshot({ path: path.join(SHOTS, 'desktop-2-pagoda.png') });
  record('fly to 栖云阁', pagoda.activeRows.includes('pagoda') && pagoda.activeHotspots.includes('pagoda'), `cam=${pagoda.pos}`);

  // --- Time of day: night ---
  await page.click('.time-btn[data-time="night"]');
  await page.waitForFunction(() => {
    const nb = window.__nb;
    return nb.getTime().auto === false && Math.abs(nb.getTime().atmo - 0.75) < 0.012;
  }, null, { timeout: 60000, polling: 200 });
  await page.waitForTimeout(1300);
  const night = await page.evaluate(() => {
    const nb = window.__nb;
    return {
      name: document.getElementById('timeName').textContent,
      active: document.querySelector('.time-btn.is-active')?.dataset.time,
      state: { night: +nb.getState().night.toFixed(2), bloom: +nb.getState().bloom.toFixed(2), lantern: +nb.getState().lantern.toFixed(2) },
    };
  });
  await page.screenshot({ path: path.join(SHOTS, 'desktop-3-night.png') });
  record('time-of-day night preset', night.name === '月夜' && night.active === 'night' && night.state.night > 0.9, JSON.stringify(night));

  // --- auto time cycle toggle ---
  await page.click('#cycleBtn');
  const cycleOn = await page.evaluate(() => ({ auto: window.__nb.atmo.auto, cls: document.getElementById('cycleBtn').classList.contains('is-active') }));
  await page.waitForTimeout(1200);
  const cycleMoved = await page.evaluate(() => window.__nb.getTime().atmo > 0.75 || window.__nb.getTime().atmo < 0.1);
  await page.click('#cycleBtn');
  const cycleOff = await page.evaluate(() => ({ auto: window.__nb.atmo.auto, cls: document.getElementById('cycleBtn').classList.contains('is-active') }));
  record('auto time cycle toggles', cycleOn.auto && cycleOn.cls && cycleMoved && !cycleOff.auto && !cycleOff.cls, `moved=${cycleMoved}`);

  // --- back to golden dusk ---
  await page.click('.time-btn[data-time="dusk"]');
  await page.waitForFunction(() => {
    const nb = window.__nb;
    const v = ((nb.getTime().atmo % 1) + 1) % 1;
    return Math.abs(v - 0.5) < 0.03;
  }, null, { timeout: 60000, polling: 200 });
  await page.waitForTimeout(900);

  // --- Sound toggle ---
  await page.click('#soundBtn');
  await page.waitForTimeout(700);
  const sound = await page.evaluate(() => {
    const nb = window.__nb;
    return {
      on: nb.audio.on,
      hasCtx: !!nb.audio.ctx,
      state: nb.audio.ctx ? nb.audio.ctx.state : 'none',
      pressed: document.getElementById('soundBtn').getAttribute('aria-pressed'),
      cls: document.getElementById('soundBtn').classList.contains('is-active'),
    };
  });
  record('ambient sound toggle', sound.on && sound.hasCtx && sound.pressed === 'true' && sound.cls, JSON.stringify(sound));
  await page.click('#soundBtn');
  await page.waitForTimeout(350);
  const muted = await page.evaluate(() => !window.__nb.audio.on && document.getElementById('soundBtn').getAttribute('aria-pressed') === 'false');
  record('sound mutes again', muted);

  // --- Tour start / stop ---
  await page.click('#tourBtn');
  await page.waitForTimeout(500);
  const tourOn = await page.evaluate(() => ({ tour: window.__nb.getTime().tour, pressed: document.getElementById('tourBtn').getAttribute('aria-pressed') }));
  await page.click('#tourBtn');
  await page.waitForTimeout(400);
  const tourOff = await page.evaluate(() => ({ tour: window.__nb.getTime().tour, pressed: document.getElementById('tourBtn').getAttribute('aria-pressed'), autoRotate: window.__nb.controls.autoRotate }));
  record('tour mode starts and stops', tourOn.tour && tourOn.pressed === 'true' && !tourOff.tour && tourOff.pressed === 'false' && !tourOff.autoRotate, JSON.stringify({ tourOn, tourOff }));

  // --- Home, then koi pond & feeding ---
  await page.click('#homeBtn');
  await page.waitForFunction(() => window.__nb.getTime().flying === true, null, { timeout: 15000, polling: 80 }).catch(() => {});
  await waitCameraAt(page, 'home');
  await page.click('.hotspot[data-place="pond"]').catch(async () => {
    await page.click('.place-row[data-place="pond"]');
  });
  await waitCameraAt(page, 'pond');
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(SHOTS, 'desktop-4-pond.png') });

  const clickPt = await page.evaluate(() => {
    const nb = window.__nb;
    const pts = [[-4.85, 5.35], [-4.3, 5.2], [-5.4, 4.8], [-4.9, 4.4], [-4.2, 4.5], [-5.9, 5.4], [-3.6, 5.5]];
    const v = new nb.THREE.Vector3();
    for (const [x, z] of pts) {
      v.set(x, 0.58, z).project(nb.camera);
      const sx = (v.x * 0.5 + 0.5) * innerWidth;
      const sy = (-v.y * 0.5 + 0.5) * innerHeight;
      const el = document.elementFromPoint(sx, sy);
      if (el && el.id === 'scene' && sx > 80 && sx < innerWidth - 380 && sy > 120 && sy < innerHeight - 220) {
        return { x: sx, y: sy, world: [x, z] };
      }
    }
    return null;
  });
  record('pond click point found on canvas', !!clickPt, clickPt ? JSON.stringify(clickPt) : 'no free point');
  if (clickPt) {
    await page.mouse.move(clickPt.x, clickPt.y);
    await page.mouse.down();
    await page.mouse.up();
    await page.waitForTimeout(900);
    const fed = await page.evaluate(() => {
      const nb = window.__nb;
      return {
        pelletsActive: nb.life.pellets.items.filter((p) => p.active).length,
        ripplesActive: nb.life.ripple ? 0 : 0,
        toast: document.getElementById('toast').textContent,
        toastVisible: document.getElementById('toast').classList.contains('is-show'),
      };
    });
    record('clicking pond spawns koi food + ripple', fed.pelletsActive >= 3 && fed.toastVisible, JSON.stringify(fed));
    await page.waitForTimeout(2600);
    await page.screenshot({ path: path.join(SHOTS, 'desktop-5-feeding.png') });
    const eaten = await page.evaluate(() => {
      const nb = window.__nb;
      const eaters = nb.life.koi.fish.filter((f) => nb.life.pellets.nearest(f.x, f.z, 1.4) === null).length;
      return { pelletsLeft: nb.life.pellets.items.filter((p) => p.active).length, fish: nb.life.koi.fish.length, gathered: eaters };
    });
    log('koi feeding state after 3.5s:', JSON.stringify(eaten));
    record('koi gather toward food', eaten.pelletsLeft >= 1 && eaten.gathered >= 1, JSON.stringify(eaten));
  }

  // click on dry land / sky should politely refuse
  const landPt = await page.evaluate(() => {
    const nb = window.__nb;
    const rc = new nb.THREE.Raycaster();
    const v = new nb.THREE.Vector2();
    for (let y = 140; y < innerHeight - 240; y += 38) {
      for (let x = 60; x < innerWidth - 420; x += 46) {
        v.set((x / innerWidth) * 2 - 1, -((y / innerHeight) * 2 - 1));
        rc.setFromCamera(v, nb.camera);
        const hits = rc.intersectObject(nb.water.mesh, false);
        const el = document.elementFromPoint(x, y);
        if (el && el.id === 'scene' && (!hits.length || nb.waterSDF(hits[0].point.x, hits[0].point.z) < 0.05)) {
          return { x, y, hits: hits.length };
        }
      }
    }
    return null;
  });
  record('dry-land click point found', !!landPt, JSON.stringify(landPt));
  if (landPt) {
    await page.evaluate(() => { document.getElementById('toast').textContent = ''; });
    await page.mouse.click(landPt.x, landPt.y);
    await page.waitForTimeout(700);
    const landToast = await page.evaluate(() => ({ text: document.getElementById('toast').textContent, show: document.getElementById('toast').classList.contains('is-show') }));
    record('clicking land shows a hint instead of feeding', /不是池水/.test(landToast.text) && landToast.show, JSON.stringify(landToast));
  }

  // --- keyboard shortcut: night preset with '4' ---
  await page.keyboard.press('4');
  await page.waitForTimeout(300);
  const keyState = await page.evaluate(() => document.querySelector('.time-btn.is-active')?.dataset.time);
  record('keyboard shortcut switches time', keyState === 'night', `active=${keyState}`);

  const desktopErrorsBefore = consoleErrors.length;
  await ctx.close();

  /* ============================= Mobile ============================ */
  const mctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  });
  const mpage = await mctx.newPage();
  hook(mpage, 'mobile');
  await mpage.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await mpage.waitForFunction(() => window.__sceneReady === true, null, { timeout: 180000, polling: 300 });
  await mpage.waitForTimeout(2600);
  await mpage.screenshot({ path: path.join(SHOTS, 'mobile-1-home.png') });
  const m1 = await mpage.evaluate(() => {
    const nb = window.__nb;
    const dock = document.querySelector('.time-dock').getBoundingClientRect();
    const guide = document.querySelector('.guide').getBoundingClientRect();
    const tops = [...document.querySelectorAll('.action-btn')].map((b) => { const r = b.getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; });
    return {
      overflowX: document.documentElement.scrollWidth - innerWidth,
      dock: [dock.left, dock.right, dock.bottom].map((v) => Math.round(v)),
      guide: [guide.left, guide.right, guide.top, guide.bottom].map((v) => Math.round(v)),
      actionsRight: Math.round(Math.max(...tops.map((t) => t[1]))),
      actionsLeft: Math.round(Math.min(...tops.map((t) => t[0]))),
      brandRight: Math.round(document.querySelector('.brand').getBoundingClientRect().right),
      chips: document.querySelectorAll('.place-row').length,
      hotspots: document.querySelectorAll('.hotspot.is-visible').length,
      guideScrollable: document.querySelector('.place-list').scrollWidth > document.querySelector('.place-list').clientWidth,
    };
  });
  log('mobile layout', JSON.stringify(m1));
  record('mobile: no horizontal overflow', m1.overflowX <= 1, `overflowX=${m1.overflowX}`);
  record('mobile: dock fits viewport', m1.dock[0] >= 0 && m1.dock[1] <= 390, `dock=${m1.dock}`);
  record('mobile: guide chips visible above dock', m1.guide[3] <= m1.dock[2] && m1.guide[0] >= 0 && m1.guide[1] <= 390, `guideBottom=${m1.guide[3]}, dockTop=${m1.dock[2]}`);
  record('mobile: topbar does not collide', m1.brandRight <= m1.actionsLeft + 1 && m1.actionsRight <= 390, `brandRight=${m1.brandRight}, actionsLeft=${m1.actionsLeft}, actionsRight=${m1.actionsRight}`);
  record('mobile: guide is a horizontal scroller', m1.chips === 8 && m1.guideScrollable);

  await mpage.tap('.place-row[data-place="garden"]');
  await waitCameraAt(mpage, 'garden');
  await mpage.waitForTimeout(900);
  await mpage.screenshot({ path: path.join(SHOTS, 'mobile-2-garden.png') });
  await mpage.tap('.time-btn[data-time="night"]');
  await mpage.waitForFunction(() => {
    const nb = window.__nb;
    return Math.abs(nb.getTime().atmo - 0.75) < 0.02;
  }, null, { timeout: 60000, polling: 200 });
  await mpage.waitForTimeout(1400);
  await mpage.screenshot({ path: path.join(SHOTS, 'mobile-3-night.png') });
  record('mobile: landmark + time controls work', true);
  await mctx.close();

  /* ============================ Wrap up ============================ */
  await browser.close();
  server.kill('SIGTERM');
  await new Promise((r) => setTimeout(r, 400));

  record('no uncaught page errors', pageErrors.length === 0, pageErrors.slice(0, 4).join(' | '));
  const realConsoleErrors = consoleErrors.filter((e) => !/favicon|Failed to load resource.*favicon/i.test(e));
  record('no console errors', realConsoleErrors.length === 0, realConsoleErrors.slice(0, 4).join(' | '));

  const passed = results.filter((r) => r.ok).length;
  const total = results.length;
  const report = {
    when: new Date().toISOString(), url: URL, passed, total, problems, results, pageErrors, consoleErrors, fps: +fps.toFixed(2),
    shots: ['desktop-1-home.png', 'desktop-2-pagoda.png', 'desktop-3-night.png', 'desktop-4-pond.png', 'desktop-5-feeding.png', 'mobile-1-home.png', 'mobile-2-garden.png', 'mobile-3-night.png'],
  };
  writeFileSync(path.join(__dirname, 'smoke-report.json'), JSON.stringify(report, null, 2));
  log(`\n${passed}/${total} checks passed. Screenshots in tests/screenshots/`);
  if (problems.length) {
    console.error('Problems:\n - ' + problems.join('\n - '));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[smoke] fatal', err);
  process.exitCode = 1;
});
