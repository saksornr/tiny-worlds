// Move the inlined module script to the end of <body> so the loader paints
// before the ~800 KB of code has arrived.
import { readFileSync, writeFileSync } from 'fs';
const f = 'dist/index.html';
let html = readFileSync(f, 'utf8');
const m = html.match(/<script type="module" crossorigin>[\s\S]*?<\/script>/);
if (m) {
  html = html.replace(m[0], '');
  const i = html.lastIndexOf('</body>');
  html = html.slice(0, i) + m[0] + '\n' + html.slice(i);
  writeFileSync(f, html);
  console.log('postbuild: script moved to end of body');
}
