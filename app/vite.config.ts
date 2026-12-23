import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Source lives in /app; the build writes index.html + assets/ to the repo root,
// which is what GitHub Pages serves for princy2352.github.io.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: { outDir: '..', emptyOutDir: false, assetsDir: 'assets' },
});
