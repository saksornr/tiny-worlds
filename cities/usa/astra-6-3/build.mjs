import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'

// Produce one portable file. Source modules stay readable for local development.
async function bundle(entry) {
  const { outputFiles } = await build({
    entryPoints: [entry],
    bundle: true,
    minify: true,
    target: 'es2020',
    write: false,
    loader: { '.woff2': 'dataurl' },
    legalComments: 'none',
  })
  return outputFiles[0].text
}

const [html, js, css, icon] = await Promise.all([
  readFile('index.html', 'utf8'),
  bundle('main.js'),
  bundle('style.css'),
  readFile('icon.svg', 'base64'),
])
const credits = await Promise.all(
  ['three', '@fontsource-variable/dm-sans', '@fontsource-variable/fraunces'].map(async (pkg) => {
    const license = await readFile('node_modules/' + pkg + '/LICENSE', 'utf8')
    return pkg + '\n' + license
  }),
)
const page = html
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + css + '</style>')
  .replace('href="icon.svg"', 'href="data:image/svg+xml;base64,' + icon + '"')
  .replace(/<script type="importmap">[\s\S]*?<\/script>/, '')
  .replace(/<script type="module" src="\.\/main\.js"><\/script>/, () => '<script>' + js + '</script>')
  .replace('</body>', () => '<script type="text/plain" id="licenses">' + credits.join('\n\n') + '</script>\n</body>')
if (page.includes('src="./main.js"') || page.includes('href="style.css"') || page.includes('type="importmap"'))
  throw Error('Bundle is incomplete')
await writeFile('San-Francisco.html', page)
