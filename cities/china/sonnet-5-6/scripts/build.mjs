// Bundles src/ into dist/app.js (a classic script, so index.html also works straight from disk).
import * as esbuild from 'esbuild';
import { fileURLToPath } from 'node:url';

export const options = {
  absWorkingDir: fileURLToPath(new URL('..', import.meta.url)),
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  outfile: 'dist/app.js',
  minify: true,
  target: 'es2020',
  charset: 'utf8',
  legalComments: 'eof',
  logLevel: 'info',
};

if (process.argv[1] === fileURLToPath(import.meta.url)) await esbuild.build(options);
