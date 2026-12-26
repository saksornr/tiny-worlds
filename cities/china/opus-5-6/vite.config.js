import { defineConfig } from 'vite';
// Relative base so the built folder can be served from anywhere.
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 1400, assetsInlineLimit: 0 } });
