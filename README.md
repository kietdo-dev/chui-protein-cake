# MỊN — Website Thương Hiệu Bánh Protein Nướng Thủ Công

Website thông tin thương hiệu **MỊN** (không bán hàng trực tuyến, tập trung vào minh bạch thành phần, dinh dưỡng và hệ thống điểm bán).

## Cấu trúc thư mục

```text
├── public/
│   ├── fonts/               # Font tự host (.woff2) Fraunces & Manrope (vietnamese + latin)
│   ├── images/              # Ảnh tối ưu AVIF / WebP / JPG
│   ├── favicon.svg          # Bộ favicon + robots.txt + sitemap.xml
├── scripts/
│   ├── build-images.mjs     # Chuyển đổi & tối ưu ảnh từ src/assets/raw/ sang public/images/
│   └── generate-pages.mjs   # Tạo index.html & các trang /san-pham/<slug>/ từ src/data/products.js
├── src/
│   ├── assets/raw/          # Ảnh gốc độ phân giải cao
│   ├── data/products.js     # Nguồn dữ liệu duy nhất (sản phẩm, dinh dưỡng, điểm bán, FAQ)
│   ├── scripts/
│   │   ├── animations.js    # Hiệu ứng anime.js (onScroll, splitText, createTimeline, SVG draw)
│   │   └── app.js           # Header, menu di động, lọc điểm bán
│   └── styles/
│       ├── tokens.css       # Biến màu, font-face, typography scale
│       └── main.css         # CSS phân tầng (@layer)
└── vite.config.js           # Cấu hình build đa trang (MPA)
```

## Cách chạy & đóng gói

```bash
npm install
npm run dev      # Sinh HTML từ data và chạy Vite dev server
npm run build    # Sinh HTML và đóng gói bản production vào dist/
npm run preview  # Xem trước bản production
```

## Cách chỉnh sửa nội dung & thay ảnh

1. **Chỉnh sửa copy, bảng dinh dưỡng, điểm bán, FAQ:** Mở `src/data/products.js`, cập nhật dữ liệu và chạy `npm run build` để cập nhật toàn bộ trang chủ và 5 trang chi tiết sản phẩm.
2. **Thay ảnh sản phẩm:** Đặt ảnh gốc `.jpg` hoặc `.png` vào `src/assets/raw/` (theo đúng tên như `hero-cake.jpg`, `flavor-cocoa-hazelnut.jpg`...) rồi chạy `npm run gen:images` để tự động xuất ra `.avif`, `.webp` và `.jpg`.
