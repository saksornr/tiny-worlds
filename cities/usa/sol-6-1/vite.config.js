import { defineConfig } from 'vite';
export default defineConfig({
  build: {
    // Keep Three.js internals together: its core and renderer share initialization state.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/')) return 'three-vendor';
        }
      }
    }
  }
});
