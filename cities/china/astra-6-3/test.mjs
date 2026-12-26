import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

// Prefer a project-local Playwright installation when present.
const browsers = resolve('.local/browsers')
if (existsSync(browsers)) process.env.PLAYWRIGHT_BROWSERS_PATH ??= browsers
const libs = resolve('.local/libs/usr/lib/x86_64-linux-gnu')
if (process.platform === 'linux' && existsSync(libs)) {
  process.env.LD_LIBRARY_PATH = [libs, process.env.LD_LIBRARY_PATH].filter(Boolean).join(':')
}
const { chromium } = await import('playwright')

const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 640 }, offline: true })
  const problems = []
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text())
  })
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('request', (request) => {
    if (/^https?:/.test(request.url())) problems.push(request.url())
  })
  await page.goto(new URL('./dist/index.html', import.meta.url).href)
  await page.waitForFunction(() => document.querySelector('#loading').style.opacity === '0')
  const frame = () => page.screenshot({ clip: { x: 240, y: 130, width: 480, height: 390 } })
  const click = (selector) => page.locator(selector).click()
  const settle = async () => {
    await page.waitForTimeout(1400)
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
    )
  }
  await click('#play')
  const viewIcon = () => page.locator('#place span:first-child path').getAttribute('d')
  const initialIcon = await viewIcon()
  const still = await frame()
  assert.ok(still.length > 50000, 'A detailed model is visible')
  assert.ok(still.equals(await frame()), 'Pause holds the model still')
  await click('#play')
  await page.waitForTimeout(600)
  assert.ok(!still.equals(await frame()), 'Animation resumes')
  await click('#play')
  await click('#place')
  await click('#stops button:nth-child(2)')
  await settle()
  assert.equal(await page.locator('#label').textContent(), 'Hongyadong')
  assert.notEqual(await viewIcon(), initialIcon)
  assert.ok(!still.equals(await frame()), 'The landmark view changes the scene')
  await page.keyboard.press('3')
  await settle()
  assert.equal(await page.locator('body').getAttribute('data-time'), '2')
  await page.setViewportSize({ width: 390, height: 844 })
  await click('#home')
  await settle()
  assert.equal(await page.locator('#label').textContent(), 'City overview')
  await click('#prev')
  await settle()
  assert.equal(await page.locator('#label').textContent(), 'Hot pot on the pier')
  assert.deepEqual(problems, [])
  console.log('Offline WebGL, motion, lighting and camera checks passed.')
} finally {
  await browser.close()
}
