/**
 * Build optimized AVIF, WebP, and JPG assets in public/images/.
 * Uses real studio photos in src/assets/raw/ when present, and falls back
 * to art-directed SVG-to-raster studio compositions in the MỊN palette
 * for any missing slots so every image has crisp dimensions and zero placeholders.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAW_DIR = path.resolve('src/assets/raw');
const OUT_DIR = path.resolve('public/images');

const SPECS = [
  { name: 'hero-cake', width: 1200, height: 1500, theme: 'peanut' },
  { name: 'flavor-vanilla-banana', width: 900, height: 1125, theme: 'peanut' },
  { name: 'flavor-cocoa-hazelnut', width: 900, height: 1125, theme: 'cocoa' },
  { name: 'flavor-matcha-almond', width: 900, height: 1125, theme: 'matcha' },
  { name: 'flavor-oat-latte', width: 900, height: 1125, theme: 'latte' },
  { name: 'flavor-peanut-seasalt', width: 900, height: 1125, theme: 'peanut' },
  { name: 'flavor-passionfruit-chia', width: 900, height: 1125, theme: 'passionfruit' },
  { name: 'ingredients-flatlay', width: 1200, height: 900, theme: 'flatlay' },
];

const THEMES = {
  cocoa: {
    bg: '#EDE5D6',
    plate: '#F6F1E7',
    crust: '#2D211B',
    crumb: '#3E2C23',
    crumbLight: '#5C4236',
    specks: '#C49A6C',
    accent: '#9E3F20',
  },
  latte: {
    bg: '#EBE2D2',
    plate: '#F7F3EA',
    crust: '#6B4A35',
    crumb: '#9E7657',
    crumbLight: '#C5A284',
    specks: '#E8DEC8',
    accent: '#4A3123',
  },
  passionfruit: {
    bg: '#EFE7D6',
    plate: '#F8F4EC',
    crust: '#B87A24',
    crumb: '#DDA543',
    crumbLight: '#ECC16A',
    specks: '#241C18',
    accent: '#C97B18',
  },
  matcha: {
    bg: '#EAE4D7',
    plate: '#F6F1E7',
    crust: '#2E3D2B',
    crumb: '#465B41',
    crumbLight: '#617A5B',
    specks: '#E8DCC6',
    accent: '#384935',
  },
  peanut: {
    bg: '#EDE4D3',
    plate: '#F6F1E7',
    crust: '#9C6334',
    crumb: '#C48A52',
    crumbLight: '#D9A773',
    specks: '#F6F1E7',
    accent: '#B85231',
  },
};

function generateCakeSvg(width, height, themeKey) {
  if (themeKey === 'flatlay') {
    return generateFlatlaySvg(width, height);
  }
  const t = THEMES[themeKey] || THEMES.cocoa;
  const cx = width / 2;
  const cy = height * 0.54;

  // Deterministic crumb & topping specks
  let specks = '';
  for (let i = 0; i < 65; i++) {
    const angle = (i * 137.5 * Math.PI) / 180;
    const rx = ((i * 29) % 190) - 95;
    const ry = ((i * 43) % 130) - 65;
    const x = cx + rx + Math.cos(angle) * 14;
    const y = cy + ry + Math.sin(angle) * 10;
    const r = 1.6 + (i % 4) * 0.85;
    specks += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${t.specks}" opacity="${(0.35 + (i % 5) * 0.12).toFixed(2)}" />`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${t.bg}" />
        <stop offset="100%" stop-color="#DFD5C3" />
      </linearGradient>
      <radialGradient id="plateShadow" cx="50%" cy="55%" r="50%">
        <stop offset="0%" stop-color="#241C18" stop-opacity="0.22" />
        <stop offset="70%" stop-color="#241C18" stop-opacity="0.08" />
        <stop offset="100%" stop-color="#241C18" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="cakeSide" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${t.crumbLight}" />
        <stop offset="45%" stop-color="${t.crumb}" />
        <stop offset="100%" stop-color="${t.crust}" />
      </linearGradient>
      <linearGradient id="cakeTop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${t.crust}" />
        <stop offset="100%" stop-color="${t.crumb}" />
      </linearGradient>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.14  0 0 0 0 0.11  0 0 0 0 0.09  0 0 0 0.045 0" />
      </filter>
    </defs>

    <rect width="${width}" height="${height}" fill="url(#bgGrad)" />
    <!-- Subtle morning window light -->
    <polygon points="0,0 ${width * 0.65},0 ${width * 0.38},${height} 0,${height}" fill="#FFFFFF" opacity="0.22" />

    <!-- Stoneware plate -->
    <ellipse cx="${cx + 22}" cy="${cy + 75}" rx="${width * 0.36}" ry="${height * 0.24}" fill="url(#plateShadow)" />
    <ellipse cx="${cx}" cy="${cy + 36}" rx="${width * 0.33}" ry="${height * 0.21}" fill="${t.plate}" stroke="#D8CEBC" stroke-width="2" />
    <ellipse cx="${cx}" cy="${cy + 38}" rx="${width * 0.27}" ry="${height * 0.17}" fill="none" stroke="#E5DEC9" stroke-width="1.5" />

    <!-- Cake cast shadow -->
    <ellipse cx="${cx + 26}" cy="${cy + 62}" rx="175" ry="74" fill="#241C18" opacity="0.18" />

    <!-- Cake body (editorial cross-section wedge) -->
    <path d="M ${cx - 165} ${cy - 45} L ${cx + 145} ${cy - 65} L ${cx + 165} ${cy + 42} Q ${cx} ${cy + 78} ${cx - 155} ${cy + 48} Z" fill="url(#cakeSide)" />
    <!-- Baked top dome -->
    <path d="M ${cx - 165} ${cy - 45} Q ${cx - 10} ${cy - 135} ${cx + 145} ${cy - 65} Q ${cx} ${cy - 10} ${cx - 165} ${cy - 45} Z" fill="url(#cakeTop)" />
    <!-- Crumb & ingredient texture -->
    ${specks}

    <!-- Second half-slice behind -->
    <path d="M ${cx - 95} ${cy - 125} L ${cx + 115} ${cy - 140} L ${cx + 125} ${cy - 78} Q ${cx + 10} ${cy - 58} ${cx - 90} ${cy - 78} Z" fill="${t.crust}" opacity="0.92" />

    <!-- Whole ingredient accents -->
    <circle cx="${cx - 185}" cy="${cy + 95}" r="14" fill="${t.crust}" />
    <circle cx="${cx - 189}" cy="${cy + 91}" r="4" fill="${t.crumbLight}" opacity="0.5" />
    <circle cx="${cx + 150}" cy="${cy + 108}" r="11" fill="${t.accent}" />
    <circle cx="${cx + 178}" cy="${cy + 92}" r="8" fill="${t.crust}" />

    <rect width="${width}" height="${height}" filter="url(#grain)" />
  </svg>`;
}

function generateFlatlaySvg(width, height) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="linen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F6F1E7" />
        <stop offset="100%" stop-color="#E6DDD0" />
      </linearGradient>
      <filter id="grain2">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.14  0 0 0 0 0.11  0 0 0 0 0.09  0 0 0 0.05 0" />
      </filter>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#linen)" />
    <!-- Ceramic bowls of raw ingredients -->
    <g>
      <circle cx="290" cy="285" r="145" fill="#241C18" opacity="0.1" />
      <circle cx="275" cy="270" r="140" fill="#FBF8F2" stroke="#D5CBB8" stroke-width="2" />
      <circle cx="275" cy="270" r="112" fill="#384935" />
      <circle cx="275" cy="270" r="95" fill="#465C42" opacity="0.7" />
    </g>
    <g>
      <circle cx="625" cy="455" r="168" fill="#241C18" opacity="0.1" />
      <circle cx="605" cy="440" r="162" fill="#FBF8F2" stroke="#D5CBB8" stroke-width="2" />
      <circle cx="605" cy="440" r="132" fill="#D8C8AE" />
      <circle cx="570" cy="410" r="16" fill="#C2AB87" />
      <circle cx="635" cy="425" r="14" fill="#B89E79" />
      <circle cx="595" cy="468" r="15" fill="#C7B28E" />
    </g>
    <g>
      <circle cx="945" cy="275" r="132" fill="#241C18" opacity="0.1" />
      <circle cx="930" cy="260" r="126" fill="#FBF8F2" stroke="#D5CBB8" stroke-width="2" />
      <circle cx="930" cy="260" r="102" fill="#2C201A" />
      <circle cx="910" cy="245" r="12" fill="#4E382E" />
      <circle cx="950" cy="270" r="10" fill="#4E382E" />
    </g>
    <g>
      <circle cx="315" cy="675" r="112" fill="#241C18" opacity="0.1" />
      <circle cx="300" cy="660" r="108" fill="#FBF8F2" stroke="#D5CBB8" stroke-width="2" />
      <circle cx="300" cy="660" r="84" fill="#9E3F20" opacity="0.85" />
    </g>
    <g>
      <circle cx="920" cy="670" r="106" fill="#241C18" opacity="0.08" />
      <circle cx="905" cy="655" r="102" fill="#FBF8F2" stroke="#D5CBB8" stroke-width="2" />
      <circle cx="905" cy="655" r="78" fill="#241C18" opacity="0.88" />
    </g>
    <rect width="${width}" height="${height}" filter="url(#grain2)" />
  </svg>`;
}

async function run() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  for (const spec of SPECS) {
    const rawJpg = path.join(RAW_DIR, `${spec.name}.jpg`);
    const rawPng = path.join(RAW_DIR, `${spec.name}.png`);

    let input;
    try {
      await fs.access(rawJpg);
      input = sharp(rawJpg).resize(spec.width, spec.height, { fit: 'cover', position: 'center' });
      console.log(`Using real photo: ${spec.name}.jpg`);
    } catch {
      try {
        await fs.access(rawPng);
        input = sharp(rawPng).resize(spec.width, spec.height, { fit: 'cover', position: 'center' });
        console.log(`Using real photo: ${spec.name}.png`);
      } catch {
        const svg = generateCakeSvg(spec.width, spec.height, spec.theme);
        input = sharp(Buffer.from(svg));
        console.log(`Rendered art-directed visual: ${spec.name}`);
      }
    }

    await input.clone().avif({ quality: 48, effort: 4 }).toFile(path.join(OUT_DIR, `${spec.name}.avif`));
    await input.clone().webp({ quality: 76 }).toFile(path.join(OUT_DIR, `${spec.name}.webp`));
    await input.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT_DIR, `${spec.name}.jpg`));

    // Responsive 800w mobile variant
    const h800 = Math.round((spec.height / spec.width) * 800);
    await input.clone().resize(800, h800).avif({ quality: 46, effort: 4 }).toFile(path.join(OUT_DIR, `${spec.name}-800.avif`));
    await input.clone().resize(800, h800).webp({ quality: 74 }).toFile(path.join(OUT_DIR, `${spec.name}-800.webp`));
  }

  console.log('All images built in public/images/');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
