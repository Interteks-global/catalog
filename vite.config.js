import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset URLs, so one build runs from the domain root, from a
  // GitHub Pages project subpath (/catalog/), or from a folder of the
  // main site without being rebuilt.
  base: './',
  server: {
    port: 5173,
    strictPort: false,
    open: false,
  },
  build: {
    target: 'es2020',
    sourcemap: false,
  },
});
