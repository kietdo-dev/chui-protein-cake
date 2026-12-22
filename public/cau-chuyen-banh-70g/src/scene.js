/**
 * Tiệm Bánh Chúi — 3D Papercraft Pop-Up Storybook World & StoryEngine.
 * Uses xikhar/papercraft harness.js + paperkit-3d.js + paper-life.js.
 */
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS } from './harness.js';
import { SPREADS, FLAVORS } from './story-data.js';
import {
  PAL,
  moundOutline,
  hillPeakOutline,
  hillLayerPaint,
  makeCoverBook,
  makeBeChui,
  makeBakerFriend,
  bananaPalmPiece,
  matchaTreePiece,
  makeVanillaBush,
  oatTuftPiece,
  flowerPatchPiece,
  sunOnStickPiece,
  cloudOnStickPiece,
  benchPiece,
  badSnacksPiece,
  labaBunchPiece,
  foldingFrondPiece,
  makeBakeryCottage,
  makeCakePedestal,
  plaquePiece,
  makeGiftBox,
  fencePiece,
} from './pieces.js';

export function buildChuiWorld() {
  const CUSTOM_MOODS = {
    ...MOODS,
    slump: {
      key: '#b6c0d8',
      ki: 2.0,
      dir: [-0.65, 0.85, 0.5],
      fill: '#8e96b6',
      fi: 1.05,
      sky: '#c6cde0',
      skyG: '#787a8c',
      si: 0.65,
      leak: '#5a527a',
      glow: 0.2,
      lamp: 0,
      post: {
        exposure: 0.78,
        tint: [0.97, 0.98, 1.04],
        saturation: 0.72,
        haze: '#9ca4b8',
        vignette: 0.08,
        vignetteColor: '#25243a',
      },
    },
    oven: {
      key: '#ffd199',
      ki: 2.85,
      dir: [-0.82, 0.82, 0.55],
      fill: '#e6c2a0',
      fi: 0.86,
      sky: '#ffe9c8',
      skyG: '#9f7f62',
      si: 0.44,
      leak: '#8c4824',
      glow: 1.25,
      lamp: 5.5,
      post: {
        exposure: 0.86,
        tint: [1.04, 0.985, 0.96],
        saturation: 1.03,
        haze: '#dfb984',
        vignette: 0.05,
      },
    },
    golden: {
      key: '#ffc688',
      ki: 3.35,
      dir: [-0.85, 0.52, 0.5],
      fill: '#b9bcd8',
      fi: 0.8,
      sky: '#ffe6c8',
      skyG: '#8a7a70',
      si: 0.42,
      leak: '#8f5034',
      glow: 0.95,
      lamp: 3.2,
      post: {
        exposure: 0.88,
        tint: [1.04, 0.99, 0.97],
        saturation: 1.04,
        haze: '#e6c08a',
        vignette: 0.05,
      },
    },
  };

  const BOUNDS = { x0: -68, x1: 68, z0: -52, z1: 42 };
  const H = createHarness({
    bounds: BOUNDS,
    ground: PAL.ground,
    stock: '#f7f0e2',
    autoOpen: false,
    roam: true,
    crossTurn: 36,
    view: { pitch: 45, dist: 44, target: [-30, 1.8, 4], fov: 26 },
    light: {
      key: '#ffdcb2',
      keyIntensity: 3.0,
      fill: '#f2dcc2',
      fillIntensity: 0.8,
      leak: '#9c5e2c',
      shadowExtent: 46,
      distance: 95,
      mapSize: 2048,
    },
    lens: {
      haze: '#dcc598',
      hazeStart: 36,
      hazeEnd: 96,
      hazeAmount: 0.26,
      focusBand: 0.34,
      ramp: 0.32,
      maxBlur: 15,
      greenDesat: 0.22,
    },
    moods: CUSTOM_MOODS,
  });

  // ---- 1. Winding S-curve storybook path across all 5 scenic zones ------------------
  const pathCtrl = [
    [-46, 12],
    [-32, 6],
    [-22, 1.5],
    [-14.5, 4.5],
    [-5.5, 0.5],
    [1.8, -5.0],
    [10.2, -11.5],
    [18.8, -8.2],
    [26.5, -10.5],
    [33.5, -3.5],
    [45.0, -7.5],
  ];
  const mainLane = P2.pathLine(pathCtrl, { step: 0.6 });

  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([PAL.washSage, PAL.washOat, PAL.washOat, PAL.washWarm, PAL.washSage]);

    // Torn orchard & bakery meadow patches
    const patches = [
      [-30, 4, 18, 13, 0.14, PAL.washWarm],
      [-14, 3, 15, 11, -0.18, PAL.orchard],
      [2, -6, 19, 14, 0.16, PAL.orchard],
      [18.5, -11, 18, 14, -0.12, PAL.washWarm],
      [33.5, -4, 18, 13, 0.1, PAL.washWarm],
    ];
    for (const [px, pz, pw, pd, pa, col] of patches) {
      const ca = Math.cos(pa), sa = Math.sin(pa);
      const rot = ([u, v]) => [px + u * ca - v * sa, pz + u * sa + v * ca];
      torn([[-pw / 2, -pd / 2], [pw / 2, -pd / 2], [pw / 2, pd / 2], [-pw / 2, pd / 2]].map(rot), P2.rgba(col, 0.72));
    }

    // Winding cream flour-cobble storybook lane
    torn(bandOf(mainLane.pts, 1.85), PAL.path, 'rgba(255,248,232,0.8)');
    line(mainLane.pts, 1.05, P2.rgba('#faf2dc', 0.55));

    // Fine pebble & oat grit dots inside the lane
    for (let i = 0; i < mainLane.pts.length; i++) {
      const [lx, lz] = mainLane.pts[i];
      for (let k = 0; k < 4; k++) {
        const ox = lx + (rnd() - 0.5) * 3.0;
        const oz = lz + (rnd() - 0.5) * 3.0;
        const r = (0.05 + rnd() * 0.06) * ppu;
        g.fillStyle = rnd() < 0.6 ? P2.rgba('#c9b388', 0.55) : P2.rgba('#fff8e8', 0.75);
        g.beginPath();
        g.ellipse(X(ox), Z(oz), r * 1.3, r, rnd() * 3, 0, 7);
        g.fill();
      }
    }

    // Clustered botanical grass ticks & tiny blossoms in drifts
    drifts((x, y) => {
      if (rnd() < 0.72) {
        g.strokeStyle = P2.rgba(rnd() < 0.5 ? '#6d824b' : '#8d9d5b', 0.7);
        g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + (rnd() - 0.5) * 3.2, y - 4.5 - rnd() * 5);
        g.stroke();
      } else {
        g.fillStyle = rnd() < 0.55 ? '#f6ecd5' : '#e2b546';
        for (let q = 0; q < 5; q++) {
          const t = (q / 5) * Math.PI * 2;
          g.beginPath();
          g.arc(x + Math.cos(t) * 2.1, y + Math.sin(t) * 2.1, 1.5, 0, 7);
          g.fill();
        }
      }
    }, { n: 7500 });
  }, { ppu: 18 });

  // ---- 2. Shared stamped prints for fast build (<2.5s) & rich density ---------------
  const rnd = P2.rng(7015);
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const between = (a, b) => a + rnd() * (b - a);

  const palmVariants = [0, 1, 2, 3].map(() => {
    const [pts, paint] = bananaPalmPiece(rnd, between(7.2, 8.8));
    return { pts, mat: H.printed(pts, paint, { res: 0.85, cross: true }) };
  });
  const teaVariants = [0, 1, 2].map(() => {
    const [pts, paint] = matchaTreePiece(rnd, between(6.5, 8.0));
    return { pts, mat: H.printed(pts, paint, { res: 0.85, cross: true }) };
  });
  const oatVariants = [0, 1, 2].map(() => {
    const [pts, paint] = oatTuftPiece(rnd, between(2.8, 3.8), between(1.9, 2.5));
    return { pts, mat: H.printed(pts, paint, { res: 0.85 }) };
  });
  const flowerVariants = [0, 1, 2].map(() => {
    const [pts, paint] = flowerPatchPiece(rnd, between(4.2, 5.2), between(1.7, 2.2));
    return { pts, mat: H.printed(pts, paint, { res: 0.85 }) };
  });
  const [fencePts, fencePaint] = fencePiece(5.0, 1.85);
  const fenceMat = H.printed(fencePts, fencePaint, { res: 0.85 });

  // Track which hinges stay folded flat until triggered by a story beat
  const hiddenAtStart = new Set();

  // ---- 3. ZONE 0 — COVER SPREAD (x = -30, z = 4) ------------------------------------
  const coverBook = makeCoverBook(H, 41);
  const coverBookHandle = H.popup(null, null, {
    node: coverBook.node,
    height: coverBook.height,
    x: -30,
    z: 4.5,
    yaw: -0.1,
    level: true,
    order: 2.0,
  });

  // Mini Bé Chúi + Cover Vanilla Cake standing right on top of the hardcover book!
  const coverChui = makeBeChui(H, 205, { scale: 0.92 });
  const coverChuiHandle = H.popup(null, null, {
    node: coverChui.node,
    height: coverChui.height,
    x: -2.6,
    z: -1.1,
    yaw: 0.14,
    parent: coverBook.node.userData.top,
    order: 4.2,
  });

  const coverCake = makeCakePedestal(H, 'vani', 501);
  const coverCakeHandle = H.popup(null, null, {
    node: coverCake.node,
    height: coverCake.height,
    x: 2.8,
    z: -0.9,
    yaw: -0.18,
    scale: 0.82,
    parent: coverBook.node.userData.top,
    order: 4.6,
  });

  // Smiling sun & fluffy clouds framing the Cover & Zones 1–4
  const [sunPts, sunPaint] = sunOnStickPiece();
  const sunMat = H.printed(sunPts, sunPaint, { res: 0.95 });
  const [cloudPts, cloudPaint] = cloudOnStickPiece({ storm: false, h: 6.2 });
  const cloudMat = H.printed(cloudPts, cloudPaint, { res: 0.85 });
  const [stormPts, stormPaint] = cloudOnStickPiece({ storm: true, h: 6.4 });
  const stormMat = H.printed(stormPts, stormPaint, { res: 0.9 });

  const sunCover = H.popup(sunPts, null, { materials: sunMat, x: -23.5, z: -6.5, yaw: 0.1, sway: 0.25 });
  const sunZone1 = H.popup(sunPts, null, { materials: sunMat, x: -9.5, z: -7.5, yaw: -0.08, sway: 0.25 });
  const sunZone2 = H.popup(sunPts, null, { materials: sunMat, x: 9.5, z: -17.5, yaw: 0.05, sway: 0.25 });
  const sunZone4 = H.popup(sunPts, null, { materials: sunMat, x: 38.5, z: -15.5, yaw: -0.12, sway: 0.25 });

  const fluffyClouds = [
    H.popup(cloudPts, null, { materials: cloudMat, x: -37.5, z: -6.0, sway: 0.22 }),
    H.popup(cloudPts, null, { materials: cloudMat, x: -18.5, z: -6.8, sway: 0.22 }),
    H.popup(cloudPts, null, { materials: cloudMat, x: -3.5, z: -15.5, sway: 0.22 }),
    H.popup(cloudPts, null, { materials: cloudMat, x: 25.5, z: -21.0, sway: 0.22 }),
    H.popup(cloudPts, null, { materials: cloudMat, x: 29.0, z: -15.0, sway: 0.22 }),
  ];

  // Storm clouds (Zone 1 — folded flat until Spread 2 slump!)
  const stormCloudA = H.popup(stormPts, null, { materials: stormMat, x: -17.8, z: -5.8, yaw: 0.08, sway: 0.3 });
  const stormCloudB = H.popup(stormPts, null, { materials: stormMat, x: -11.4, z: -5.4, yaw: -0.1, sway: 0.3 });
  hiddenAtStart.add(stormCloudA);
  hiddenAtStart.add(stormCloudB);

  // ---- 4. TRAVELING BÉ CHÚI HERO (glides smoothly from Zone 1 → Zone 4) -------------
  const beChui = makeBeChui(H, 211, { scale: 1.02 });
  const beChuiHandle = H.popup(null, null, {
    node: beChui.node,
    height: beChui.height,
    x: -16.5,
    z: 3.6,
    yaw: 0.16,
    order: 3.5,
  });

  // ---- 5. ZONE 1 — 3 PM SLUMP CORNER (x = -15, z = 3) -------------------------------
  const [benchPts, benchPaint] = benchPiece();
  H.popup(benchPts, benchPaint, { x: -17.6, z: 0.6, yaw: 0.22 });
  const [snackPts, snackPaint] = badSnacksPiece();
  const badSnacksHandle = H.popup(snackPts, snackPaint, { x: -12.6, z: 3.0, yaw: -0.18 });

  // ---- 6. ZONE 2 — LABA BANANA GROVE & MADAGASCAR VANILLA GARDEN (x = 2, z = -6) ----
  const [bunchPts, bunchPaint] = labaBunchPiece();
  const labaBunchHandle = H.popup(bunchPts, bunchPaint, { x: 2.8, z: -4.8, yaw: -0.14 });

  // Easter-egg Baker Chúi peeking behind a vanilla bush!
  const baker = makeBakerFriend(H, 275);
  const bakerHandle = H.popup(null, null, {
    node: baker.node,
    height: baker.height,
    x: -2.2,
    z: -9.8,
    yaw: 0.16,
    order: 4.0,
  });
  const bakerBush = makeVanillaBush(H, rnd, -2.0, -8.5, 1.05, 1);
  H.popup(null, null, { node: bakerBush.node, height: bakerBush.height, x: -2.0, z: -8.5, yaw: 0.08, sway: 0.4 });

  // ---- 7. ZONE 3 — XƯỞNG NƯỚNG CHÚI 165°C + FOLDING BANANA FRONDS (x = 18.5, z = -12)
  const bakery = makeBakeryCottage(H, 415);
  const bakeryHandle = H.popup(null, null, {
    node: bakery.node,
    height: bakery.height,
    x: 18.6,
    z: -13.6,
    yaw: -0.14,
    level: true,
    order: 4.2,
  });
  // Warm practical oven lamps at the bakery door & window!
  H.lamp(19.6, 2.5, -10.0, 1.2, 14);
  H.lamp(16.8, 2.3, -10.3, 0.9, 12);

  // Two lush foreground banana-leaf barrier fronds hiding the bakery on Spread 4!
  const [frondLPts, frondLPaint] = foldingFrondPiece(rnd, 1);
  const [frondRPts, frondRPaint] = foldingFrondPiece(rnd, -1);
  const frondL = H.popup(frondLPts, frondLPaint, { x: 15.8, z: -9.4, yaw: 0.12, sway: 0.45, order: 5.0 });
  const frondR = H.popup(frondRPts, frondRPaint, { x: 20.4, z: -9.8, yaw: -0.14, sway: 0.45, order: 5.1 });

  // Pop-up "165°C · 16 PHÚT" oven plaque (starts folded flat, pops up when oven tapped!)
  const [ovenPlaquePts, ovenPlaquePaint] = plaquePiece('165°C · 16 PHÚT', 'NƯỚNG ĐỐI LƯU MỀM ẨM', PAL.terracotta);
  const ovenPlaqueHandle = H.popup(ovenPlaquePts, ovenPlaquePaint, { x: 13.0, z: -10.8, yaw: 0.25 });
  hiddenAtStart.add(ovenPlaqueHandle);

  // 3 Flavor Cake Pedestals in front of the bakery (Spread 6!)
  const pedVani = makeCakePedestal(H, 'vani', 511);
  const pedSocola = makeCakePedestal(H, 'socola', 521);
  const pedMatcha = makeCakePedestal(H, 'matcha', 531);

  const cakeHandles = {
    vani: H.popup(null, null, { node: pedVani.node, height: pedVani.height, x: 15.6, z: -6.4, yaw: 0.18, order: 5.5 }),
    socola: H.popup(null, null, { node: pedSocola.node, height: pedSocola.height, x: 19.3, z: -5.8, yaw: -0.02, order: 5.6 }),
    matcha: H.popup(null, null, { node: pedMatcha.node, height: pedMatcha.height, x: 23.0, z: -6.4, yaw: -0.18, order: 5.7 }),
  };

  // ---- 8. ZONE 4 — 7-DAY GIFT BOX & GOLDEN CELEBRATION MEADOW (x = 33, z = -4) ------
  const giftBox = makeGiftBox(H, 611);
  const giftBoxHandle = H.popup(null, null, {
    node: giftBox.node,
    height: giftBox.height,
    x: 30.8,
    z: -4.4,
    yaw: 0.22,
    level: true,
  });

  const [sevenPts, sevenPaint] = plaquePiece('7 NGÀY TƯƠI', '0% CHẤT BẢO QUẢN', PAL.matcha);
  const sevenDayPlaqueHandle = H.popup(sevenPts, sevenPaint, { x: 35.6, z: -7.2, yaw: -0.22 });
  hiddenAtStart.add(sevenDayPlaqueHandle);

  // Second cheering Baker friend at the golden finale
  const bakerEnd = makeBakerFriend(H, 289);
  const bakerEndHandle = H.popup(null, null, {
    node: bakerEnd.node,
    height: bakerEnd.height,
    x: 37.8,
    z: -5.2,
    yaw: -0.24,
  });

  // ---- 9. Dalat Nested Hills backdrop along far edge (so no void ever shows!) -------
  const hillCoords = [
    [-46, -24, 24, 13], [-24, -26, 26, 14], [-2, -28, 28, 15],
    [20, -30, 28, 15], [42, -26, 26, 14], [56, -22, 22, 12],
  ];
  for (const [hx, hz, hw, hh] of hillCoords) {
    const layers = [0, 1, 2].map((k) => ({
      pts: hillPeakOutline(rnd, hw * (1 - k * 0.14), hh * (1 - k * 0.2), (k % 2 ? 0.16 : -0.1)),
      paint: hillLayerPaint(P2.shade(PAL.hillFar, -0.12 + k * 0.12)),
      d: k * 2.2,
    }));
    H.stack(hx, hz, layers, { yaw: (rnd() - 0.5) * 0.2, res: 0.65 });
  }

  // ---- 10. Scenic Trees, Bushes, Fences & Foreground Blurred Miniature Cards --------
  // Keep hero stage clearings open while packing the rest richly!
  const clearings = [
    [-30, 4.5, 9.2],   // Cover book
    [-15, 2.8, 6.8],   // Slump bench + snacks
    [1.8, -5.5, 6.2],  // Banana grove center
    [18.6, -13.2, 8.2],// Bakery cottage
    [19.3, -6.4, 6.8], // 3 cake pedestals
    [33.0, -4.4, 7.6], // Celebration & gift box
  ];
  const isClear = (x, z, pad = 0) =>
    mainLane.dist(x, z) > 2.3 + pad &&
    clearings.every(([cx, cz, r]) => Math.hypot(x - cx, z - cz) > r + pad);

  // Hand-placed wooden fences framing the meadow path
  for (const [fx, fz, fy] of [
    [-22.5, -2.5, 0.3], [-9.2, -3.2, -0.25], [8.6, -4.6, 0.2], [26.8, -11.5, -0.2], [38.2, -0.5, 0.3],
  ]) {
    H.popup(fencePts, null, { materials: fenceMat, x: fx, z: fz, yaw: fy });
  }

  // Hand-placed hero banana palms & matcha tea trees around every zone
  const curatedTrees = [
    [-40, 2, 'palm'], [-39, -6, 'tea'], [-23, 10, 'palm'], [-22, -5, 'palm'],
    [-19, -4, 'tea'], [-7, 7, 'palm'], [-6, -8, 'palm'], [-3, 3, 'tea'],
    [7, -14, 'palm'], [8, -2, 'palm'], [11, -4, 'tea'], [12, -16, 'palm'],
    [25, -15, 'tea'], [24.8, -0.8, 'palm'], [29, -15, 'palm'], [40, -10, 'palm'],
    [41, 2, 'tea'], [45, -3, 'palm'], [-36, 12, 'palm'], [-10, 11, 'tea'],
    [4, 4, 'palm'], [14, 2, 'tea'], [24, 6, 'palm'], [40, 7, 'palm'],
  ];
  for (const [tx, tz, kind] of curatedTrees) {
    const v = kind === 'palm' ? pick(palmVariants) : pick(teaVariants);
    H.popup(v.pts, null, {
      materials: v.mat,
      cross: true,
      x: tx,
      z: tz,
      scale: between(0.85, 1.12),
      sway: 0.72,
    });
  }

  // Dense natural clusters of bushes, oat tufts & flowers across the diorama
  for (let i = 0; i < 95; i++) {
    const x = between(-52, 52);
    const z = between(-22, 18);
    if (!isClear(x, z, 0.6)) continue;
    const roll = rnd();
    if (roll < 0.24) {
      const v = pick(palmVariants);
      H.popup(v.pts, null, { materials: v.mat, cross: true, x, z, scale: between(0.75, 1.05), sway: 0.7 });
    } else if (roll < 0.42) {
      const v = pick(teaVariants);
      H.popup(v.pts, null, { materials: v.mat, cross: true, x, z, scale: between(0.78, 1.02), sway: 0.65 });
    } else if (roll < 0.56) {
      const b = makeVanillaBush(H, rnd, x, z, between(0.72, 0.98), 0.75);
      H.popup(null, null, { node: b.node, height: b.height, x, z, sway: 0.45 });
    } else if (roll < 0.8) {
      const v = pick(oatVariants);
      H.popup(v.pts, null, { materials: v.mat, x, z, scale: between(0.8, 1.25), sway: 0.85 });
    } else {
      const v = pick(flowerVariants);
      H.popup(v.pts, null, { materials: v.mat, x, z, scale: between(0.8, 1.15), sway: 0.75 });
    }
  }

  // Big blurred foreground oat/flower cards along near bottom edge to sell miniature tilt-shift scale!
  for (let x = -46; x <= 48; x += 7.5) {
    const z = 14 + (rnd() - 0.5) * 4;
    if (Math.hypot(x - (-30), z - 4.5) < 11) continue;
    const v = rnd() < 0.55 ? pick(oatVariants) : pick(flowerVariants);
    H.popup(v.pts, null, { materials: v.mat, x, z, scale: between(1.3, 1.65), sway: 0.85 });
  }

  // ---- 11. Living Paper World (4 kinds via paper-life.js!) --------------------------
  const life = createLife({
    scene: H.scene,
    camera: H.camera,
    heroHeight: 3.6,
    seed: 7015,
    wind: [0.85, 0.25],
    box: { w: 28, d: 24, h: 7.5 },
  });
  // 1) Falling golden banana-blossom & cream petals
  life.fallers({
    count: 26,
    cut: 'petal',
    colors: [PAL.bananaLight, PAL.vanillaCream, '#eec280'],
    size: [0.16, 0.26],
    fall: [0.55, 0.95],
    sway: 0.6,
  });
  // 2) Paper celebration confetti (subtle floating paper scraps)
  life.fallers({
    count: 16,
    cut: 'confetti',
    colors: [PAL.terracotta, PAL.banana, PAL.matchaLight, PAL.vanillaCream],
    size: [0.13, 0.2],
    fall: [0.45, 0.8],
    sway: 0.75,
  });
  // 3) Fluttering paper butterflies around the banana & vanilla grove
  life.flyers({
    count: 6,
    colors: [PAL.bananaLight, PAL.vanillaCream, '#e49a6e'],
    size: [0.22, 0.3],
    speed: [0.65, 1.05],
    anchors: [[-28, 4], [2, -5], [18, -9], [33, -4]],
  });
  // 4) Rising spiral paper aroma puffs from the 165°C bakery chimney!
  life.puffs({
    emitters: [[21.1, 8.8, -13.6]],
    count: 10,
    colors: [PAL.vanillaCream, '#efe1c2'],
    size: [0.28, 0.52],
    rise: [0.65, 1.0],
  });

  // ---- 12. Story State, Camera Controller, Mood Blender & 3D Projection -------------
  const HERO_SPOTS = {
    cover: [-16.5, 3.6, 0.16],
    p1: [-16.2, 3.2, 0.22],
    p2: [-15.2, 2.8, 0.15],
    p3: [-1.2, -4.6, 0.22],
    p4: [12.4, -7.2, 0.35],
    p5: [14.8, -8.2, 0.28],
    p6: [13.2, -5.8, 0.32],
    p7: [27.6, -3.4, 0.24],
    p8: [34.4, -3.4, 0.04],
    end: [34.4, -3.4, 0.04],
  };

  let spreadIdx = 0;
  const completed = new Set();
  let p2Taps = 0;
  let bakeryRevealed = false;
  let ovenBaked = false;
  const tastedFlavors = new Set();

  // Smooth camera state
  const camCur = {
    tx: SPREADS[0].camera.target[0],
    ty: SPREADS[0].camera.target[1],
    tz: SPREADS[0].camera.target[2],
    dist: SPREADS[0].camera.dist,
    pitch: SPREADS[0].camera.pitch,
    yaw: SPREADS[0].camera.yaw,
  };
  let camGoal = { ...camCur };
  let heroGoal = { x: HERO_SPOTS.p1[0], z: HERO_SPOTS.p1[1], yaw: HERO_SPOTS.p1[2] };
  let heroCur = { ...heroGoal };
  let bakerPop = 0;

  // Mood transition state
  let moodFrom = 'day';
  let moodTo = 'day';
  let moodT = 1;

  function setMood(nextMood) {
    if (nextMood === moodTo) return;
    moodFrom = moodTo;
    moodTo = nextMood;
    moodT = 0;
  }

  // Projection listener callback set by ui.js
  let onFrameProject = null;
  const _projV = new THREE.Vector3();

  function projectWorld(x, y, z) {
    _projV.set(x, y, z).project(H.camera);
    const rect = H.renderer.domElement.getBoundingClientRect();
    return {
      x: rect.left + (_projV.x * 0.5 + 0.5) * rect.width,
      y: rect.top + (-_projV.y * 0.5 + 0.5) * rect.height,
      visible: _projV.z < 1 && _projV.x > -1.15 && _projV.x < 1.15 && _projV.y > -1.15 && _projV.y < 1.15,
    };
  }

  function bounceHinge(h, impulse = 2.8) {
    if (!h?.spring) return;
    h.spring.v = (h.spring.v || 0) + impulse;
    h.spring.still = false;
  }

  function applySpreadWorld(idx) {
    const sp = SPREADS[idx];
    camGoal = {
      tx: sp.camera.target[0],
      ty: sp.camera.target[1],
      tz: sp.camera.target[2],
      dist: sp.camera.dist,
      pitch: sp.camera.pitch,
      yaw: sp.camera.yaw,
    };

    const hs = HERO_SPOTS[sp.id];
    if (hs) {
      heroGoal = { x: hs[0], z: hs[1], yaw: hs[2] };
    }

    // Emotional mood & weather hinges
    if (sp.id === 'p2' && !completed.has('p2')) {
      setMood('slump');
      H.fold(sunZone1, false, 0.05);
      H.fold(stormCloudA, true, 0.15);
      H.fold(stormCloudB, true, 0.25);
      beChui.node.userData.anim.setMode('droop');
    } else {
      const targetMood = completed.has(sp.id) && sp.moodDone ? sp.moodDone : sp.mood;
      setMood(targetMood);
      H.fold(sunZone1, true, 0.05);
      H.fold(stormCloudA, false, 0.04);
      H.fold(stormCloudB, false, 0.08);
      if (sp.id === 'p8' || sp.id === 'end') {
        beChui.node.userData.anim.setMode(completed.has('p8') || sp.id === 'end' ? 'celebrate' : 'idle');
      } else {
        beChui.node.userData.anim.setMode('idle');
      }
    }

    // Spread 4 banana frond reveal state
    if (sp.id === 'p4' && !bakeryRevealed) {
      H.fold(frondL, true, 0.05);
      H.fold(frondR, true, 0.12);
      H.fold(bakeryHandle, false, 0.02);
    } else if (idx >= 5 || bakeryRevealed) {
      H.fold(frondL, false, 0.04);
      H.fold(frondR, false, 0.1);
      H.fold(bakeryHandle, true, 0.14);
    }

    // Spread 5 oven plaque
    H.fold(ovenPlaqueHandle, ovenBaked && idx >= 5, 0.1);

    // Spread 7 7-day plaque
    H.fold(sevenDayPlaqueHandle, completed.has('p7') && idx >= 7, 0.1);
  }

  // Camera controller
  const DEG = Math.PI / 180;
  H.setCameraController((time, dt, ctx) => {
    const stepDt = Math.min(dt, 0.05);
    // Calm storybook page-turn camera glide
    const k = 1 - Math.exp(-stepDt * 2.6);
    camCur.tx += (camGoal.tx - camCur.tx) * k;
    camCur.ty += (camGoal.ty - camCur.ty) * k;
    camCur.tz += (camGoal.tz - camCur.tz) * k;
    camCur.dist += (camGoal.dist - camCur.dist) * k;
    camCur.pitch += (camGoal.pitch - camCur.pitch) * k;
    camCur.yaw += (camGoal.yaw - camCur.yaw) * k;

    // Responsive zoom adjustment on portrait screens so diorama subjects fill nicely
    const aspect = ctx.frame.aspect || 1.6;
    const distScale = aspect < 0.85 ? 1.18 : aspect < 1.1 ? 1.08 : 1.0;
    const dist = camCur.dist * distScale;

    // Gentle hand-set tripod breathing drift
    const driftX = Math.sin(time * 0.35) * 0.14;
    const driftY = Math.cos(time * 0.45) * 0.07;
    const yawRad = camCur.yaw * DEG;
    const pitRad = camCur.pitch * DEG;

    ctx.target.set(camCur.tx, camCur.ty, camCur.tz);
    ctx.camera.position.set(
      camCur.tx + Math.sin(yawRad) * Math.cos(pitRad) * dist + driftX,
      camCur.ty + Math.sin(pitRad) * dist + driftY,
      camCur.tz + Math.cos(yawRad) * Math.cos(pitRad) * dist
    );
    ctx.camera.lookAt(ctx.target);
    ctx.camera.updateMatrixWorld();
    ctx.fitShadow(ctx.lights, ctx.target);

    // Smooth mood blending
    if (moodT < 1) {
      moodT = Math.min(1, moodT + stepDt * 1.1);
      const ease = moodT * moodT * (3 - 2 * moodT);
      H.mixMood(moodFrom, moodTo, ease);
    }

    // Calm, natural speed-clamped stroll for Bé Chúi between scenes (never zips or teleports!)
    const dx = heroGoal.x - heroCur.x;
    const dz = heroGoal.z - heroCur.z;
    const rem = Math.hypot(dx, dz);
    let heroSpeed = 0;
    if (rem > 0.02 && stepDt > 0) {
      const maxSpeed = 6.2; // gentle storybook stroll (units/sec)
      const desiredSpeed = Math.min(maxSpeed, rem * 1.65);
      const step = Math.min(rem, desiredSpeed * stepDt);
      heroCur.x += (dx / rem) * step;
      heroCur.z += (dz / rem) * step;
      heroSpeed = step / stepDt;
    }
    const yk = 1 - Math.exp(-stepDt * 3.2);
    heroCur.yaw += (heroGoal.yaw - heroCur.yaw) * yk;
    beChuiHandle.group.position.x = heroCur.x;
    beChuiHandle.group.position.z = heroCur.z;
    beChuiHandle.group.rotation.y = heroCur.yaw;

    // Update mascot animations with live walking cadence
    coverChui.node.userData.anim.update(stepDt, time, 0);
    beChui.node.userData.anim.update(stepDt, time, heroSpeed);

    // Easter egg baker pop-up spring
    if (bakerPop > 0) {
      bakerPop = Math.max(0, bakerPop - dt * 0.35);
      bakerHandle.group.position.y = 0.02 + Math.sin(Math.min(1, bakerPop * 3) * Math.PI * 0.5) * 0.85;
    } else {
      bakerHandle.group.position.y = 0.02;
    }

    // Living paper world update
    life.update(dt, ctx.target);

    // Project 3D tapzones & markers for HUD
    if (onFrameProject) {
      onFrameProject();
    }
  });

  H.start();

  // Raise all initial world pieces in a crisp flat-stack wave!
  function openInitialWorld() {
    const maxOrder = Math.max(...H.hinges.map((h) => h.order));
    for (const h of H.hinges) {
      if (hiddenAtStart.has(h)) {
        h.reset(0);
        continue;
      }
      const d = 0.08 + (h.order / Math.max(1, maxOrder)) * 0.95 + h.jit;
      H.fold(h, true, d);
    }
  }
  openInitialWorld();

  // ---- Public StoryEngine API -------------------------------------------------------
  return {
    H,
    getSpreadIndex: () => spreadIdx,
    getSpread: () => SPREADS[spreadIdx],
    getHeroPos: () => ({ x: heroCur.x, z: heroCur.z }),
    isCompleted: (id) => completed.has(id),
    getP2Taps: () => p2Taps,
    getTastedFlavors: () => tastedFlavors,
    isBakeryRevealed: () => bakeryRevealed,
    isOvenBaked: () => ovenBaked,
    projectWorld,
    setProjectCallback(fn) {
      onFrameProject = fn;
    },

    goTo(idx) {
      const clamped = Math.max(0, Math.min(SPREADS.length - 1, idx));
      spreadIdx = clamped;
      applySpreadWorld(spreadIdx);
      return SPREADS[spreadIdx];
    },

    restartStory() {
      completed.clear();
      p2Taps = 0;
      bakeryRevealed = false;
      ovenBaked = false;
      tastedFlavors.clear();
      spreadIdx = 0;
      applySpreadWorld(0);
      H.fold(coverBookHandle, true, 0.05);
      bounceHinge(coverChuiHandle, 2.5);
      bounceHinge(coverCakeHandle, 2.2);
    },

    // Interactive scene beats
    triggerP1Inspect() {
      completed.add('p1');
      beChui.node.userData.anim.setMode('shake');
      bounceHinge(badSnacksHandle, 2.2);
      return { done: true };
    },

    triggerP2Cheer() {
      p2Taps = Math.min(3, p2Taps + 1);
      beChui.node.userData.anim.setMode('hop');
      if (p2Taps >= 3) {
        completed.add('p2');
        setMood('day');
        H.fold(stormCloudA, false, 0.04);
        H.fold(stormCloudB, false, 0.12);
        H.fold(sunZone1, true, 0.22);
        return { taps: p2Taps, done: true };
      }
      return { taps: p2Taps, done: false };
    },

    triggerP3Solved() {
      completed.add('p3');
      bounceHinge(labaBunchHandle, 3.4);
      beChui.node.userData.anim.setMode('hop');
    },

    triggerP4Reveal() {
      bakeryRevealed = true;
      completed.add('p4');
      H.fold(frondL, false, 0.04);
      H.fold(frondR, false, 0.12);
      H.fold(bakeryHandle, true, 0.24);
      beChui.node.userData.anim.setMode('hop');
    },

    triggerP5Bake() {
      ovenBaked = true;
      completed.add('p5');
      setMood('oven');
      H.fold(ovenPlaqueHandle, true, 0.12);
      bounceHinge(bakeryHandle, 1.8);
      beChui.node.userData.anim.setMode('hop');
    },

    triggerP6Taste(flavorKey) {
      tastedFlavors.add(flavorKey);
      bounceHinge(cakeHandles[flavorKey], 3.4);
      beChui.node.userData.anim.setMode('hop');
      if (tastedFlavors.size >= 3) {
        completed.add('p6');
      }
      return {
        flavor: FLAVORS[flavorKey],
        count: tastedFlavors.size,
        done: tastedFlavors.size >= 3,
      };
    },

    triggerP7Solved() {
      completed.add('p7');
      H.fold(sevenDayPlaqueHandle, true, 0.14);
      bounceHinge(giftBoxHandle, 2.8);
      beChui.node.userData.anim.setMode('hop');
    },

    triggerP8Celebrate() {
      completed.add('p8');
      beChui.node.userData.anim.setMode('celebrate');
      bounceHinge(bakerEndHandle, 2.8);
    },

    triggerBakerPeek() {
      bakerPop = 1.6;
      bounceHinge(bakerHandle, 2.6);
    },

    // World positions for active 3D-tracked tapzones & bubbles
    getTapTargets() {
      const sp = SPREADS[spreadIdx];
      const list = [];
      if (sp.id === 'cover') {
        list.push({ id: 'open-book', x: -30, y: 2.2, z: 4.0, label: 'Mở sách Tiệm Bánh Chúi', ring: false, big: true });
      } else if (sp.id === 'p1') {
        list.push({ id: 'p1-chui', followHero: true, x: heroGoal.x, y: 2.2, z: heroGoal.z, label: 'Chạm vào Bé Chúi', ring: !completed.has('p1') });
      } else if (sp.id === 'p2') {
        list.push({ id: 'p2-cheer', followHero: true, x: heroGoal.x, y: 2.2, z: heroGoal.z, label: 'Cổ vũ Bé Chúi', ring: !completed.has('p2') });
      } else if (sp.id === 'p3') {
        list.push({ id: 'p3-banana', x: 2.8, y: 1.9, z: -4.8, label: 'Chạm vào nải chuối Laba', ring: !completed.has('p3') });
        list.push({ id: 'easter-baker', x: -2.2, y: 2.3, z: -9.8, label: 'Chào Thợ Bánh Chúi', ring: false, subtle: true });
      } else if (sp.id === 'p4') {
        if (!bakeryRevealed) {
          list.push({ id: 'p4-fronds', x: 18.0, y: 3.1, z: -9.6, label: 'Chạm vào rặng lá chuối', ring: true });
        }
      } else if (sp.id === 'p5') {
        list.push({ id: 'p5-oven', x: 18.6, y: 2.8, z: -12.0, label: 'Bật lò nướng 165°C', ring: !ovenBaked });
      } else if (sp.id === 'p6') {
        list.push({ id: 'p6-vani', x: 15.6, y: 2.2, z: -6.4, label: 'Nếm Bánh Chuối Vani (15g đạm)', ring: !tastedFlavors.has('vani') });
        list.push({ id: 'p6-socola', x: 19.3, y: 2.2, z: -5.8, label: 'Nếm Bánh Chuối Socola (14g đạm)', ring: !tastedFlavors.has('socola') });
        list.push({ id: 'p6-matcha', x: 23.0, y: 2.2, z: -6.4, label: 'Nếm Bánh Chuối Matcha (13g đạm)', ring: !tastedFlavors.has('matcha') });
      } else if (sp.id === 'p7') {
        list.push({ id: 'p7-box', x: 30.8, y: 1.6, z: -4.4, label: 'Chạm vào Hộp 6 Bánh Chúi', ring: !completed.has('p7') });
      } else if (sp.id === 'p8') {
        list.push({ id: 'p8-celebrate', followHero: true, x: heroGoal.x, y: 2.4, z: heroGoal.z, label: 'Cùng Bé Chúi nâng tạ ăn mừng', ring: !completed.has('p8') });
      }
      return list;
    },
  };
}
