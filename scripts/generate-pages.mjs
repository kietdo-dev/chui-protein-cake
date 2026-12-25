/**
 * Static HTML generator for Chúi — Bánh Protein Chuối Vani (70g).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import {
  BRAND,
  HERO_MEDIA,
  INGREDIENTS_MEDIA,
  HIGHLIGHTS,
  PRODUCTS,
  REGULAR_CAKE_BASELINE,
  INGREDIENT_PILLARS,
  EXCLUDED_INGREDIENTS,
  PROCESS_TIMELINE,
  FAQS,
} from '../src/data/products.js';
import { ARTICLES } from '../src/data/articles.js';

const LOGO_SVG = `<svg class="wordmark__icon" width="40" height="40" viewBox="0 0 64 64" fill="none" aria-hidden="true">
  <path d="M12 18H52" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M14 9C6.5 12.5 6.5 23.5 14 27C10.8 22 10.8 14 14 9Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M50 9C57.5 12.5 57.5 23.5 50 27C53.2 22 53.2 14 50 9Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M22 36C18.5 31 18 25 19.5 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M42 36C45.5 31 46 25 44.5 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M22 49V34.5C22 32 24 30 26.5 30H37.5C40 30 42 32 42 34.5V49H22Z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M22 37C25.5 39.5 28.5 39.5 32 37C35.5 34.5 38.5 34.5 42 37" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M27.5 49V54M36.5 49V54" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

const CRITICAL_CSS = `
  @font-face{font-family:'Be Vietnam Pro';font-style:normal;font-weight:400;font-display:swap;src:url('/fonts/be-vietnam-pro-vietnamese-400-normal.woff2') format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}
  @font-face{font-family:'Be Vietnam Pro';font-style:normal;font-weight:400;font-display:swap;src:url('/fonts/be-vietnam-pro-latin-400-normal.woff2') format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+FEFF,U+FFFD}
  @font-face{font-family:'Be Vietnam Pro';font-style:normal;font-weight:500;font-display:swap;src:url('/fonts/be-vietnam-pro-vietnamese-500-normal.woff2') format('woff2');unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB}
  *,*::before,*::after{box-sizing:border-box}
  body{margin:0;background:#FFFFFF;color:#18181B;font-family:'Be Vietnam Pro',system-ui,sans-serif;line-height:1.65}
  img,picture{display:block;max-width:100%}img{height:auto}
  .container{width:min(100% - 2 * clamp(1.25rem,4vw,3rem),1180px);margin-inline:auto}
  .site-header{position:sticky;top:0;z-index:100;background:rgba(255,255,255,.82);backdrop-filter:blur(12px)}
  .site-header__inner{display:flex;align-items:center;justify-content:space-between;min-height:74px;gap:1.5rem}
  .nav-desktop{display:none}@media(min-width:900px){.nav-desktop{display:flex;align-items:center;gap:.5rem}.menu-toggle{display:none}}
  .mobile-menu{display:none}.mobile-menu.is-open{display:flex}
  .hero{position:relative;padding-block:clamp(3rem,7vw,5.5rem) clamp(3rem,6vw,4.5rem)}
  .hero__center{text-align:center;max-width:40rem;margin-inline:auto}
  .hero__title{font-weight:500;line-height:1.14;font-size:clamp(2.5rem,1.9rem + 2.6vw,3.85rem);margin:0 auto 1.15rem;max-width:14ch}
  .intro-curtain{display:none}
  .has-splash .intro-curtain{position:fixed;inset:0;z-index:200;background:#3D2419;color:#FAF8F5;display:grid;place-items:center}
  @media(prefers-reduced-motion:reduce){.has-splash .intro-curtain{display:none!important}}
`;

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function fmtNum(val) {
  return String(val).replace('.', ',');
}

function renderPicture(media, { eager = false, sizes = '(min-width: 820px) 30vw, 92vw', className = '' } = {}) {
  const loading = eager ? 'eager' : 'lazy';
  const fetchpriority = eager ? ' fetchpriority="high"' : '';
  const decoding = eager ? 'sync' : 'async';
  const cls = className ? ` class="${className}"` : '';
  const avif800 = media.avif.replace('.avif', '-800.avif');
  const webp800 = media.webp.replace('.webp', '-800.webp');
  return `<picture>
    <source srcset="${avif800} 800w, ${media.avif} ${media.width}w" type="image/avif" sizes="${sizes}">
    <source srcset="${webp800} 800w, ${media.webp} ${media.width}w" type="image/webp" sizes="${sizes}">
    <img src="${media.fallback}" alt="${esc(media.alt)}" width="${media.width}" height="${media.height}" loading="${loading}" decoding="${decoding}"${fetchpriority}${cls}>
  </picture>`;
}

function renderHead({
  title,
  description,
  canonical,
  ogImage,
  ogImageWidth = 1200,
  ogImageHeight = 1500,
  ogImageAlt = '',
  ogType = 'website',
  articleMeta = null,
  jsonLdScripts,
  preloadHero = false,
}) {
  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="google-site-verification" content="E2DBqhOQZ8LuJwEWiys9Q67tMj0glRvNsxWcV0F6eQQ">
  <link rel="canonical" href="${esc(canonical)}">
  <link rel="alternate" hreflang="vi" href="${esc(canonical)}">
  <link rel="alternate" hreflang="x-default" href="${esc(canonical)}">

  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:site_name" content="${BRAND.name}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${BRAND.domain}${ogImage}">
  <meta property="og:image:width" content="${ogImageWidth}">
  <meta property="og:image:height" content="${ogImageHeight}">
  ${ogImageAlt ? `<meta property="og:image:alt" content="${esc(ogImageAlt)}">` : ''}
  ${articleMeta ? `<meta property="article:published_time" content="${esc(articleMeta.published)}">\n  <meta property="article:modified_time" content="${esc(articleMeta.modified || articleMeta.published)}">\n  <meta property="article:section" content="${esc(articleMeta.section)}">` : ''}

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${BRAND.domain}${ogImage}">

  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="theme-color" content="#FFFFFF">

  <link rel="preload" href="/fonts/be-vietnam-pro-vietnamese-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/be-vietnam-pro-vietnamese-500-normal.woff2" as="font" type="font/woff2" crossorigin>
  ${preloadHero ? `<link rel="preload" href="${HERO_MEDIA.avif.replace('.avif', '-800.avif')}" as="image" type="image/avif" imagesrcset="${HERO_MEDIA.avif.replace('.avif', '-800.avif')} 800w, ${HERO_MEDIA.avif} 1200w" imagesizes="(min-width: 1024px) 200px, 340px" fetchpriority="high">` : ''}
  <style>${CRITICAL_CSS}</style>
  <script>if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.documentElement.classList.add('has-splash');</script>
  ${jsonLdScripts.map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`).join('\n  ')}
</head>`;
}

function renderHeader(isHome = true) {
  const prefix = isHome ? '' : '/';
  return `<a class="skip-link" href="#main-content">Chuyển tới nội dung chính</a>
  <header class="site-header">
    <div class="container site-header__inner">
      <a class="wordmark" href="/" aria-label="Chúi — Trang chủ">
        ${LOGO_SVG}
        <span class="wordmark__name">Chúi</span>
      </a>
      <nav class="nav-desktop" aria-label="Điều hướng chính">
        <a class="nav-link" href="${prefix}#dong-banh">3 Vị bánh</a>
        <a class="nav-link" href="${prefix}#nguyen-lieu">Nguyên liệu</a>
        <a class="nav-link" href="/tinh-dam/">Tính đạm</a>
        <a class="nav-link" href="/goc-dinh-duong/">Góc dinh dưỡng</a>
        <a class="nav-link" href="/lien-he/">Liên hệ</a>
      </nav>
      <div style="display:flex;align-items:center;gap:0.65rem;">
        <a class="nav-cta" href="${prefix}#lien-he">Đặt bánh →</a>
        <button class="menu-toggle" type="button" data-menu-open aria-expanded="false" aria-controls="mobile-menu">Menu</button>
      </div>
    </div>
  </header>

  <div class="mobile-menu" id="mobile-menu" aria-hidden="true" role="dialog" aria-label="Menu điều hướng">
    <div class="mobile-menu__top">
      <span class="wordmark__name">Chúi</span>
      <button class="mobile-menu__close" type="button" data-menu-close>Đóng</button>
    </div>
    <nav class="mobile-menu__list" aria-label="Điều hướng di động">
      <a class="mobile-menu__link" href="${prefix}#dong-banh">Bánh Protein Chuối Vani &amp; 3 vị</a>
      <a class="mobile-menu__link" href="${prefix}#nguyen-lieu">Nguyên liệu</a>
      <a class="mobile-menu__link" href="${prefix}#dinh-duong">So sánh dinh dưỡng</a>
      <a class="mobile-menu__link" href="${prefix}#cau-chuyen">Quy trình nướng</a>
      <a class="mobile-menu__link" href="${prefix}#hoi-dap">Hỏi đáp</a>
      <a class="mobile-menu__link" href="/tinh-dam/">Tính lượng đạm &amp; calo</a>
      <a class="mobile-menu__link" href="/goc-dinh-duong/">Góc dinh dưỡng</a>
      <a class="mobile-menu__link" href="/lien-he/">Góp ý &amp; Liên hệ</a>
      <a class="mobile-menu__link" href="${prefix}#lien-he">Đặt bánh online</a>
    </nav>
    <div class="mobile-menu__foot">
      <div>Hotline: <a href="tel:${BRAND.hotlineRaw}">${BRAND.hotline}</a></div>
      <div>${esc(BRAND.address)}</div>
    </div>
  </div>`;
}

function renderFooter(isHome = true) {
  const prefix = isHome ? '' : '/';
  return `<footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="wordmark" style="margin-bottom: 0.75rem;">
            ${LOGO_SVG}
            <span class="wordmark__name">Chúi</span>
          </div>
          <p style="color: var(--color-ink-muted); max-width: 36ch; font-size: var(--text-sm);">
            ${esc(BRAND.tagline)} Giao trực tiếp từ xưởng ${esc(BRAND.address)}.
          </p>
        </div>
        <div>
          <div class="footer-heading">Sản phẩm</div>
          <ul class="footer-links">
            ${PRODUCTS.map((p) => `<li><a href="/san-pham/${p.slug}/">${esc(p.name)}</a></li>`).join('')}
            <li><a href="${prefix}#dinh-duong">Bảng so sánh dinh dưỡng</a></li>
            <li><a href="/tinh-dam/">Công cụ tính đạm mỗi ngày</a></li>
            <li><a href="/goc-dinh-duong/">Góc dinh dưỡng &amp; Eat Clean</a></li>
          </ul>
        </div>
        <div>
          <div class="footer-heading">Đặt bánh &amp; Liên hệ</div>
          <ul class="footer-links">
            <li><a href="/cau-chuyen-banh-70g/" rel="nofollow">Sách nổi 3D · Câu chuyện Chúi 70g</a></li>
            <li><a href="/lien-he/">Trang Góp ý &amp; Liên hệ</a></li>
            <li><a href="${BRAND.zaloUrl}" target="_blank" rel="noopener noreferrer">Zalo Official (${BRAND.hotline})</a></li>
            <li><a href="${BRAND.messengerUrl}" target="_blank" rel="noopener noreferrer">Facebook Messenger</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-legal">
        <span><strong>${esc(BRAND.fullName)}</strong> · ${esc(BRAND.address)}</span>
        <span>${esc(BRAND.foodSafetyCert)}</span>
      </div>
    </div>
  </footer>`;
}

function renderFeedbackForm({ idPrefix = 'fb', sourceLabel = 'Trang Liên hệ', compact = false } = {}) {
  return `<form class="contact-form" name="gop-y-lien-he" method="POST" action="/lien-he/?sent=1" data-netlify="true" netlify-honeypot="bot-field" data-netlify-form>
    <input type="hidden" name="form-name" value="gop-y-lien-he">
    <input type="hidden" name="source" value="${esc(sourceLabel)}">
    <p class="visually-hidden">
      <label>Đừng điền ô này nếu bạn là người: <input name="bot-field"></label>
    </p>

    <div class="form-row-2">
      <div class="form-field">
        <label class="form-label" for="${idPrefix}-name">Tên của bạn *</label>
        <input class="form-input" id="${idPrefix}-name" name="name" type="text" required autocomplete="name" placeholder="Ví dụ: Minh Anh">
      </div>
      <div class="form-field">
        <label class="form-label" for="${idPrefix}-contact">Email hoặc Số điện thoại / Zalo *</label>
        <input class="form-input" id="${idPrefix}-contact" name="contact" type="text" required placeholder="Để Chúi phản hồi lại cho bạn">
      </div>
    </div>

    ${
      compact
        ? `<div class="form-field">
      <label class="form-label" for="${idPrefix}-topic">Chủ đề</label>
      <select class="form-select" id="${idPrefix}-topic" name="topic">
        <option value="Góp ý hương vị & chất lượng bánh">Góp ý hương vị &amp; chất lượng bánh</option>
        <option value="Hỏi thông tin dinh dưỡng / nguyên liệu">Hỏi thông tin dinh dưỡng / nguyên liệu</option>
        <option value="Tư vấn đặt bánh 70g / hộp mix">Tư vấn đặt bánh 70g / hộp mix</option>
        <option value="Hợp tác / Khác">Hợp tác / Khác</option>
      </select>
    </div>
    <input type="hidden" name="flavor" value="Chung">`
        : `<div class="form-field">
      <label class="form-label" for="${idPrefix}-topic">Chủ đề</label>
      <select class="form-select" id="${idPrefix}-topic" name="topic">
        <option value="Góp ý hương vị & chất lượng bánh">Góp ý hương vị &amp; chất lượng bánh</option>
        <option value="Hỏi thông tin dinh dưỡng / nguyên liệu">Hỏi thông tin dinh dưỡng / nguyên liệu</option>
        <option value="Tư vấn đặt bánh 70g / hộp mix">Tư vấn đặt bánh 70g / hộp mix</option>
        <option value="Hợp tác / Khác">Hợp tác / Khác</option>
      </select>
    </div>
    <div class="form-field">
      <label class="form-label" for="${idPrefix}-flavor">Vị bánh bạn quan tâm</label>
      <select class="form-select" id="${idPrefix}-flavor" name="flavor">
        <option value="Bánh Protein Chuối Vani (Chủ đạo)">Bánh Protein Chuối Vani (Chủ đạo)</option>
        <option value="Bánh Protein Chuối Socola">Bánh Protein Chuối Socola</option>
        <option value="Bánh Protein Chuối Matcha">Bánh Protein Chuối Matcha</option>
        <option value="Cả 3 vị / Hộp mix">Cả 3 vị / Hộp mix</option>
        <option value="Chung">Khác / Chung</option>
      </select>
    </div>`
    }

    <div class="form-field">
      <label class="form-label" for="${idPrefix}-message">Lời nhắn / Góp ý của bạn *</label>
      <textarea class="form-textarea" id="${idPrefix}-message" name="message" required rows="${compact ? 4 : 5}" placeholder="Chia sẻ cảm nhận về độ ngọt, kết cấu bánh hoặc câu hỏi bạn muốn gửi cho Chúi..."></textarea>
    </div>

    <div class="form-status" data-form-status role="status" aria-live="polite" hidden></div>

    <div class="form-actions">
      <button class="btn btn--primary" type="submit">Gửi cho Chúi →</button>
      <span class="form-note">Mọi góp ý được gửi thẳng về tiệm Chúi.</span>
    </div>
  </form>`;
}

function generateHomeHtml() {
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${BRAND.name} — Bánh Protein Chuối Vani (70g)`,
    url: `${BRAND.domain}/`,
    inLanguage: 'vi',
  };

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND.name,
    legalName: BRAND.fullName,
    url: BRAND.domain,
    telephone: BRAND.hotlineRaw,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hóc Môn',
      addressRegion: 'TP. Hồ Chí Minh',
      addressCountry: 'VN',
    },
    sameAs: [BRAND.facebookUrl],
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Bánh Protein Chuối 70g (Vị Vani chủ đạo) — Chúi',
    itemListElement: PRODUCTS.map((p, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: p.name,
      url: `${BRAND.domain}/san-pham/${p.slug}/`,
    })),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  const vani = PRODUCTS[0];
  const socola = PRODUCTS[1];

  const head = renderHead({
    title: 'Chúi — Bánh Protein Chuối Vani (70g) | 13–15g Đạm, Hạn Dùng 7 Ngày',
    description:
      'Tiệm bánh Chúi chuyên Bánh Protein Chuối Vani nướng 70g từ chuối chín Laba, vani Madagascar tự nhiên, đường ăn kiêng Stevia, yến mạch và whey isolate. 13–15g đạm mỗi bánh 70g, hạn dùng tối đa 7 ngày không chất bảo quản.',
    canonical: `${BRAND.domain}/`,
    ogImage: HERO_MEDIA.fallback,
    ogImageWidth: HERO_MEDIA.width,
    ogImageHeight: HERO_MEDIA.height,
    ogImageAlt: HERO_MEDIA.alt,
    jsonLdScripts: [websiteJsonLd, orgJsonLd, itemListJsonLd, faqJsonLd],
    preloadHero: true,
  });

  return `${head}
<body>
  <div class="intro-curtain" aria-hidden="true">
    <div class="intro-curtain__inner">
      <div class="intro-curtain__mark" style="color: #FAF8F5;">
        <svg width="84" height="84" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M12 18H52" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M14 9C6.5 12.5 6.5 23.5 14 27C10.8 22 10.8 14 14 9Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M50 9C57.5 12.5 57.5 23.5 50 27C53.2 22 53.2 14 50 9Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M22 36C18.5 31 18 25 19.5 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M42 36C45.5 31 46 25 44.5 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M22 49V34.5C22 32 24 30 26.5 30H37.5C40 30 42 32 42 34.5V49H22Z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M22 37C25.5 39.5 28.5 39.5 32 37C35.5 34.5 38.5 34.5 42 37" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M27.5 49V54M36.5 49V54" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="intro-curtain__line"></div>
      <div class="intro-curtain__sub">Chúi · Bánh Protein Chuối Vani 70g</div>
    </div>
  </div>
  ${renderHeader(true)}

  <main id="main-content">
    <!-- HERO -->
    <section class="hero">
      <div class="hero__glow" aria-hidden="true"></div>
      <div class="container">
        <div class="hero__stage">
          <div class="hero__medallion hero__medallion--left">
            <div class="hero__circle">
              ${renderPicture(vani.image, { eager: true, sizes: '200px' })}
            </div>
            <span class="hero__tag">Vani · 15g Đạm</span>
          </div>

          <div class="hero__center">
            <div class="hero__pill">Tiệm bánh Chúi · 70g mỗi bánh</div>
            <h1 class="hero__title">Bánh Protein chuối vani, 13–15g đạm.</h1>
            <p class="hero__subtitle">
              Mềm ẩm từ chuối chín Laba nghiền tươi, hương vani Madagascar tự nhiên, đường ăn kiêng Stevia và đạm sữa nguyên chất — mỗi bánh 70g tròn vị.
            </p>
            <div class="btn-group">
              <a class="btn btn--primary" href="#dong-banh">Xem Bánh Protein Chuối &amp; 3 vị →</a>
              <a class="btn btn--secondary" href="#lien-he">Đặt qua Zalo / Messenger</a>
            </div>
          </div>

          <div class="hero__medallion hero__medallion--right">
            <div class="hero__circle">
              ${renderPicture(socola.image, { eager: true, sizes: '200px' })}
            </div>
            <span class="hero__tag">Socola · 14g Đạm</span>
          </div>
        </div>

        <div class="hero__mobile-visual" style="margin-top: 2rem;">
          ${renderPicture(HERO_MEDIA, { eager: true, sizes: '340px' })}
        </div>

        <div class="hero-trust">
          ${HIGHLIGHTS.map(
            (h) => `<div>
              <div class="hero-trust__val" data-count-to="${h.value}" data-count-prefix="${esc(h.prefix || '')}" data-count-suffix="${esc(h.suffix)}">${esc(h.prefix || '')}${h.value}${esc(h.suffix)}</div>
              <div class="hero-trust__lbl">${esc(h.label)}</div>
            </div>`,
          ).join('')}
        </div>
      </div>
    </section>

    <!-- 01. PRODUCT MENU (3 VARIANTS) -->
    <section class="section section--tinted" id="dong-banh">
      <div class="container">
        <div class="section-head-center" data-reveal>
          <span class="eyebrow-pill">Vị Vani chủ đạo · 70g mỗi bánh</span>
          <h2 class="section-title">Bánh Protein Chuối Vani &amp; hai biến tấu của Chúi.</h2>
          <p class="section-lead">
            Chúi tập trung hoàn thiện dòng Bánh Protein Chuối nướng 70g (13–15g đạm/bánh) với Bánh Protein Chuối Vani làm vị chủ đạo, bên cạnh Socola và Matcha.
          </p>
        </div>

        <div class="menu-grid">
          ${PRODUCTS.map(
            (p) => `<article class="menu-card" data-reveal>
              <a class="menu-card__media" href="/san-pham/${p.slug}/" aria-label="Xem chi tiết ${esc(p.name)}">
                ${renderPicture(p.image, { eager: false, sizes: '(min-width: 820px) 30vw, 92vw' })}
              </a>
              <div class="menu-card__head">
                <h3 class="menu-card__name">${esc(p.name)}</h3>
                <span class="menu-card__badge">${esc(p.badge)}</span>
              </div>
              <p class="menu-card__desc">${esc(p.shortDesc)}</p>
              <div class="menu-card__meta">
                <span>${p.nutritionPerCake.calories} kcal</span>
                <span>·</span>
                <span>${fmtNum(p.nutritionPerCake.sugar)}g đường</span>
                <span>·</span>
                <span>${fmtNum(p.nutritionPerCake.fiber)}g xơ</span>
              </div>
              <a class="menu-card__link" href="/san-pham/${p.slug}/">Xem thành phần &amp; dinh dưỡng →</a>
            </article>`,
          ).join('')}
        </div>
      </div>
    </section>

    <!-- 02. INGREDIENTS & TRANSPARENCY -->
    <section class="section" id="nguyen-lieu">
      <div class="container split-about">
        <div class="split-about__media" data-parallax>
          ${renderPicture(INGREDIENTS_MEDIA, { eager: false, sizes: '(min-width: 880px) 44vw, 92vw' })}
        </div>

        <div data-reveal>
          <span class="eyebrow-pill">Nguyên liệu &amp; Minh bạch</span>
          <h2 class="section-title">Làm từ chuối chín, không phải thanh ép bột.</h2>
          <p class="section-lead">
            Mỗi thành phần trong chiếc bánh Protein chuối 70g của Chúi đều có vai trò rõ ràng cho hương vani tự nhiên, độ mềm ẩm và giá trị dinh dưỡng.
          </p>

          <div class="feature-rows">
            ${INGREDIENT_PILLARS.map(
              (item) => `<div class="feature-row">
                <div class="feature-row__idx">${item.index}</div>
                <div>
                  <h3 class="feature-row__title">${esc(item.title)}</h3>
                  <p class="feature-row__desc">${esc(item.detail)}</p>
                </div>
              </div>`,
            ).join('')}
          </div>

          <div class="clean-chips" aria-label="Cam kết không chứa">
            ${EXCLUDED_INGREDIENTS.map((item) => `<span class="clean-chip">${esc(item)}</span>`).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- 03. NUTRITION COMPARISON -->
    <section class="section section--tinted" id="dinh-duong">
      <div class="container">
        <div class="section-head-center" data-reveal>
          <span class="eyebrow-pill">Bảng dinh dưỡng · 1 bánh 70g</span>
          <h2 class="section-title">Rõ ràng từng gam trên mỗi bánh 70g.</h2>
          <p class="section-lead">
            Đối chiếu trực tiếp giá trị dinh dưỡng trên đúng 1 bánh (70g) giữa 3 vị Bánh Protein Chuối Chúi và một bánh chuối vani thông thường cùng khối lượng.
          </p>
        </div>

        <div class="table-wrap" role="region" aria-label="Bảng so sánh dinh dưỡng 3 vị Bánh Protein Chuối Chúi 70g" tabindex="0">
          <table class="compare-table">
            <thead>
              <tr>
                <th scope="col">Sản phẩm (1 bánh · 70g)</th>
                <th scope="col">Năng lượng</th>
                <th scope="col">Đạm</th>
                <th scope="col">Chất béo</th>
                <th scope="col">Carb</th>
                <th scope="col">Đường</th>
                <th scope="col">Chất xơ</th>
              </tr>
            </thead>
            <tbody>
              ${PRODUCTS.map(
                (p) => `<tr>
                  <td><a href="/san-pham/${p.slug}/" style="font-weight: 500; text-decoration: none;">${esc(p.name)}</a></td>
                  <td>${p.nutritionPerCake.calories} kcal</td>
                  <td class="is-highlight">${fmtNum(p.nutritionPerCake.protein)} g</td>
                  <td>${fmtNum(p.nutritionPerCake.fat)} g</td>
                  <td>${fmtNum(p.nutritionPerCake.carbs)} g</td>
                  <td>${fmtNum(p.nutritionPerCake.sugar)} g</td>
                  <td>${fmtNum(p.nutritionPerCake.fiber)} g</td>
                </tr>`,
              ).join('')}
              <tr class="is-baseline">
                <td>${esc(REGULAR_CAKE_BASELINE.name)}</td>
                <td>${REGULAR_CAKE_BASELINE.calories} kcal</td>
                <td>${fmtNum(REGULAR_CAKE_BASELINE.protein)} g</td>
                <td>${fmtNum(REGULAR_CAKE_BASELINE.fat)} g</td>
                <td>${fmtNum(REGULAR_CAKE_BASELINE.carbs)} g</td>
                <td>${fmtNum(REGULAR_CAKE_BASELINE.sugar)} g</td>
                <td>${fmtNum(REGULAR_CAKE_BASELINE.fiber)} g</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- 04. PRODUCTION PROCESS -->
    <section class="section" id="cau-chuyen">
      <div class="container">
        <div class="section-head-center" data-reveal>
          <span class="eyebrow-pill">Quy trình nướng</span>
          <h2 class="section-title">Nướng đối lưu ở 165°C, dùng ngon trong 7 ngày.</h2>
          <p class="section-lead">
            Sản xuất khép kín tại xưởng ${esc(BRAND.address)} đạt chuẩn an toàn thực phẩm, không dùng chất bảo quản.
          </p>
        </div>

        <div class="process-row">
          ${PROCESS_TIMELINE.map(
            (step) => `<article class="process-card" data-reveal>
              <div class="process-card__num">${step.step} · ${esc(step.duration)}</div>
              <h3 class="process-card__title">${esc(step.title)}</h3>
              <p class="process-card__desc">${esc(step.detail)}</p>
            </article>`,
          ).join('')}
        </div>
      </div>
    </section>

    <!-- 05. NUTRITION GUIDES & MACRO TOOL -->
    <section class="section section--tinted" id="goc-dinh-duong">
      <div class="container">
        <div class="section-head-center" data-reveal>
          <span class="eyebrow-pill">Góc dinh dưỡng · Eat Clean 70g</span>
          <h2 class="section-title">Ăn vặt thông minh &amp; hiểu rõ từng gam đạm.</h2>
          <p class="section-lead">
            Cẩm nang thực tế cho dân văn phòng và người tập gym: chọn bữa xế dưới 200 kcal, tính nhanh lượng đạm mỗi ngày và so sánh calo bánh chuối yến mạch.
          </p>
        </div>

        <div class="blog-grid">
          ${ARTICLES.map(
            (a) => `<article class="blog-card" data-reveal>
              <a class="blog-card__media" href="/goc-dinh-duong/${a.slug}/">
                <img src="${a.image}" alt="${esc(a.imageAlt)}" width="${a.imageWidth || 1200}" height="${a.imageHeight || 900}" loading="lazy" decoding="async">
              </a>
              <div class="blog-card__body">
                <div class="blog-card__meta">${esc(a.category)} · ${esc(a.readTime)}</div>
                <h3 class="blog-card__title"><a href="/goc-dinh-duong/${a.slug}/">${esc(a.title)}</a></h3>
                <p class="blog-card__excerpt">${esc(a.excerpt)}</p>
                <a class="menu-card__link" href="/goc-dinh-duong/${a.slug}/">Đọc bài viết →</a>
              </div>
            </article>`,
          ).join('')}
        </div>

        <div class="btn-group" style="margin-top: 2rem;" data-reveal>
          <a class="btn btn--primary" href="/tinh-dam/">Tính lượng đạm &amp; calo của tôi →</a>
          <a class="btn btn--secondary" href="/goc-dinh-duong/">Xem tất cả bài viết dinh dưỡng</a>
        </div>
      </div>
    </section>

    <!-- 06. FAQ -->
    <section class="section" id="hoi-dap">
      <div class="container">
        <div class="section-head-center" data-reveal>
          <span class="eyebrow-pill">Hỏi đáp</span>
          <h2 class="section-title">Câu hỏi thường gặp.</h2>
        </div>

        <div class="faq-list">
          ${FAQS.map(
            (f) => `<details class="faq-item">
              <summary>${esc(f.question)}</summary>
              <div class="faq-item__body">${esc(f.answer)}</div>
            </details>`,
          ).join('')}
        </div>
      </div>
    </section>

    <!-- 07. QUICK FEEDBACK & CONTACT -->
    <section class="section section--tinted" id="gop-y">
      <div class="container contact-split">
        <div data-reveal>
          <span class="eyebrow-pill">Góp ý &amp; Liên hệ</span>
          <h2 class="section-title">Chúi luôn lắng nghe cảm nhận của bạn.</h2>
          <p class="section-lead">
            Bạn vừa thưởng thức bánh Protein chuối 70g và muốn góp ý về độ ngọt, độ ẩm hay hương vị? Hoặc cần hỏi thêm về thành phần trước khi đặt? Hãy để lại lời nhắn ngay tại đây.
          </p>
          <div class="contact-channels">
            <div class="contact-channel">
              <span class="contact-channel__label">Hotline &amp; Zalo</span>
              <a class="contact-channel__value" href="tel:${BRAND.hotlineRaw}">${BRAND.hotline}</a>
            </div>
            <div class="contact-channel">
              <span class="contact-channel__label">Xưởng nướng</span>
              <span class="contact-channel__value">${esc(BRAND.address)}</span>
            </div>
            <div style="padding-top: 0.25rem;">
              <a class="menu-card__link" href="/lien-he/">Mở trang Góp ý &amp; Liên hệ đầy đủ →</a>
            </div>
          </div>
        </div>

        <div class="form-card" data-reveal>
          ${renderFeedbackForm({ idPrefix: 'home-fb', sourceLabel: 'Trang chủ', compact: true })}
        </div>
      </div>
    </section>

    <!-- 08. ONLINE ORDERING CTA BANNER -->
    <section class="section" id="lien-he">
      <div class="container">
        <div class="espresso-banner" data-reveal>
          <span class="eyebrow-pill" style="color: rgba(255,255,255,0.72);">Đặt bánh trực tuyến</span>
          <h2 class="espresso-banner__title">Gửi thẳng từ lò nướng của Chúi đến tay bạn.</h2>
          <p class="espresso-banner__desc">
            Chúi nướng tươi mỗi ngày và bán trực tuyến — có <strong>Hộp Dùng Thử 3 Vị (3 bánh 70g)</strong> cho khách lần đầu và <strong>Hộp 6 Bánh (420g)</strong> riêng vị Vani hoặc mix đủ 3 vị. Nhắn Zalo, Messenger hoặc gọi ${BRAND.hotline} để Chúi hẹn lịch giao nóng nhé.
          </p>
          <div class="btn-group">
            <a class="btn btn--light" href="${BRAND.zaloUrl}" target="_blank" rel="noopener noreferrer">Nhắn Zalo ngay</a>
            <a class="btn btn--light" href="${BRAND.messengerUrl}" target="_blank" rel="noopener noreferrer">Messenger</a>
            <a class="btn btn--secondary" style="background: transparent; color: #FFFFFF; border-color: rgba(255,255,255,0.35);" href="tel:${BRAND.hotlineRaw}">Gọi ${BRAND.hotline}</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  ${renderFooter(true)}

  <!-- Subtle Peeking Papercraft Bé Chúi Guide -->
  <aside class="chui-guide" data-chui-guide aria-label="Bé Chúi mời bạn mở sách nổi 3D">
    <div class="chui-guide__wrap">
      <div class="chui-guide__bubble" role="status" aria-live="polite">
        <a class="chui-guide__bubble-link" href="/cau-chuyen-banh-70g/" rel="nofollow">
          <span data-chui-text>Nghe Chúi kể chuyện 70g không?</span>
          <span class="chui-guide__arrow" aria-hidden="true">→</span>
        </a>
        <button class="chui-guide__close" type="button" data-chui-close aria-label="Ẩn Bé Chúi">×</button>
      </div>

      <a class="chui-guide__mascot" href="/cau-chuyen-banh-70g/" rel="nofollow" aria-label="Mở sách nổi 3D Tiệm Bánh Chúi">
        <picture>
          <source srcset="/images/be-chui-mascot.webp" type="image/webp">
          <img src="/images/be-chui-mascot.png" alt="Linh vật Bé Chúi bằng giấy nổi 3D" width="320" height="324" loading="lazy" decoding="async">
        </picture>
      </a>
    </div>
  </aside>

  <script type="module" src="/src/scripts/app.js"></script>
</body>
</html>`;
}

function generateProductHtml(product) {
  const canonical = `${BRAND.domain}/san-pham/${product.slug}/`;
  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${BRAND.name} — ${product.name}`,
    description: product.shortDesc,
    url: canonical,
    inLanguage: 'vi',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${BRAND.domain}${product.image.fallback}`,
      width: product.image.width,
      height: product.image.height,
    },
    isPartOf: {
      '@type': 'WebSite',
      name: `${BRAND.name} — Bánh Protein Chuối Vani (70g)`,
      url: `${BRAND.domain}/`,
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${BRAND.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Sản phẩm', item: `${BRAND.domain}/#dong-banh` },
      { '@type': 'ListItem', position: 3, name: product.name, item: canonical },
    ],
  };

  const others = PRODUCTS.filter((p) => p.slug !== product.slug);
  const head = renderHead({
    title: `${product.name} (${product.netWeightG}g · ${product.badge}) — Chúi`,
    description: `${product.shortDesc} ${product.nutritionPerCake.protein}g protein, ${product.nutritionPerCake.sugar}g đường tự nhiên, ${product.nutritionPerCake.calories} kcal mỗi bánh ${product.netWeightG}g.`,
    canonical,
    ogImage: product.image.fallback,
    ogImageWidth: product.image.width,
    ogImageHeight: product.image.height,
    ogImageAlt: product.image.alt,
    jsonLdScripts: [webPageJsonLd, breadcrumbJsonLd],
  });

  const rows = [
    ['Năng lượng', `${product.nutritionPerCake.calories} kcal`],
    ['Chất đạm (Protein)', `${fmtNum(product.nutritionPerCake.protein)} g`],
    ['Chất béo tổng', `${fmtNum(product.nutritionPerCake.fat)} g`],
    ['— Chất béo bão hòa', `${fmtNum(product.nutritionPerCake.saturatedFat)} g`],
    ['Carbohydrate', `${fmtNum(product.nutritionPerCake.carbs)} g`],
    ['— Đường tự nhiên', `${fmtNum(product.nutritionPerCake.sugar)} g`],
    ['Chất xơ', `${fmtNum(product.nutritionPerCake.fiber)} g`],
    ['Natri (Sodium)', `${product.nutritionPerCake.sodiumMg} mg`],
  ];

  return `${head}
<body>
  ${renderHeader(false)}

  <main id="main-content" class="container" style="padding-top: 2rem;">
    <nav class="breadcrumb" aria-label="Đường dẫn">
      <a href="/">Trang chủ</a>
      <span aria-hidden="true">/</span>
      <a href="/#dong-banh">3 Vị bánh</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${esc(product.name)}</span>
    </nav>

    <section class="pdp-hero">
      <div class="pdp-media">
        ${renderPicture(product.image, { eager: true, sizes: '(min-width: 900px) 44vw, 94vw' })}
      </div>

      <div class="pdp-info">
        <div>
          <span class="eyebrow-pill">Vị ${product.code} · ${esc(product.badge)}</span>
          <h1 style="font-size: var(--text-2xl); margin-bottom: 0.75rem;">${esc(product.name)}</h1>
          <p style="font-size: var(--text-base); color: var(--color-ink-muted);">${esc(product.shortDesc)}</p>
        </div>

        <dl class="pdp-facts">
          <div><dt>Khối lượng tịnh</dt><dd>${product.netWeightG}g / bánh</dd></div>
          <div><dt>Quy cách đóng gói</dt><dd>${esc(product.packSize)}</dd></div>
          <div><dt>Hạn sử dụng</dt><dd>${esc(product.shelfLife)}</dd></div>
          <div><dt>Hồ sơ hương vị</dt><dd>${esc(product.flavorProfile)}</dd></div>
        </dl>

        <div class="nutrition-box">
          <h2 style="font-size: var(--text-lg); margin-bottom: 0.75rem;">Bảng thành phần dinh dưỡng (1 bánh ${product.netWeightG}g)</h2>
          <table class="nutrition-table">
            <thead>
              <tr>
                <th scope="col">Chỉ tiêu</th>
                <th scope="col">Mỗi bánh (${product.netWeightG}g)</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  ([label, perCake]) => `<tr>
                    <th scope="row">${label}</th>
                    <td><strong>${perCake}</strong></td>
                  </tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>

        <div>
          <h2 style="font-size: var(--text-lg); margin-bottom: 0.6rem;">Danh sách nguyên liệu</h2>
          <ul style="display: grid; gap: 0.4rem; list-style: disc; padding-left: 1.25rem; color: var(--color-ink-muted); font-size: var(--text-sm);">
            ${product.ingredients.map((i) => `<li>${esc(i)}</li>`).join('')}
          </ul>
        </div>

        <div style="display: grid; gap: 1rem; padding-top: 1rem; border-top: 1px solid var(--color-border); font-size: var(--text-sm);">
          <div><strong>Thông tin dị ứng:</strong><p style="color: var(--color-ink-muted); margin-top: 0.25rem;">${esc(product.allergens)}</p></div>
          <div><strong>Hướng dẫn bảo quản:</strong><p style="color: var(--color-ink-muted); margin-top: 0.25rem;">${esc(product.storage)}</p></div>
          <div><strong>Cách thưởng thức:</strong><p style="color: var(--color-ink-muted); margin-top: 0.25rem;">${esc(product.howToEnjoy)}</p></div>
        </div>

        <div class="btn-group" style="justify-content: flex-start; padding-top: 0.5rem;">
          <a class="btn btn--primary" href="${BRAND.zaloUrl}" target="_blank" rel="noopener noreferrer">Đặt qua Zalo →</a>
          <a class="btn btn--secondary" href="${BRAND.messengerUrl}" target="_blank" rel="noopener noreferrer">Nhắn Messenger</a>
        </div>
      </div>
    </section>

    <section class="section" style="border-top: 1px solid var(--color-border);">
      <div class="section-head-center" style="margin-bottom: 2rem;">
        <span class="eyebrow-pill">Khám phá thêm</span>
        <h2 class="section-title" style="font-size: var(--text-xl);">Hai vị Bánh Protein Chuối 70g còn lại</h2>
      </div>
      <div style="display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); max-width: 48rem; margin-inline: auto;">
        ${others
          .map(
            (o) => `<a href="/san-pham/${o.slug}/" style="display: grid; gap: 0.4rem; text-decoration: none; border: 1px solid var(--color-border); border-radius: 14px; padding: 1.25rem;">
              <span style="font-size: var(--text-xs); color: var(--color-terracotta); font-weight: 600;">VỊ ${o.code} · ${esc(o.badge)}</span>
              <span style="font-size: var(--text-lg); font-weight: 500;">${esc(o.name)}</span>
              <span style="font-size: var(--text-xs); color: var(--color-ink-muted);">${o.nutritionPerCake.calories} kcal · ${fmtNum(o.nutritionPerCake.sugar)}g đường</span>
            </a>`,
          )
          .join('')}
      </div>
    </section>

    <section class="section" style="border-top: 1px solid var(--color-border); padding-top: 2.75rem;">
      <div class="section-head-center" style="margin-bottom: 1.75rem;">
        <span class="eyebrow-pill">Góc dinh dưỡng &amp; Công cụ</span>
        <h2 class="section-title" style="font-size: var(--text-xl);">Kết hợp ${esc(product.name)} đúng cách mỗi ngày</h2>
      </div>
      <div class="article-related__grid">
        ${ARTICLES.map(
          (a) => `<a class="article-related__card" href="/goc-dinh-duong/${a.slug}/">
            <span>${esc(a.category)} · ${esc(a.readTime)}</span>
            <strong>${esc(a.title)}</strong>
          </a>`,
        ).join('')}
      </div>
      <div class="btn-group" style="margin-top: 1.5rem;">
        <a class="btn btn--secondary" href="/tinh-dam/">Tính lượng đạm &amp; calo mỗi ngày →</a>
        <a class="btn btn--secondary" href="/goc-dinh-duong/">Xem Góc dinh dưỡng</a>
      </div>
    </section>
  </main>

  ${renderFooter(false)}
  <script type="module" src="/src/scripts/app.js"></script>
</body>
</html>`;
}

function generateContactHtml() {
  const canonical = `${BRAND.domain}/lien-he/`;
  const contactPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Góp ý & Liên hệ — ${BRAND.name}`,
    description:
      'Gửi góp ý về hương vị, chất lượng bánh Protein Chuối 70g hoặc liên hệ đặt bánh trực tiếp với Tiệm Bánh Chúi (Hóc Môn, TP.HCM).',
    url: canonical,
    inLanguage: 'vi',
    isPartOf: {
      '@type': 'WebSite',
      name: `${BRAND.name} — Bánh Protein Chuối Vani (70g)`,
      url: `${BRAND.domain}/`,
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${BRAND.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Góp ý & Liên hệ', item: canonical },
    ],
  };

  const head = renderHead({
    title: 'Góp ý & Liên hệ — Chúi (Bánh Protein Chuối 70g)',
    description:
      'Gửi góp ý hương vị, hỏi thông tin dinh dưỡng hoặc liên hệ đặt Bánh Protein Chuối 70g trực tiếp với Tiệm Bánh Chúi qua form online, Zalo và Messenger.',
    canonical,
    ogImage: HERO_MEDIA.fallback,
    ogImageWidth: HERO_MEDIA.width,
    ogImageHeight: HERO_MEDIA.height,
    ogImageAlt: HERO_MEDIA.alt,
    jsonLdScripts: [contactPageJsonLd, breadcrumbJsonLd],
  });

  return `${head}
<body>
  ${renderHeader(false)}

  <main id="main-content" class="container" style="padding-top: 2rem;">
    <nav class="breadcrumb" aria-label="Đường dẫn">
      <a href="/">Trang chủ</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Góp ý &amp; Liên hệ</span>
    </nav>

    <section class="contact-page-hero">
      <div class="contact-split">
        <div>
          <span class="eyebrow-pill">Góp ý &amp; Liên hệ · Tiệm Bánh Chúi</span>
          <h1 class="section-title" style="font-size: var(--text-2xl);">Gửi góp ý hoặc lời nhắn cho Chúi.</h1>
          <p class="section-lead">
            Mỗi mẻ Bánh Protein Chuối 70g đều được Chúi hoàn thiện dựa trên phản hồi thật của khách hàng. Dù là góp ý nhỏ về độ ngọt Stevia, kết cấu bánh hay câu hỏi dinh dưỡng, lời nhắn của bạn sẽ được gửi thẳng về tiệm.
          </p>

          <div class="contact-channels">
            <div class="contact-channel">
              <span class="contact-channel__label">Hotline / Zalo Official</span>
              <a class="contact-channel__value" href="${BRAND.zaloUrl}" target="_blank" rel="noopener noreferrer">${BRAND.hotline} (Nhắn Zalo →)</a>
            </div>
            <div class="contact-channel">
              <span class="contact-channel__label">Facebook Messenger</span>
              <a class="contact-channel__value" href="${BRAND.messengerUrl}" target="_blank" rel="noopener noreferrer">Tiệm Bánh Chúi →</a>
            </div>
            <div class="contact-channel">
              <span class="contact-channel__label">Xưởng nướng</span>
              <span class="contact-channel__value">${esc(BRAND.address)}</span>
            </div>
          </div>
        </div>

        <div class="form-card" style="background: var(--color-bg-soft);">
          ${renderFeedbackForm({ idPrefix: 'page-fb', sourceLabel: 'Trang Liên hệ (/lien-he/)', compact: false })}
        </div>
      </div>
    </section>
  </main>

  ${renderFooter(false)}
  <script type="module" src="/src/scripts/app.js"></script>
</body>
</html>`;
}

function generateBlogIndexHtml() {
  const canonical = `${BRAND.domain}/goc-dinh-duong/`;
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Góc Dinh Dưỡng & Ăn Vặt Lành Mạnh — ${BRAND.name}`,
    description:
      'Kiến thức dinh dưỡng dễ áp dụng từ Tiệm Bánh Chúi: ăn vặt 3 giờ chiều văn phòng dưới 200 kcal, bữa nhẹ trước – sau tập gym và so sánh calo bánh chuối yến mạch 70g.',
    url: canonical,
    inLanguage: 'vi',
    isPartOf: {
      '@type': 'WebSite',
      name: `${BRAND.name} — Bánh Protein Chuối Vani (70g)`,
      url: `${BRAND.domain}/`,
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: ARTICLES.map((a, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: a.title,
        url: `${BRAND.domain}/goc-dinh-duong/${a.slug}/`,
      })),
    },
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${BRAND.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Góc dinh dưỡng', item: canonical },
    ],
  };

  const head = renderHead({
    title: 'Góc Dinh Dưỡng & Ăn Vặt Ít Calo — Tiệm Bánh Chúi',
    description:
      'Tổng hợp cẩm nang ăn vặt 3 giờ chiều văn phòng không béo, ăn gì trước – sau tập gym và bảng so sánh calo bánh chuối yến mạch 70g từ Tiệm Bánh Chúi.',
    canonical,
    ogImage: INGREDIENTS_MEDIA.fallback,
    ogImageWidth: INGREDIENTS_MEDIA.width,
    ogImageHeight: INGREDIENTS_MEDIA.height,
    ogImageAlt: INGREDIENTS_MEDIA.alt,
    jsonLdScripts: [collectionJsonLd, breadcrumbJsonLd],
  });

  return `${head}
<body>
  ${renderHeader(false)}

  <main id="main-content" class="container" style="padding-top: 2rem;">
    <nav class="breadcrumb" aria-label="Đường dẫn">
      <a href="/">Trang chủ</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Góc dinh dưỡng</span>
    </nav>

    <section class="section" style="padding-top: 1.5rem;">
      <div class="section-head-center">
        <span class="eyebrow-pill">Góc dinh dưỡng · Eat Clean thực tế</span>
        <h1 class="section-title" style="font-size: var(--text-2xl);">Ăn vặt thông minh, rõ ràng từng gam.</h1>
        <p class="section-lead">
          Tổng hợp hướng dẫn thực tế giúp dân văn phòng và người tập gym chọn đúng bữa phụ dưới 200 kcal, nạp đủ đạm mỗi ngày và hiểu rõ lượng calo thật trong từng lát bánh 70g.
        </p>
      </div>

      <div class="blog-grid">
        ${ARTICLES.map(
          (a) => `<article class="blog-card">
            <a class="blog-card__media" href="/goc-dinh-duong/${a.slug}/">
              <img src="${a.image}" alt="${esc(a.imageAlt)}" width="${a.imageWidth || 1200}" height="${a.imageHeight || 900}" loading="lazy" decoding="async">
            </a>
            <div class="blog-card__body">
              <div class="blog-card__meta">${esc(a.category)} · ${esc(a.readTime)}</div>
              <h2 class="blog-card__title"><a href="/goc-dinh-duong/${a.slug}/">${esc(a.title)}</a></h2>
              <p class="blog-card__excerpt">${esc(a.excerpt)}</p>
              <a class="menu-card__link" href="/goc-dinh-duong/${a.slug}/">Đọc chi tiết →</a>
            </div>
          </article>`,
        ).join('')}
      </div>
    </section>

    <section class="section" style="border-top: 1px solid var(--color-border);">
      <div class="section-head-center" style="margin-bottom: 2rem;">
        <span class="eyebrow-pill">Khung tư duy Eat Clean tại Chúi</span>
        <h2 class="section-title" style="font-size: var(--text-xl);">3 nguyên tắc chọn bữa phụ 70g không tích mỡ.</h2>
        <p class="section-lead">
          Thay vì ép mình nhịn đói rồi ăn bù vào buổi tối, mọi bài viết tại Góc dinh dưỡng đều xoay quanh 3 tiêu chí đơn giản nhưng dễ duy trì lâu dài:
        </p>
      </div>

      <div class="hub-principles">
        <article class="hub-principle-card">
          <span class="hub-principle-card__num">01 · Định lượng rõ ràng</span>
          <h3>Gọn đúng 1 khẩu phần 70g dưới 200 kcal</h3>
          <p>Mỗi bữa phụ nên nằm trong khoảng 140–200 kcal để lấp cơn đói giữa buổi mà không làm phá vỡ ngân sách năng lượng (TDEE) cả ngày của bạn.</p>
        </article>
        <article class="hub-principle-card">
          <span class="hub-principle-card__num">02 · Ưu tiên đạm &amp; chất xơ</span>
          <h3>Đạt 13–15g đạm kết hợp 4g+ chất xơ</h3>
          <p>Protein hoàn chỉnh (Whey Isolate + Milk Protein Concentrate) cùng chất xơ hòa tan Inulin và yến mạch nguyên cám giúp no bền 2–3 tiếng, tránh buồn ngủ sau ăn.</p>
        </article>
        <article class="hub-principle-card">
          <span class="hub-principle-card__num">03 · Ngọt tự nhiên, không đường mía</span>
          <h3>Chỉ 3,6–4g đường tự nhiên từ chuối Laba</h3>
          <p>Vị ngọt thanh dịu đến từ chuối chín Laba nghiền tươi và đường ăn kiêng Stevia, giúp thỏa cơn thèm đồ ngọt văn phòng mà không gây tăng vọt đường huyết.</p>
        </article>
      </div>
    </section>

    <section class="section" style="border-top: 1px solid var(--color-border);">
      <div class="section-head-center" style="margin-bottom: 1.75rem;">
        <span class="eyebrow-pill">Bảng tra cứu nhanh</span>
        <h2 class="section-title" style="font-size: var(--text-xl);">So nhanh 3 vị Bánh Protein Chuối 70g của Chúi</h2>
      </div>

      <div class="table-wrap" style="max-width: 52rem; margin-inline: auto;">
        <table class="compare-table">
          <thead>
            <tr>
              <th scope="col">Vị bánh (70g/bánh)</th>
              <th scope="col">Calo</th>
              <th scope="col">Đạm (Protein)</th>
              <th scope="col">Đường tự nhiên</th>
              <th scope="col">Chất xơ</th>
              <th scope="col">Phù hợp nhất</th>
            </tr>
          </thead>
          <tbody>
            ${PRODUCTS.map(
              (p) => `<tr>
                <td><a href="/san-pham/${p.slug}/" style="font-weight: 500; text-decoration: underline; text-underline-offset: 3px;">${esc(p.name)}</a></td>
                <td>${p.nutritionPerCake.calories} kcal</td>
                <td><strong>${fmtNum(p.nutritionPerCake.protein)} g</strong></td>
                <td>${fmtNum(p.nutritionPerCake.sugar)} g</td>
                <td>${fmtNum(p.nutritionPerCake.fiber)} g</td>
                <td>${esc(p.badge)}</td>
              </tr>`,
            ).join('')}
          </tbody>
        </table>
      </div>

      <aside class="article-cta" style="max-width: 52rem; margin-inline: auto; margin-top: 2rem;">
        <div>
          <span class="eyebrow-pill">Công cụ miễn phí · 10 giây</span>
          <h3>Chưa biết mỗi ngày cần ăn bao nhiêu gam đạm &amp; calo?</h3>
          <p>
            Dùng ngay công cụ Tính Lượng Đạm &amp; TDEE của Chúi để nhận con số cá nhân hóa theo chiều cao, cân nặng, mức độ vận động và gợi ý vị Bánh Protein Chuối 70g hợp gu nhất.
          </p>
        </div>
        <div class="btn-group" style="justify-content: flex-start;">
          <a class="btn btn--primary" href="/tinh-dam/">Mở công cụ Tính đạm &amp; calo →</a>
          <a class="btn btn--secondary" href="/lien-he/">Hỏi tư vấn dinh dưỡng</a>
        </div>
      </aside>
    </section>
  </main>

  ${renderFooter(false)}
  <script type="module" src="/src/scripts/app.js"></script>
</body>
</html>`;
}

function countArticleWords(article) {
  const chunks = [article.title, article.intro];
  for (const sec of article.sections) {
    chunks.push(sec.heading);
    if (sec.paragraphs) chunks.push(...sec.paragraphs);
    if (sec.bullets) chunks.push(...sec.bullets);
    if (sec.table) {
      chunks.push(...sec.table.headers);
      for (const row of sec.table.rows) chunks.push(...row);
    }
    if (sec.callout) chunks.push(sec.callout.label, sec.callout.text);
  }
  if (article.faqs) {
    for (const f of article.faqs) chunks.push(f.question, f.answer);
  }
  return chunks.join(' ').trim().split(/\s+/).filter(Boolean).length;
}

function generateArticleHtml(article) {
  const canonical = `${BRAND.domain}/goc-dinh-duong/${article.slug}/`;
  const modifiedDate = article.modified || article.published;
  const wordCount = countArticleWords(article);
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: `${BRAND.domain}${article.image}`,
    datePublished: article.published,
    dateModified: modifiedDate,
    articleSection: article.category,
    wordCount,
    inLanguage: 'vi',
    author: { '@type': 'Organization', name: BRAND.fullName, url: BRAND.domain },
    publisher: {
      '@type': 'Organization',
      name: BRAND.fullName,
      url: BRAND.domain,
      logo: {
        '@type': 'ImageObject',
        url: `${BRAND.domain}/apple-touch-icon.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${BRAND.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Góc dinh dưỡng', item: `${BRAND.domain}/goc-dinh-duong/` },
      { '@type': 'ListItem', position: 3, name: article.shortTitle, item: canonical },
    ],
  };

  const jsonLdScripts = [articleJsonLd, breadcrumbJsonLd];
  if (article.faqs && article.faqs.length > 0) {
    jsonLdScripts.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    });
  }

  const head = renderHead({
    title: `${article.title} — Chúi`,
    description: article.excerpt,
    canonical,
    ogImage: article.image,
    ogImageWidth: article.imageWidth || 1200,
    ogImageHeight: article.imageHeight || 900,
    ogImageAlt: article.imageAlt,
    ogType: 'article',
    articleMeta: {
      published: article.published,
      modified: modifiedDate,
      section: article.category,
    },
    jsonLdScripts,
  });

  const others = ARTICLES.filter((a) => a.slug !== article.slug);
  const relatedSlug = article.relatedProductSlug || 'banh-protein-chuoi-vani';
  const relatedLabel = article.relatedProductLabel || 'Xem chi tiết vị Vani (15g đạm)';
  const displayDate = modifiedDate.split('-').reverse().join('/');

  return `${head}
<body>
  ${renderHeader(false)}

  <main id="main-content" class="container" style="padding-top: 2rem;">
    <nav class="breadcrumb" aria-label="Đường dẫn">
      <a href="/">Trang chủ</a>
      <span aria-hidden="true">/</span>
      <a href="/goc-dinh-duong/">Góc dinh dưỡng</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${esc(article.shortTitle)}</span>
    </nav>

    <article class="article-shell">
      <header class="article-head">
        <span class="eyebrow-pill">${esc(article.category)} · ${esc(article.readTime)} · Cập nhật ${displayDate}</span>
        <h1 class="article-title">${esc(article.title)}</h1>
        <p class="article-intro">${esc(article.intro)}</p>
        <div class="article-cover">
          <img src="${article.image}" alt="${esc(article.imageAlt)}" width="${article.imageWidth || 1200}" height="${article.imageHeight || 900}" loading="eager">
        </div>
      </header>

      <div class="article-prose">
        ${article.sections
          .map((sec) => {
            const parts = [`<h2>${esc(sec.heading)}</h2>`];
            if (sec.paragraphs) {
              for (const p of sec.paragraphs) parts.push(`<p>${esc(p)}</p>`);
            }
            if (sec.bullets) {
              parts.push(`<ul>${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>`);
            }
            if (sec.table) {
              parts.push(`<div class="table-wrap"><table class="compare-table">
                <thead><tr>${sec.table.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
                <tbody>${sec.table.rows
                  .map((row, idx) => `<tr${idx === 0 ? ' style="font-weight:500;"' : ''}>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`)
                  .join('')}</tbody>
              </table></div>`);
            }
            if (sec.callout) {
              parts.push(`<div class="article-callout">
                <div class="article-callout__label">${esc(sec.callout.label)}</div>
                <p>${esc(sec.callout.text)}</p>
                <a class="menu-card__link" href="${esc(sec.callout.href)}">${esc(sec.callout.cta)}</a>
              </div>`);
            }
            return parts.join('\n');
          })
          .join('\n')}
      </div>

      ${
        article.faqs && article.faqs.length > 0
          ? `<section class="article-faq">
        <h2 style="font-size: var(--text-xl); margin-bottom: 1rem;">Câu hỏi thường gặp</h2>
        <div class="faq-list" style="margin-inline: 0; max-width: none;">
          ${article.faqs
            .map(
              (f) => `<details class="faq-item">
                <summary>${esc(f.question)}</summary>
                <div class="faq-item__body">${esc(f.answer)}</div>
              </details>`,
            )
            .join('')}
        </div>
      </section>`
          : ''
      }

      <aside class="article-cta">
        <div>
          <span class="eyebrow-pill">Gợi ý từ lò nướng Chúi</span>
          <h3>Muốn ăn thử cả 3 vị Bánh Protein Chuối 70g?</h3>
          <p>
            Khách lần đầu có thể đặt <strong>Hộp Dùng Thử 3 Vị (3 bánh: Vani 15g đạm · Socola 14g đạm · Matcha 13g đạm)</strong> hoặc <strong>Hộp 6 Bánh</strong> nướng tươi mỗi ngày tại Hóc Môn, TP.HCM — không đường mía, dùng đường ăn kiêng Stevia và không chất bảo quản.
          </p>
        </div>
        <div class="btn-group" style="justify-content: flex-start;">
          <a class="btn btn--primary" href="${BRAND.zaloUrl}" target="_blank" rel="noopener noreferrer">Đặt hộp thử qua Zalo →</a>
          <a class="btn btn--secondary" href="/san-pham/${relatedSlug}/">${esc(relatedLabel)}</a>
          <a class="btn btn--secondary" href="/tinh-dam/">Tính lượng đạm của tôi</a>
        </div>
      </aside>

      <section class="article-related">
        <h2 style="font-size: var(--text-lg); margin-bottom: 1rem;">Đọc thêm tại Góc dinh dưỡng</h2>
        <div class="article-related__grid">
          ${others
            .map(
              (o) => `<a class="article-related__card" href="/goc-dinh-duong/${o.slug}/">
                <span>${esc(o.category)} · ${esc(o.readTime)}</span>
                <strong>${esc(o.title)}</strong>
              </a>`,
            )
            .join('')}
        </div>
      </section>
    </article>
  </main>

  ${renderFooter(false)}
  <script type="module" src="/src/scripts/app.js"></script>
</body>
</html>`;
}

function generateMacroToolHtml() {
  const canonical = `${BRAND.domain}/tinh-dam/`;
  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Công cụ Tính Lượng Đạm (Protein) & Calo Mỗi Ngày — Tiệm Bánh Chúi',
    description:
      'Tính nhanh lượng đạm (protein) và calo cần nạp mỗi ngày theo cân nặng, chiều cao và mục tiêu giảm mỡ, giữ dáng hay tăng cơ — kèm xuất ảnh thẻ 9:16 khoe Story.',
    url: canonical,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'All',
    inLanguage: 'vi',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'VND' },
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${BRAND.domain}/` },
      { '@type': 'ListItem', position: 2, name: 'Tính lượng đạm mỗi ngày', item: canonical },
    ],
  };
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Mỗi ngày cần ăn bao nhiêu gam đạm (protein) để giảm mỡ giữ cơ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Người trưởng thành giữ dáng cần khoảng 1,5g đạm/kg cân nặng mỗi ngày. Nếu đang giảm mỡ giữ cơ nên giữ khoảng 1,8g/kg và tăng cơ săn chắc khoảng 2,0g/kg cân nặng.',
        },
      },
      {
        '@type': 'Question',
        name: 'Công cụ tính calo của Chúi dùng công thức nào?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Công cụ sử dụng phương trình Mifflin-St Jeor chuẩn dinh dưỡng quốc tế để ước tính BMR và TDEE theo giới tính, tuổi, chiều cao, cân nặng và mức độ vận động hàng tuần.',
        },
      },
      {
        '@type': 'Question',
        name: '1 Bánh Protein Chuối 70g của Chúi tương đương bao nhiêu quả trứng?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Một quả trứng gà cỡ vừa có khoảng 6g đạm. Một Bánh Protein Chuối Vani 70g của Chúi đạt 15g đạm (chỉ 157 kcal, 4g đường), tương đương khoảng 2,5 quả trứng gà nhưng mềm ẩm, thơm vani và mở gói ăn ngay.',
        },
      },
    ],
  };

  const head = renderHead({
    title: 'Tính Lượng Đạm (Protein) & Calo Cần Nạp Mỗi Ngày — Chúi',
    description:
      'Công cụ miễn phí tính lượng đạm (protein) và calo TDEE mỗi ngày trong 10 giây cho người văn phòng & tập gym, gợi ý bữa xế dưới 200 kcal và xuất ảnh thẻ 9:16 khoe Story.',
    canonical,
    ogImage: HERO_MEDIA.fallback,
    ogImageWidth: HERO_MEDIA.width,
    ogImageHeight: HERO_MEDIA.height,
    ogImageAlt: 'Công cụ tính lượng đạm và calo mỗi ngày — Tiệm Bánh Chúi',
    jsonLdScripts: [appJsonLd, breadcrumbJsonLd, faqJsonLd],
  });

  return `${head}
<body>
  ${renderHeader(false)}

  <main id="main-content" class="container" style="padding-top: 2rem;">
    <nav class="breadcrumb" aria-label="Đường dẫn">
      <a href="/">Trang chủ</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Tính lượng đạm &amp; calo</span>
    </nav>

    <section class="macro-hero">
      <div class="section-head-center" style="margin-bottom: 2.25rem;">
        <span class="eyebrow-pill">Công cụ miễn phí · 10 giây ra kết quả</span>
        <h1 class="section-title" style="font-size: var(--text-2xl);">Tính lượng đạm &amp; calo mỗi ngày của bạn.</h1>
        <p class="section-lead">
          Nhập nhanh vài thông số cơ bản để biết mục tiêu protein hằng ngày, nhận gợi ý vị Bánh Protein Chuối 70g hợp gu nhất và tải thẻ 9:16 siêu xinh khoe Story!
        </p>
      </div>

      <div class="macro-grid" data-macro-tool>
        <!-- Left: Inputs + Live Numeric Results -->
        <div class="macro-panel">
          <div class="macro-form">
            <div class="macro-field">
              <span class="form-label">Giới tính</span>
              <div class="seg-group" role="group" aria-label="Chọn giới tính">
                <button class="seg-btn is-active" type="button" data-sex="female">Nữ</button>
                <button class="seg-btn" type="button" data-sex="male">Nam</button>
              </div>
            </div>

            <div class="macro-field">
              <div class="macro-label-row">
                <label class="form-label" for="m-weight">Cân nặng hiện tại (kg)</label>
                <input class="macro-num" id="m-weight" type="number" min="35" max="140" value="56">
              </div>
              <input class="macro-range" id="m-weight-range" type="range" min="38" max="115" value="56" aria-label="Thanh trượt cân nặng">
            </div>

            <div class="form-row-2">
              <div class="form-field">
                <label class="form-label" for="m-height">Chiều cao (cm)</label>
                <input class="form-input" id="m-height" type="number" min="130" max="210" value="162">
              </div>
              <div class="form-field">
                <label class="form-label" for="m-age">Độ tuổi</label>
                <input class="form-input" id="m-age" type="number" min="15" max="80" value="26">
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="m-activity">Mức độ vận động hàng tuần</label>
              <select class="form-select" id="m-activity">
                <option value="1.2">Văn phòng · Ít vận động</option>
                <option value="1.375" selected>Tập nhẹ 1–3 buổi/tuần (đi bộ, yoga, gym nhẹ)</option>
                <option value="1.55">Tập đều 3–5 buổi/tuần (gym, chạy bộ, pilates)</option>
                <option value="1.725">Tập nặng 6–7 buổi/tuần</option>
              </select>
            </div>

            <div class="macro-field">
              <span class="form-label">Mục tiêu của bạn</span>
              <div class="seg-group seg-group--3" role="group" aria-label="Chọn mục tiêu">
                <button class="seg-btn is-active" type="button" data-goal="cut">Giảm mỡ</button>
                <button class="seg-btn" type="button" data-goal="maintain">Giữ dáng</button>
                <button class="seg-btn" type="button" data-goal="gain">Tăng cơ</button>
              </div>
            </div>

            <div class="form-field">
              <label class="form-label" for="m-name">Tên / Biệt danh in lên thẻ Story (tuỳ chọn)</label>
              <input class="form-input" id="m-name" type="text" maxlength="22" placeholder="Ví dụ: Minh Anh, Tuấn Gym...">
            </div>
          </div>

          <div class="macro-result-box" aria-live="polite">
            <div class="macro-persona" id="out-persona">Hệ Giảm Mỡ Thông Minh</div>
            <div class="macro-kpis">
              <div class="macro-kpi">
                <span class="macro-kpi__lbl">Đạm mục tiêu / ngày</span>
                <strong class="macro-kpi__val is-accent" id="out-protein">101g</strong>
              </div>
              <div class="macro-kpi">
                <span class="macro-kpi__lbl">Calo gợi ý / ngày</span>
                <strong class="macro-kpi__val" id="out-kcal">1.450 kcal</strong>
              </div>
            </div>
            <p class="macro-tdee" id="out-tdee">TDEE ước tính: 1.800 kcal/ngày</p>

            <div class="macro-cake-match">
              <div class="macro-cake-match__head">
                <span class="eyebrow-pill" style="margin-bottom:0;">Gợi ý bữa xế 70g hợp gu</span>
                <a class="menu-card__link" id="out-flavor-link" href="/san-pham/banh-protein-chuoi-matcha/" style="min-height:auto;">Xem thành phần →</a>
              </div>
              <h2 class="macro-cake-match__name" id="out-flavor-name">Bánh Protein Chuối Matcha</h2>
              <div class="macro-cake-match__stats" id="out-flavor-stats">13g đạm · 154 kcal · chỉ 3,6g đường</div>
              <p class="macro-cake-match__reason" id="out-flavor-reason"></p>
              <div class="macro-bar">
                <div class="macro-bar__fill" id="out-pct-bar" style="width:14%;"></div>
              </div>
              <p class="macro-bar__lbl" id="out-pct-text"></p>
            </div>
          </div>
        </div>

        <!-- Right: Live 9:16 Papercraft Story Card Preview + Export -->
        <aside class="macro-card-col">
          <div class="story-preview-frame">
            <canvas id="story-card-canvas" class="story-canvas" width="1080" height="1920" aria-label="Bản xem trước thẻ kết quả macro 9:16 có hình Bé Chúi"></canvas>
          </div>
          <div class="story-actions">
            <button class="btn btn--primary" id="btn-download-card" type="button"><span aria-hidden="true">📥</span><span>Tải thẻ khoe Story (9:16)</span></button>
            <button class="btn btn--secondary" id="btn-share-card" type="button"><span aria-hidden="true">📤</span><span>Chia sẻ nhanh</span></button>
          </div>
          <p class="story-status" id="share-status" hidden role="status" aria-live="polite"></p>
          <div class="story-order-bar">
            <span>Muốn thử ngay vị hợp gu?</span>
            <a href="${BRAND.zaloUrl}" target="_blank" rel="noopener noreferrer">Nhắn Zalo đặt Hộp Dùng Thử 3 Vị →</a>
          </div>
        </aside>
      </div>
    </section>

    <section class="section" style="border-top: 1px solid var(--color-border);">
      <div class="section-head-center">
        <span class="eyebrow-pill">Giải đáp nhanh</span>
        <h2 class="section-title" style="font-size: var(--text-xl);">Câu hỏi thường gặp về lượng đạm &amp; calo.</h2>
      </div>
      <div class="faq-list">
        <details class="faq-item">
          <summary>Mỗi ngày cần ăn bao nhiêu gam đạm (protein) để giảm mỡ giữ cơ?</summary>
          <div class="faq-item__body">Người trưởng thành muốn giữ dáng cần trung bình 1,5g đạm/kg cân nặng mỗi ngày. Khi ăn thâm hụt calo để giảm mỡ giữ cơ, mức lý tưởng là ~1,8g/kg; còn khi tập sức mạnh tăng cơ là ~2,0g/kg.</div>
        </details>
        <details class="faq-item">
          <summary>Công cụ tính calo của Chúi dùng công thức nào?</summary>
          <div class="faq-item__body">Công cụ áp dụng công thức Mifflin-St Jeor chuẩn dinh dưỡng để ước tính năng lượng tiêu hao nền (BMR) và tổng năng lượng mỗi ngày (TDEE) theo giới tính, tuổi, chiều cao, cân nặng và tần suất tập luyện của bạn.</div>
        </details>
        <details class="faq-item">
          <summary>1 Bánh Protein Chuối 70g của Chúi bằng bao nhiêu quả trứng gà?</summary>
          <div class="faq-item__body">Một quả trứng gà cỡ vừa cung cấp khoảng 6g đạm. Một Bánh Protein Chuối Vani 70g của Chúi đạt 15g đạm (chỉ 157 kcal, 4g đường) — tương đương khoảng 2,5 quả trứng gà nhưng mềm ẩm, thơm vani và mở gói ăn ngay tại văn phòng hay phòng tập.</div>
        </details>
      </div>
    </section>

    <section class="section" style="border-top: 1px solid var(--color-border);">
      <div class="section-head-center" style="margin-bottom: 1.75rem;">
        <span class="eyebrow-pill">Góc dinh dưỡng</span>
        <h2 class="section-title" style="font-size: var(--text-xl);">Áp dụng con số macro vào bữa phụ thực tế</h2>
      </div>
      <div class="article-related__grid">
        ${ARTICLES.map(
          (a) => `<a class="article-related__card" href="/goc-dinh-duong/${a.slug}/">
            <span>${esc(a.category)} · ${esc(a.readTime)}</span>
            <strong>${esc(a.title)}</strong>
          </a>`,
        ).join('')}
      </div>
    </section>
  </main>

  ${renderFooter(false)}
  <script type="module" src="/src/scripts/app.js"></script>
  <script type="module" src="/src/scripts/tinh-dam.js"></script>
</body>
</html>`;
}

async function generateIcons() {
  const svgPath = path.resolve('public/favicon.svg');
  const svgBuf = await fs.readFile(svgPath);
  await sharp(svgBuf).resize(32, 32).png().toFile(path.resolve('public/favicon-32x32.png'));
  await sharp(svgBuf).resize(180, 180).png().toFile(path.resolve('public/apple-touch-icon.png'));
}

async function run() {
  await generateIcons();
  await fs.writeFile(path.resolve('index.html'), generateHomeHtml(), 'utf8');
  console.log('Generated index.html');

  const productBaseDir = path.resolve('san-pham');
  await fs.rm(productBaseDir, { recursive: true, force: true });

  for (const product of PRODUCTS) {
    const dir = path.join(productBaseDir, product.slug);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, 'index.html'), generateProductHtml(product), 'utf8');
    console.log(`Generated san-pham/${product.slug}/index.html`);
  }

  const contactDir = path.resolve('lien-he');
  await fs.mkdir(contactDir, { recursive: true });
  await fs.writeFile(path.join(contactDir, 'index.html'), generateContactHtml(), 'utf8');
  console.log('Generated lien-he/index.html');

  const macroDir = path.resolve('tinh-dam');
  await fs.mkdir(macroDir, { recursive: true });
  await fs.writeFile(path.join(macroDir, 'index.html'), generateMacroToolHtml(), 'utf8');
  console.log('Generated tinh-dam/index.html');

  const blogBaseDir = path.resolve('goc-dinh-duong');
  await fs.rm(blogBaseDir, { recursive: true, force: true });
  await fs.mkdir(blogBaseDir, { recursive: true });
  await fs.writeFile(path.join(blogBaseDir, 'index.html'), generateBlogIndexHtml(), 'utf8');
  console.log('Generated goc-dinh-duong/index.html');

  for (const article of ARTICLES) {
    const dir = path.join(blogBaseDir, article.slug);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, 'index.html'), generateArticleHtml(article), 'utf8');
    console.log(`Generated goc-dinh-duong/${article.slug}/index.html`);
  }

  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${BRAND.domain}/`, priority: '1.0' },
    ...PRODUCTS.map((p) => ({ loc: `${BRAND.domain}/san-pham/${p.slug}/`, priority: '0.8' })),
    { loc: `${BRAND.domain}/tinh-dam/`, priority: '0.9' },
    { loc: `${BRAND.domain}/goc-dinh-duong/`, priority: '0.8' },
    ...ARTICLES.map((a) => ({ loc: `${BRAND.domain}/goc-dinh-duong/${a.slug}/`, priority: '0.7' })),
    { loc: `${BRAND.domain}/lien-he/`, priority: '0.7' },
  ];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      (u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`,
    )
    .join('\n')}\n</urlset>\n`;
  await fs.writeFile(path.resolve('public/sitemap.xml'), sitemapXml, 'utf8');
  console.log('Generated public/sitemap.xml');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
