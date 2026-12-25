import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run dev` serves the project; `npm run build` produces dist/index.html,
// a single self-contained file that also opens straight from disk.
export default defineConfig({
  plugins: [viteSingleFile()],
  build: { target: 'es2020', assetsInlineLimit: 100000000, chunkSizeWarningLimit: 4000 },
  server: { host: true, port: 5173 },
});
