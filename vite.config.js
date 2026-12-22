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
        tinhDam: path.resolve(import.meta.dirname, 'tinh-dam/index.html'),
        blogIndex: path.resolve(import.meta.dirname, 'goc-dinh-duong/index.html'),
        blog3h: path.resolve(import.meta.dirname, 'goc-dinh-duong/an-vat-3-gio-chieu-khong-beo/index.html'),
        blogGym: path.resolve(import.meta.dirname, 'goc-dinh-duong/an-gi-truoc-va-sau-khi-tap-gym/index.html'),
        blogCalo: path.resolve(import.meta.dirname, 'goc-dinh-duong/banh-chuoi-yen-mach-bao-nhieu-calo/index.html'),
      },
    },
  },
});
