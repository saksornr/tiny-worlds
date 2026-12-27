import {defineConfig} from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {output: {manualChunks: {three: ['three']}}},
    // Three.js is a self-contained local engine; keep the app and engine separately cached.
    chunkSizeWarningLimit: 600,
  },
});
