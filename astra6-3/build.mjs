import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'

const read = (path) => readFile(path, 'utf8')
const [shell, style, license, bundle] = await Promise.all([
  read('src/shell.html'),
  read('src/style.css'),
  read('node_modules/three/LICENSE'),
  build({
    entryPoints: ['src/main.js'],
    bundle: true,
    minify: true,
    legalComments: 'none',
    target: 'es2020',
    write: false,
  }),
])
const html = shell
  .replace('/* style */', () => style)
  .replace('/* app */', () => bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script'))
  .replace('</head>', () => '<!--\n' + license + '\n-->\n</head>')
await writeFile('index.html', html)
