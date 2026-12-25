// Exercises taps, follow, ride and festival; saves screenshots.
import { createRequire } from 'module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const W = +(process.argv[2] || 390), H = +(process.argv[3] || 844);
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: true, isMobile: W < 600 });
const logs = [];
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}\n${e.stack}`));
page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('Failed to load resource')) logs.push(m.text()); });
await page.goto(`file:///home/claude/miniature-world/dist/index.html?test=1&pr=1&h=17`);
await page.waitForFunction(() => window.__mcw && window.__mcw.ready(), null, { timeout: 240000 });
const shot = async (n) => page.screenshot({ path: `/home/claude/shots/m_${n}.png` });
// 1. Mobile hero layout
await page.evaluate(() => { window.__mcw.view('hero'); window.__mcw.frames(10); });
await shot('hero');
// 2. Feed koi in the pond, watch them gather
await page.evaluate(() => { window.__mcw.view('garden'); const c = window.__mcw.camera; c.position.set(-12.5, 4.2, 17.5); window.__mcw.controls.target.set(-14.3, 0, 13.2); window.__mcw.controls.update(); window.__mcw.feed(-14.0, 13.4); window.__mcw.frames(90); });
await shot('feed');
// 3. Tap a villager: find a walker on screen and tap it
const tapped = await page.evaluate(() => {
  const m = window.__mcw; m.view('lake'); m.frames(2);
  const ppl = m.scene.children.find((o) => o.isInstancedMesh && o.userData.people)?.userData.people;
  const cam = m.camera; const v = new (cam.position.constructor)();
  for (const p of ppl.list) { v.set(p.x, p.y + 0.3 * p.scale, p.z).project(cam); if (Math.abs(v.x) < 0.8 && v.y > -0.3 && v.y < 0.8 && v.z < 1) { const x = (v.x + 1) / 2 * innerWidth, y = (1 - v.y) / 2 * innerHeight; m.tap(x, y); if (!document.getElementById('card').hidden) return [p.name.join(' '), x, y]; } }
  return null;
});
await page.evaluate(() => window.__mcw.frames(2));
await shot('card');
console.log('tapped', tapped, await page.evaluate(() => document.getElementById('card').hidden ? 'card hidden' : document.getElementById('cardDesc').textContent));
// 4. Follow a villager
await page.evaluate(() => { window.__mcw.follow(3); window.__mcw.frames(120); });
await shot('follow');
// 5. Ride a sampan
await page.evaluate(() => { window.__mcw.ride(); window.__mcw.frames(150); });
await shot('ride');
// 6. Festival at night
await page.evaluate(() => { const m = window.__mcw; m.setTime(21.5); document.getElementById('cardClose').click(); m.ride(); m.ride(); m.ride(); m.view('hero'); m.festival(); m.frames(70); });
await shot('festival');
console.log(logs.join('\n') || 'no errors');
await browser.close();
