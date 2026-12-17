import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        vani: path.resolve(import.meta.dirname, 'san-pham/banh-protein-chuoi-vani/index.html'),
        socola: path.resolve(import.meta.dirname, 'san-pham/banh-protein-chuoi-socola/index.html'),
        matcha: path.resolve(import.meta.dirname, 'san-pham/banh-protein-chuoi-matcha/index.html'),
        lienHe: path.resolve(import.meta.dirname, 'lien-he/index.html'),
      },
    },
  },
});
