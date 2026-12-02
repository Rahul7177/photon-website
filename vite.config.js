import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

// Keep compiled CSS inline in <head> on production builds for zero render-blocking CSS round-trips
function inlineCssPlugin() {
  return {
    name: 'inline-css',
    enforce: 'post',
    generateBundle(_options, bundle) {
      let cssCode = '';
      const cssFiles = [];
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (fileName.endsWith('.css') && chunk.type === 'asset') {
          cssCode += typeof chunk.source === 'string' ? chunk.source : chunk.source.toString();
          cssFiles.push(fileName);
        }
      }
      if (!cssCode) return;
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (fileName.endsWith('.html') && chunk.type === 'asset') {
          let html = typeof chunk.source === 'string' ? chunk.source : chunk.source.toString();
          html = html.replace(
            /<link rel="stylesheet"[^>]*href="[^"]*\.css"[^>]*>/g,
            () => `<style>${cssCode.trim()}</style>`
          );
          chunk.source = html;
        }
      }
      for (const cssFile of cssFiles) {
        delete bundle[cssFile];
      }
    },
  };
}

export default defineConfig({
  plugins: [inlineCssPlugin()],
  build: {
    cssMinify: true,
    minify: 'esbuild',
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        docs: resolve(__dirname, 'docs/index.html'),
      },
    },
  },
});
