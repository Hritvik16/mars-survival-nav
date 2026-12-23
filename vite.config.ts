import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the build works from any folder (GitHub Pages serves it from a subpath).
  base: './',
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'three-vendor';
          }
        },
      },
    },
  },
});
