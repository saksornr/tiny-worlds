#!/usr/bin/env node
// Publish one model's build to the gallery.
//   node tools/add-model.mjs <folder> --name "Model 1.0" [--logo claude] [--via "Claude Code"]
//        [--effort xhigh] [--minutes 58] [--note "..."] [--id slug] [--click "css selector"]
//        [--set usa|china --city "San Francisco"] [--wait 9] [--still] [--static] [--unfinished] [--poster-only]
// The model's own folder is never modified. Running it again for the same id updates the entry.
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, readFileSync, writeFileSync, mkdirSync, statSync, createReadStream } from 'node:fs';
import { resolve, join, extname, relative, basename, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { parseArgs } from 'node:util';

const tools = fileURLToPath(new URL('.', import.meta.url));
const root = resolve(tools, '..');
const { values: o, positionals } = parseArgs({ allowPositionals: true, options: {
  name: { type: 'string' }, logo: { type: 'string' }, via: { type: 'string' }, effort: { type: 'string' },
  minutes: { type: 'string' }, note: { type: 'string' }, id: { type: 'string' }, click: { type: 'string' },
  set: { type: 'string' }, city: { type: 'string' },
  wait: { type: 'string', default: '9' }, static: { type: 'boolean' }, still: { type: 'boolean' }, unfinished: { type: 'boolean' },
  'poster-only': { type: 'boolean' }, 'regen-posters': { type: 'boolean' } } });
const fail = m => { console.error('✗ ' + m); process.exit(1); };
const manifestPath = join(root, 'models.json');
const load = () => existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : { models: [] };

if (o['regen-posters']) {
  const manifest = load();
  for (const m of manifest.models) {
    if (!m.poster) continue;
    const src = join(root, m.poster);
    if (!existsSync(src)) fail(`Missing poster: ${m.poster}`);
    m.blur = await makeVariants(src, m.id, m.set);
    console.log(`✓ generated poster variants for ${m.id}`);
  }
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
  process.exit(0);
}

if (!positionals[0]) fail('Give the folder that holds the build, e.g. node tools/add-model.mjs my-model --name "My Model"');
const dir = resolve(root, positionals[0]);
if (!existsSync(dir)) fail(`No such folder: ${dir}`);
if (dir !== root && !dir.startsWith(root + sep)) fail('The build has to live inside this project folder.');

const id = o.id ?? basename(dir).toLowerCase().replace(/[^a-z0-9]+/g, '-');
const old = load().models.find(m => m.id === id) ?? {};
if (o.set && !['usa', 'china'].includes(o.set)) fail('--set is usa or china. Leave it out for the garden prompt.');
const name = o.name ?? old.name ?? fail('--name is required for a new model.');
if (o.logo && !existsSync(join(root, 'gallery/logos', o.logo + '.svg'))) fail(`gallery/logos/${o.logo}.svg does not exist. Add the SVG first.`);

const entry = { ...old, id, name };
for (const k of ['set', 'city', 'logo', 'via', 'effort', 'note']) if (o[k] !== undefined) entry[k] = o[k];
if (o.minutes !== undefined) entry.minutes = Number(o.minutes);

if (o.unfinished) { delete entry.src; delete entry.poster; delete entry.blur; entry.unfinished = true; }
else {
  delete entry.unfinished;
  if (!o['poster-only']) entry.src = publish();
  await poster();
}
const manifest = load(); // read last, so parallel runs keep each other's entries
const at = manifest.models.findIndex(m => m.id === id);
if (at < 0) manifest.models.push(entry); else manifest.models[at] = entry;
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(`✓ ${name} is in the gallery (${id})`);

function publish() {
  const page = join(dir, 'index.html');
  if (!existsSync(page)) fail(`${page} is missing.`);
  // Pages that load from the server root, npm or TypeScript need compiling; the rest are served as they are.
  const html = readFileSync(page, 'utf8');
  const needsBuild = !o.static && (/(?:src|href)=["']\/(?!\/)|\/node_modules\/|\.tsx?["']/.test(html) || existsSync(join(dir, 'node_modules')));
  if (!needsBuild) return relative(root, page).split(sep).join('/');
  // No installed dependencies, but the model shipped a finished dist that runs from any path: use that.
  const dist = join(dir, 'dist/index.html');
  if (!existsSync(join(dir, 'node_modules')) && existsSync(dist) && !/(?:src|href)=["']\/(?!\/)/.test(readFileSync(dist, 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, t => t.slice(0, t.indexOf('>') + 1))))
    return relative(root, dist).split(sep).join('/');
  const local = join(dir, 'node_modules/vite/bin/vite.js');
  const vite = existsSync(local) ? local : join(tools, 'node_modules/vite/bin/vite.js');
  const out = join(root, 'worlds', id);
  const r = spawnSync(process.execPath, [vite, 'build', '--base', './', '--outDir', out, '--emptyOutDir', '--logLevel', 'warn'], { cwd: dir, stdio: 'inherit' });
  if (r.status) fail('The build failed; the gallery was not changed.');
  return `worlds/${id}/index.html`;
}

async function poster() {
  const { chromium } = await import('playwright-core');
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
  const server = createServer((q, s) => {
    const f = resolve(root, '.' + decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (!f.startsWith(root + sep) || !existsSync(f) || !statSync(f).isFile()) return s.writeHead(404).end();
    s.writeHead(200, { 'content-type': types[extname(f)] ?? 'application/octet-stream' }); createReadStream(f).pipe(s);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  // Optional folder of shared libraries, for machines where Chromium's system packages are not installed.
  const libs = join(tools, 'browser-libs');
  const env = existsSync(libs) ? { ...process.env, LD_LIBRARY_PATH: [libs, process.env.LD_LIBRARY_PATH].filter(Boolean).join(':') } : { ...process.env };
  // Same idea for fonts, so Chinese text in the worlds is drawn in the picture.
  const fonts = join(tools, 'browser-fonts');
  if (existsSync(fonts)) {
    const conf = join(tmpdir(), `gallery-fonts-${process.pid}.conf`);
    writeFileSync(conf, `<?xml version="1.0"?><fontconfig><include ignore_missing="yes">/etc/fonts/fonts.conf</include><dir>${fonts}</dir></fontconfig>`);
    env.FONTCONFIG_FILE = conf;
  }
  const browser = await chromium.launch({ env, args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', ...(process.env.GALLERY_CHROME_ARGS?.split(' ') ?? [])] });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: o.still ? 'reduce' : 'no-preference' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => m.type() === 'error' && errors.push(m.text()));
    await page.goto(`http://127.0.0.1:${server.address().port}/${entry.src}`, { waitUntil: 'load', timeout: 90000 });
    await page.waitForTimeout(Number(o.wait) * 1000);
    if (o.click) { await page.locator(o.click).first().click({ timeout: 60000, force: true }); await page.waitForTimeout(Number(o.wait) * 1000); }
    mkdirSync(join(root, 'gallery/posters'), { recursive: true });
    entry.poster = `gallery/posters/${id}.jpg`;
    await page.screenshot({ path: join(root, entry.poster), type: 'jpeg', quality: 84, timeout: 120000 });
    entry.blur = await makeVariants(join(root, entry.poster), id, entry.set);
    if (errors.length) console.warn(`! ${name} logged browser errors:\n  ` + [...new Set(errors)].slice(0, 5).join('\n  '));
  } finally { await browser.close(); server.close(); }
}

// Generate responsive AVIF/WebP posters, a tiny wallpaper image, and an inline blur placeholder.
async function makeVariants(src, id, set) {
  const { default: sharp } = await import('sharp');
  const out = join(root, 'gallery/posters');
  mkdirSync(out, { recursive: true });
  const base = join(out, id);
  await sharp(src).resize(120, 75, { fit: 'cover' }).webp({ quality: 55, effort: 4 }).toFile(`${base}-wall.webp`);
  // Home icon: a square from the middle of the picture, where the world is.
  // The city sets hold fewer models, so their icons are shown larger.
  const icon = set ? 360 : 192;
  const { width, height } = await sharp(src).metadata(), side = Math.round(height * .7);
  await sharp(src).extract({ left: Math.round((width - side) * .55), top: Math.round((height - side) * .48), width: side, height: side })
    .resize(icon, icon).webp({ quality: 58, effort: 6 }).toFile(`${base}-icon.webp`);
  for (const w of [480, 960, 1280]) {
    const h = Math.round(w * 800 / 1280);
    await Promise.all([
      sharp(src).resize(w, h, { fit: 'cover', withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(`${base}-${w}.webp`),
      sharp(src).resize(w, h, { fit: 'cover', withoutEnlargement: true }).avif({ quality: 52, effort: 2 }).toFile(`${base}-${w}.avif`),
    ]);
  }
  const blur = await sharp(src).resize(24, 15, { fit: 'cover' }).webp({ quality: 40, effort: 4 }).toBuffer();
  return `data:image/webp;base64,${blur.toString('base64')}`;
}
