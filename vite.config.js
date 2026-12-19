import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

function injectSwPrecache() {
  return {
    name: 'inject-sw-precache',
    apply: 'build',
    closeBundle() {
      const distDir = resolve(import.meta.dirname, 'dist');
      const swPath = resolve(distDir, 'sw.js');
      const assetsDir = resolve(distDir, 'assets');
      let assetFiles = [];
      try {
        assetFiles = readdirSync(assetsDir)
          .filter((f) => !f.endsWith('.map'))
          .map((f) => `./assets/${f}`);
      } catch {
        assetFiles = [];
      }

      const baseFiles = [
        './',
        './index.html',
        './manifest.webmanifest',
        './apple-touch-icon.png',
        './icon-192.png',
        './icon-512.png',
        './icon-maskable-512.png',
        './app-icon.svg',
      ];
      // Exclude admin/boss Firebase-heavy assets from pilgrim app eager precache
      const pilgrimAssets = assetFiles.filter(
        (f) => !f.includes('boss-') && !f.includes('admin-') && !f.includes('firebase-')
      );
      const uniqueList = [...new Set([...baseFiles, ...pilgrimAssets])];
      const swContent = readFileSync(swPath, 'utf-8');
      const versionHash = Date.now().toString(36);
      const updated = swContent
        .replace(/'hajj-program-v2'/, `'hajj-program-${versionHash}'`)
        .replace(/\/\*__PRECACHE_ASSETS__\*\/ \[.*?\]/, JSON.stringify(uniqueList));
      writeFileSync(swPath, updated, 'utf-8');
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), injectSwPrecache()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        boss: resolve(import.meta.dirname, 'boss.html'),
        admin: resolve(import.meta.dirname, 'admin.html'),
      },
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'firebase-vendor',
              test: /node_modules[\\/](firebase|@firebase)/,
            },
          ],
        },
      },
    },
  },
});
