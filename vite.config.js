import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        socola: path.resolve(import.meta.dirname, 'san-pham/brownie-chuoi-socola/index.html'),
        truyenThong: path.resolve(import.meta.dirname, 'san-pham/brownie-chuoi-truyen-thong/index.html'),
        matcha: path.resolve(import.meta.dirname, 'san-pham/brownie-chuoi-matcha/index.html'),
      },
    },
  },
});
