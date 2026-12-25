// Packs the whole world into one HTML file that opens with a double click, no server needed.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const r = await build({
  entryPoints: ['src/main.js'], bundle: true, write: false, format: 'iife', target: 'es2020', charset: 'utf8', legalComments: 'inline',
  alias: { 'three/addons/controls/OrbitControls.js': './vendor/three/OrbitControls.js', three: './vendor/three/three.module.min.js' },
});
const js = r.outputFiles[0].text.replaceAll('</script', '<\\/script');
const css = readFileSync('src/style.css', 'utf8').replace(/url\(\.\.\/fonts\/([\w-]+\.woff2)\)/g, (_, f) => `url(data:font/woff2;base64,${readFileSync('fonts/' + f).toString('base64')})`);
const html = readFileSync('index.html', 'utf8')
  .replace(/<script type="importmap">[\s\S]*?<\/script>\n/, '')
  .replace('<link rel="stylesheet" href="./src/style.css">', () => `<style>\n${css}</style>`)
  .replace('<script type="module" src="./src/main.js"></script>', () => `<script>\n${js}</script>`);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/miniature-chinese-world.html', html);
console.log('dist/miniature-chinese-world.html', (html.length / 1024).toFixed(0) + ' KB');
