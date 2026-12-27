// Tiny static server for local use. `--watch` rebuilds when sources change.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.env.PORT) || 4827;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8' };
const allowed = /^(index\.html|styles\.css|dist[/\\]app\.js)$/;

if (process.argv.includes('--watch')) {
  const esbuild = await import('esbuild');
  const { options } = await import('./build.mjs');
  (await esbuild.context(options)).watch();
}

const server = createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const rel = normalize(path === '/' ? 'index.html' : path.slice(1));
  if (!allowed.test(rel.split(sep).join('/'))) {
    res.writeHead(404).end('Not found');
    return;
  }
  try {
    const body = await readFile(join(root, rel));
    res.writeHead(200, { 'content-type': types[extname(rel)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
  } catch {
    res.writeHead(404).end('Not found. Did you run "npm run build"?');
  }
});
server.on('error', (err) => {
  console.error(err.code === 'EADDRINUSE' ? `Port ${port} is busy. Try: PORT=8080 npm start (any free port)` : err.message);
  process.exit(1);
});
server.listen(port, '127.0.0.1', () => console.log(`\n  泉州 · Miniature Quanzhou is at  http://localhost:${port}\n`));
