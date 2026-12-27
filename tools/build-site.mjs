// Dependency-free production build. Only the gallery and playable artifacts ship.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const out = resolve('gallery-dist');
rmSync(out, {recursive:true, force:true});
mkdirSync(out);
const copy = (file, dest = file) => cpSync(file, join(out, dest), {
  recursive:true,
  filter: path => !/(^|\/)(node_modules|\.git|\.cache|\.env[^/]*)($|\/)|\.map$/.test(path)
});
for (const path of [
  'index.html', 'style.css', 'models.json', 'prompt.txt', 'prompt-usa.txt', 'prompt-china.txt',
  'LICENSE', 'gallery', 'fonts', 'runs', 'nanbeige', 'astra', 'astra6-3/index.html',
  'sonnet5-6/dist', 'opus5-6/index.html', 'opus5-6/src', 'opus5-6/fonts', 'opus5-6/vendor'
]) copy(path);

const {models} = JSON.parse(readFileSync('models.json'));
for (const model of models) {
  if (!model.src) continue;
  if (model.src.startsWith('worlds/')) {
    const dir = model.src.split('/').slice(0, 2).join('/');
    if (dir === 'worlds/flint-v1-1') {
      // This garden uses only OrbitControls from the entire Three.js examples tree.
      for (const name of ['index.html','src','vendor/three/build','vendor/three/examples/jsm/controls/OrbitControls.js'])
        copy(join(dir,name));
    } else copy(dir);
  }
  for (const {src} of [model, ...(model.versions ?? [])]) {
    if (src && !existsSync(join(out,src))) throw Error('Missing playable build: ' + src);
  }
}

// Same variable font and weights, with the glyphs used by this fixed submission.
copy('tools/chongqing-subset.ttf', 'worlds/china-grok-4-7/fonts/NotoSerifSC.ttf');
copy('tools/chongqing-OFL.txt', 'worlds/china-grok-4-7/fonts/OFL.txt');
const files = () => readdirSync(out, {recursive:true}).map(p => join(out,p));
const fallback = new Set();
for (const path of files()) {
  if (path.endsWith('.css')) {
    const css = readFileSync(path, 'utf8');
    // Drop a WOFF fallback only when its WOFF2 sibling is present.
    const compact = css.replace(/(url\(([^)]+\.woff2)\)\s*format\("woff2"\)),\s*url\(([^)]+\.woff)\)\s*format\("woff"\)/g,
      (all, primary, modern, legacy) => {
        const old = resolve(dirname(path), legacy);
        if (!old.startsWith(out + '/') || !existsSync(resolve(dirname(path), modern))) return all;
        fallback.add(old);
        return primary;
      });
    if (compact !== css) writeFileSync(path, compact);
  } else if (path.endsWith('.js')) {
    const js = readFileSync(path, 'utf8');
    const compact = js.replace(/^\/\/# sourceMappingURL=\S+\.map\s*$/gm,'');
    if (compact !== js) writeFileSync(path, compact);
  }
}
for (const path of fallback) rmSync(path);
let bytes = 0;
for (const path of files()) {
  const stat = statSync(path);
  if (stat.isFile()) bytes += stat.size;
}
console.log('Gallery output:', (bytes / 1e6).toFixed(2), 'MB;', fallback.size, 'redundant fonts omitted');
