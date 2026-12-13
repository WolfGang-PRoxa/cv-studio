import { resolve } from 'node:path';
import { defineConfig } from 'electron-vite';
import react from '@vitejs/plugin-react';

import { scriptPlugin } from './scripts/cv-runtime-plugin.ts';

/**
 * Trois morceaux construits dans out/ :
 *  - main : processus principal (fenêtre, données, synchro, mises à jour), avec le script des CV
 *    exportés compilé à part (import `?script`) ;
 *  - preload : pont `window.studio`, en CommonJS (seul format accepté avec `sandbox: true`) ;
 *  - renderer : l'interface (React + Vite).
 */
export default defineConfig({
  main: {
    plugins: [scriptPlugin()],
    build: {
      rolldownOptions: { input: { index: resolve(__dirname, 'src/main/main.ts') } },
    },
  },
  preload: {
    build: {
      rolldownOptions: {
        input: { index: resolve(__dirname, 'src/preload/index.ts') },
        output: { format: 'cjs', entryFileNames: '[name].cjs' },
      },
    },
  },
  renderer: {
    root: resolve(__dirname, 'src/renderer'),
    plugins: [react()],
    build: {
      rolldownOptions: { input: { index: resolve(__dirname, 'src/renderer/index.html') } },
    },
  },
});
