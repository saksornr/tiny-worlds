import { defineConfig } from 'vite';

export default defineConfig({
  server: { host: '0.0.0.0', port: 5186, strictPort: true },
  preview: { host: '0.0.0.0', port: 5187, strictPort: true },
  build: {
    // The self-contained Three.js renderer accounts for most of this offline bundle.
    chunkSizeWarningLimit: 700,
  },
});
