import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        boss: resolve(import.meta.dirname, 'boss.html'),
        admin: resolve(import.meta.dirname, 'admin.html'),
      },
    },
  },
});
