import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    // es2022 enables top-level await (used to await the embedded CJK fonts
    // before drawing canvas sign textures).
    target: 'es2022',
  },
});
