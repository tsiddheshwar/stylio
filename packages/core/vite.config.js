import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        includePaths: [resolve(__dirname, '../../shared')]
      }
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssMinify: true,
    rollupOptions: {
      input: resolve(__dirname, 'src/index.scss'),
      output: {
        assetFileNames: 'core[extname]'
      }
    }
  }
});
