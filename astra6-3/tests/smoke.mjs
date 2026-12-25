import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  channel: process.env.CHROME_PATH ? undefined : 'chrome',
  args: ['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'],
})
try {
  const page = await browser.newPage({ viewport: { width: 1100, height: 740 }, reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.stack))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  const external = []
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) external.push(req.url())
  })
  const url = new URL('../index.html', import.meta.url).href
  await page.goto(url)
  await page.waitForSelector('#loading', { state: 'detached' })
  const check = async () => {
    const result = await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => {
            const canvas = document.querySelector('#world'),
              gl = canvas.getContext('webgl2')
            const bytes = new Uint8Array(80 * 80 * 4)
            gl.readPixels(
              gl.drawingBufferWidth / 2 - 40,
              gl.drawingBufferHeight / 2 - 40,
              80,
              80,
              gl.RGBA,
              gl.UNSIGNED_BYTE,
              bytes,
            )
            let v = 0
            for (let i = 0; i < bytes.length; i += 4) v += bytes[i] + bytes[i + 1] + bytes[i + 2]
            resolve({ brightness: v, error: gl.getError() })
          }),
        ),
    )
    assert.equal(result.error, 0)
    assert(result.brightness > 9000, 'Empty frame')
    return result.brightness
  }
  const click = (selector) => page.locator(selector).click({ force: true })
  const start = await check()
  assert.notEqual(await check(), start, 'The scene must move')
  console.log('Offline load, active WebGL, changing pixels OK')
  const needle = () => page.locator('#needle').evaluate((e) => e.style.transform)
  const initial = await needle()
  await page.mouse.move(530, 326)
  await page.mouse.down()
  await page.mouse.move(646, 338)
  await page.mouse.up()
  await check()
  assert.notEqual(await needle(), initial)
  await page.mouse.down({ button: 'right' })
  await page.mouse.move(750, 335)
  await page.mouse.up({ button: 'right' })
  await page.mouse.wheel(0, -420)
  await check()
  await page.waitForSelector('body.close', { state: 'attached' })
  await click('#compass')
  await check()
  console.log('Orbit, pan, zoom and reset OK')
  for (const name of ['sunset', 'night', 'day']) {
    await click('#lighting')
    await click('[data-light="' + name + '"]')
    assert.equal(await page.locator('#lighting use').first().getAttribute('href'), '#' + name)
    await check()
    if (name === 'night') {
      await page.mouse.click(235, 166)
      await check()
    }
  }
  console.log('Three lighting modes OK')
  for (let i = 1; i <= 4; i++) {
    await click('[data-view="' + i + '"]')
    await check()
    assert.equal(await page.locator('nav [aria-pressed="true"]').getAttribute('data-view'), String(i))
    if (i === 3) {
      await page.mouse.click(544, 379)
      await check()
    }
  }
  await click('#compass')
  await check()
  await page.mouse.click(552, 496)
  assert.equal(await page.locator('#toast').innerText(), 'Feeding the koi')
  console.log('Camera presets and water interaction OK')
  await click('#audio')
  await page.waitForSelector('#audio[aria-pressed="true"]')
  await click('#audio')
  await page.waitForSelector('#audio[aria-pressed="false"]')
  const [file] = await Promise.all([page.waitForEvent('download'), click('#camera')])
  const png = await readFile(await file.path())
  assert.equal(png.readUInt32BE(16), 1100)
  assert.equal(png.readUInt32BE(20), 740)
  assert(png.byteLength > 50000)
  console.log('Sound and PNG export OK')
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [920, 704],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height })
    await check()
    const overlap = await page.evaluate(() => {
      const elements = ['#tools', 'header', 'nav', '#moods', '#compass'].map((sel) =>
        document.querySelector(sel).getBoundingClientRect(),
      )
      return elements.some(
        (r, i) =>
          r.left < 0 ||
          r.right > innerWidth ||
          r.top < 0 ||
          r.bottom > innerHeight ||
          elements
            .slice(i + 1)
            .some((f) => r.x < f.right && r.right > f.x && r.y < f.bottom && r.bottom > f.y),
      )
    })
    assert(!overlap, 'Controls overlap at ' + width + 'x' + height)
  }
  assert.deepEqual(errors, [])
  assert.deepEqual(external, [])
  console.log('Responsive controls, no browser errors or remote requests')
} finally {
  await browser.close()
}
