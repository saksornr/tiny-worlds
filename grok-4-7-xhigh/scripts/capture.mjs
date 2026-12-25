import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('screenshots');
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: '/home/mac_m2/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome',
  args: [
    '--use-gl=angle',
    '--use-angle=vulkan',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--disable-web-security',
    '--no-sandbox'
  ]
});

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
});

await page.goto('http://127.0.0.1:5188/', { waitUntil: 'networkidle', timeout: 30000 });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1800);
await page.screenshot({ path: path.join(outDir, '01-intro.png') });

await page.click('#enter');
await page.click('#cycle-btn');
await page.locator('#time-slider').fill('560');
await page.waitForTimeout(2200);
await page.screenshot({ path: path.join(outDir, '02-overview.png') });

const views = ['pavilion', 'pond', 'bridge', 'teahouse', 'nightwalk'];
for (const view of views) {
  await page.click(`button[data-view="${view}"]`);
  await page.waitForTimeout(1600);
  await page.screenshot({ path: path.join(outDir, `03-${view}.png`) });
}

await page.locator('#time-slider').fill('860');
await page.waitForTimeout(800);
await page.click('button[data-view="overview"]');
await page.waitForTimeout(1800);
await page.screenshot({ path: path.join(outDir, '04-night.png') });

const info = await page.evaluate(() => {
  const canvas = document.getElementById('scene');
  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
  return {
    width: canvas.width,
    height: canvas.height,
    webgl: !!gl,
    mood: document.getElementById('mood-label')?.textContent
  };
});

await browser.close();

const report = { errors, info };
fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exit(1);
