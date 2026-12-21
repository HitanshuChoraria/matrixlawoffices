import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Zero-dependency Vite plugin to optimize FCP/LCP:
 * 1. Inlines the small entry CSS bundle directly into <style> (zero render-blocking CSS requests).
 * 2. Preloads the responsive LCP hero image in <head> so mobile fetches the 57KB image in parallel with JS.
 */
function performanceBoostPlugin() {
  return {
    name: 'matrix-performance-boost',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx?.bundle) return html;

        let out = html;
        const preloadTags = [];

        for (const [fileName, chunk] of Object.entries(ctx.bundle)) {
          if (chunk.type === 'asset' && /^assets\/luxury_firm_mobile-.*\.jpg$/i.test(fileName)) {
            preloadTags.push(
              `  <link rel="preload" as="image" href="/${fileName}" media="(max-width: 768px)" fetchpriority="high" />`
            );
          } else if (chunk.type === 'asset' && /^assets\/luxury_firm-.*\.png$/i.test(fileName)) {
            preloadTags.push(
              `  <link rel="preload" as="image" href="/${fileName}" media="(min-width: 769px)" fetchpriority="high" />`
            );
          }

          if (chunk.type === 'asset' && /^assets\/index-.*\.css$/i.test(fileName)) {
            const cssSource = typeof chunk.source === 'string'
              ? chunk.source
              : Buffer.from(chunk.source).toString('utf8');
            const linkRegex = new RegExp(
              `<link[^>]+href="/${fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`,
              'i'
            );
            if (linkRegex.test(out)) {
              out = out.replace(linkRegex, `<style>${cssSource}</style>`);
            }
          }
        }

        if (preloadTags.length > 0) {
          out = out.replace('</head>', `${preloadTags.join('\n')}\n</head>`);
        }

        return out;
      },
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), performanceBoostPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
});
