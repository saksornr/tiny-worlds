import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { extname, resolve, sep } from 'node:path'
const root = fileURLToPath(new URL('.', import.meta.url))
const flag = process.argv.indexOf('--port')
const port = Number(flag >= 0 ? process.argv[flag + 1] : process.env.PORT) || 3000
const types = {
  '.js': 'text/javascript',
  '.html': 'text/html',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
}
const app = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    const file = resolve(root, '.' + (url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname)))
    if (
      !file.startsWith(root) ||
      file
        .slice(root.length)
        .split(sep)
        .some((s) => s.startsWith('.')) ||
      !types[extname(file)]
    )
      throw Error()
    const body = await readFile(file)
    res.writeHead(200, { 'content-type': types[extname(file)], 'cache-control': 'no-cache' })
    res.end(body)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
})
app.listen(port, '127.0.0.1', () => console.log('The Miniature American City · http://127.0.0.1:' + port))
