// Renders views of the built page in headless Chrome and saves screenshots.
// usage: node tools/shot.mjs "<views>" [hour] [w] [h] [extraQuery]
import { createRequire } from 'module';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const views = (process.argv[2] || 'hero').split(',');
const hour = process.argv[3] || '17';
const W = +(process.argv[4] || 1280), H = +(process.argv[5] || 720);
const extra = process.argv[6] || '';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const logs = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) logs.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}\n${e.stack}`));
const t0 = Date.now();
await page.goto(`file:///home/claude/miniature-world/dist/index.html?test=1&pr=1&h=${hour}${extra}`);
try { await page.waitForFunction(() => window.__mcw && window.__mcw.ready(), null, { timeout: 240000 }); }
catch (e) { console.log('NOT READY', e.message); }
console.log('ready in', (Date.now() - t0) / 1000, 's');
for (const v of views) {
  const [name, frames] = v.split(':');
  const t1 = Date.now();
  const info = await page.evaluate(([n, f]) => { window.__mcw.view(n); window.__mcw.frames(+(f || 30), 1 / 30); return window.__mcw.info(); }, [name, frames]);
  await page.screenshot({ path: `/home/claude/shots/${name}_${hour}.png` });
  console.log(name, JSON.stringify(info), (Date.now() - t1) / 1000, 's');
}
console.log(logs.slice(0, 30).join('\n'));
await browser.close();
