import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Retain the font and Three.js license notices in the portable edition.
const notices = ['three', '@fontsource/fraunces', '@fontsource-variable/dm-sans', '@fontsource/noto-sans-sc']
  .map((pkg) => readFileSync(new URL('./node_modules/' + pkg + '/LICENSE', import.meta.url), 'utf8'))
  .join('\n\n')

export default defineConfig({
  plugins: [
    viteSingleFile(),
    {
      name: 'license-notices',
      transformIndexHtml: {
        order: 'post',
        handler: (html) => html.replace('</body>', () => '<!--\n' + notices + '\n-->\n</body>'),
      },
    },
  ],
  build: { target: 'es2022' },
})
