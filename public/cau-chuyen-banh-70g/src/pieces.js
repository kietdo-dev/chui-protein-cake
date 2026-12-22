/**
 * Handcrafted 3D papercraft piece constructors for Tiệm Bánh Chúi.
 * Every piece follows xikhar/papercraft laws: chunky silhouettes, layered collage prints
 * (3-5 inks, lit-side lips, soft layer shadows, quiet fibre, dark cut edge + lit highlight),
 * slotted crosses for round upright plants, folded volumes for buildings & pedestals,
 * and a multi-card 3D model for Bé Chúi (Chúi's iconic barbell-lifting cake mascot).
 */
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, layeredCard, boxFold, prismFold } from 'papercraft/lib/paperkit-3d.js';

const D = P2.draw2;

export const PAL = {
  // Ground & parchment (pale, muted so cards carry color)
  ground: '#dfd7be',
  washSage: '#c4ca9c',
  washOat: '#e7dac0',
  washWarm: '#e3cea5',
  path: '#f3e8ce',
  orchard: '#cfd4a8',

  // Chúi brand & ingredient lead family
  terracotta: '#b85a32',
  terracottaDeep: '#8e3d1e',
  banana: '#e2b546',
  bananaLight: '#f3d26f',
  vanilla: '#efe1c2',
  vanillaCream: '#f6ecd5',
  crust: '#c98643',
  cacao: '#5c3626',
  cacaoMid: '#7d4d38',
  matcha: '#5d7849',
  matchaLight: '#859e66',

  // Foliage & environment (muted paper greens, never neon)
  leafDeep: '#486840',
  leafMid: '#64834c',
  leafWarm: '#899c58',
  hillFar: '#8a9c7a',
  hillMid: '#a5b38d',
  trunk: '#7a5236',
  wood: '#a57245',
  stone: '#b8aa95',
  awningRed: '#c54e3c',
  ovenGlow: '#ffc75c',
  sunGold: '#e9b744',
  cloudCream: '#f3ead6',
  cloudStorm: '#6d6988',
  ink: '#3d2419',
};

// ---- Helpers ------------------------------------------------------------------------
const arc = (cx, cy, rx, ry, a0, a1, n = 10) =>
  Array.from({ length: n + 1 }, (_, i) => [
    cx + Math.cos(a0 + ((a1 - a0) * i) / n) * rx,
    cy + Math.sin(a0 + ((a1 - a0) * i) / n) * ry,
  ]);

const flatSnap = (pts, eps = 0.03) => pts.map(([x, y]) => [x, y < eps ? 0 : y]);

export function moundOutline(r, w, h, lobes = 7, depth = 0.16) {
  return flatSnap(P2.roughen(P2.shape.mound(r, { w, h, lobes, depth }), r, { amp: 0.012, step: 0.06 }));
}

export function hillPeakOutline(r, w, h, lean = 0.12) {
  const p = [[w / 2, 0]];
  for (let i = 1; i < 28; i++) {
    const t = i / 28;
    const x = w / 2 - t * w;
    const k = Math.min(1, Math.abs(x / (w / 2) - lean));
    p.push([x, h * (1 - Math.pow(k, 1.65)) * (0.95 + 0.05 * Math.sin(t * 10.5))]);
  }
  p.push([-w / 2, 0]);
  return flatSnap(P2.roughen(p, r, { amp: 0.01, step: 0.08 }));
}

// ---- 1. Hardcover Pop-Up Book (Spread 0 Cover) --------------------------------------
export function makeCoverBook(H, seed = 41) {
  const w = 13.8, d = 9.4, h = 1.25;
  const wallPaint = (P) => {
    const { box, g } = P;
    // Cream page block stripes
    P.gradient('#efe5cc', '#dccca8', 0.4);
    P.felt(0.5);
    P.layer((ctx) => {
      ctx.fillStyle = '#c8b692';
      for (let i = 1; i <= 4; i++) {
        ctx.fillRect(box.x0, box.y0 + (box.h * i) / 5.2, box.w, box.h * 0.045);
      }
    }, '#c8b692', { lip: 0.4, shadow: 0.4 });
    // Top & bottom terracotta board bindings
    P.layer((ctx) => {
      ctx.fillStyle = PAL.terracotta;
      ctx.fillRect(box.x0, box.y0, box.w, box.h * 0.16);
      ctx.fillRect(box.x0, box.y1 - box.h * 0.18, box.w, box.h * 0.18);
    }, PAL.terracotta, { lip: 0.8 });
    P.innerShade(PAL.ink, { alpha: 0.22, blurPx: 5 });
  };

  const spinePaint = (P) => {
    const { box } = P;
    P.gradient(P2.shade(PAL.terracotta, 0.08), P2.shade(PAL.terracotta, -0.16), 0.5);
    P.felt(0.6);
    P.layer((ctx) => {
      ctx.fillStyle = PAL.banana;
      ctx.fillRect(box.x0 + box.w * 0.12, box.y0 + box.h * 0.16, box.w * 0.76, box.h * 0.12);
      ctx.fillRect(box.x0 + box.w * 0.12, box.y1 - box.h * 0.28, box.w * 0.76, box.h * 0.12);
    }, PAL.banana, { lip: 0.7 });
  };

  const coverTopPaint = (P) => {
    const { box } = P;
    const cx = (box.x0 + box.x1) / 2;
    const cy = (box.y0 + box.y1) / 2;
    // Rich terracotta cloth-paper cover
    P.gradient(P2.shade(PAL.terracotta, 0.12), P2.shade(PAL.terracotta, -0.14), 0.6);
    P.felt(0.7);
    // Gold-banana scalloped corner protectors
    P.layer((ctx) => {
      ctx.fillStyle = PAL.banana;
      const cs = 1.45;
      for (const [sx, sy] of [[box.x0, box.y0], [box.x1, box.y0], [box.x1, box.y1], [box.x0, box.y1]]) {
        ctx.beginPath();
        ctx.arc(sx, sy, cs, 0, Math.PI * 2);
        ctx.fill();
      }
    }, PAL.banana, { lip: 0.8, rim: 0.9 });
    // Decorative dashed cream neatline
    P.draw((ctx) => {
      ctx.strokeStyle = P2.rgba(PAL.vanillaCream, 0.65);
      ctx.lineWidth = 0.09;
      ctx.setLineDash([0.32, 0.22]);
      ctx.strokeRect(box.x0 + 0.65, box.y0 + 0.55, box.w - 1.3, box.h - 1.1);
      ctx.setLineDash([]);
    });
    // Left spine crease groove
    P.layer((ctx) => {
      ctx.fillStyle = PAL.terracottaDeep;
      ctx.fillRect(box.x0, box.y0, 0.85, box.h);
    }, PAL.terracottaDeep, { lip: 0.5 });
    // Cream scalloped title plaque centered cleanly on front half of the cover
    P.layer((ctx) => {
      ctx.fillStyle = PAL.vanillaCream;
      D.rect(ctx, cx - 5.0, cy - 3.6, 10.0, 4.25, 0.55);
    }, PAL.vanillaCream, { lip: 0.9, rim: 0.8, shadow: 1.1 });
    P.draw((ctx) => {
      ctx.strokeStyle = P2.rgba(PAL.terracotta, 0.62);
      ctx.lineWidth = 0.08;
      ctx.strokeRect(cx - 4.52, cy - 3.2, 9.04, 3.45);
    });
    // High-contrast title lettering centered squarely inside the bright cream plaque
    P.text('Chúi & Chiếc Bánh 70g', cx, cy - 1.0, {
      size: 1.05,
      maxWidth: 8.6,
      weight: 800,
      color: PAL.terracottaDeep,
      font: '"Baloo 2", "Nunito", Georgia, serif',
    });
    P.text('TIỆM BÁNH CHÚI · 13–15G ĐẠM', cx, cy - 2.38, {
      size: 0.48,
      maxWidth: 8.1,
      weight: 800,
      color: PAL.ink,
      font: '"Nunito", Georgia, serif',
    });
    P.innerShade(PAL.ink, { alpha: 0.24, blurPx: 10 });
  };

  const footprint = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]];
  const book = prismFold(footprint, {
    h,
    roof: 'flat',
    center: true,
    paper: H.paper,
    seed,
    paints: {
      wall: [wallPaint, wallPaint, wallPaint, spinePaint],
      roof: coverTopPaint,
    },
    print: { pxPerUnit: 40, effects: 1 },
  });
  return { node: book, height: h };
}

// ---- 2. Bé Chúi — 3D Multi-Card Mascot (from Chúi's real SVG barbell-cake logo!) ----
export function makeBeChui(H, seed = 201, { scale = 1 } = {}) {
  const root = new THREE.Group();
  const rig = new THREE.Group();
  root.add(rig);

  const T = 0.055;
  const GAP = 0.032;
  const PROFILE = -Math.PI / 2;

  const addCard = (piece, s, { x = 0, y = 0, z = 0, ry = 0, parent = rig, back = 'mirror', name = '' } = {}) => {
    const [pts, paint] = piece;
    const m = makeCard(pts, { paint, paper: H.paper, thickness: T, edgeWidth: 0.04, pxPerUnit: 62, seed: s, back, folds: [] });
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.name = name;
    parent.add(m);
    return m;
  };

  // Legs (two chunky dark-espresso stub legs on hip pivots)
  const legPiece = (i) => P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#5b3826');
    D.rect(g, -0.14, 0.14, 0.28, 0.56, 0.08);
    g.fillStyle = ink(PAL.terracotta);
    D.rect(g, -0.17, 0, 0.34, 0.2, 0.08);
  }, { w: 0.42, h: 0.76, name: `chui-leg-${i}` });

  const legs = [-0.34, 0.34].map((x, i) => {
    const hip = new THREE.Group();
    hip.position.set(x, 0.72, -0.06);
    rig.add(hip);
    addCard(legPiece(i), seed + 10 + i, { y: -0.72, parent: hip, name: `leg-${i}` });
    return hip;
  });

  // Main Cake Body (square-muffin banana vanilla cake in terracotta baking cup with wavy cream drip & cute smiling face!)
  const bodyFront = P2.drawnPiece((g, ink) => {
    // Golden baked banana-vanilla dome top
    g.fillStyle = ink('#e5b454');
    D.rect(g, -0.72, 0.78, 1.44, 0.92, 0.38);
    // Warm cream frosting wave across the cake top
    g.fillStyle = ink(PAL.vanillaCream);
    D.poly(g, [
      [-0.72, 1.25], [-0.45, 1.05], [-0.15, 1.22], [0.18, 1.04], [0.48, 1.24], [0.72, 1.1],
      [0.72, 1.42], [0.46, 1.66], [0, 1.72], [-0.46, 1.66], [-0.72, 1.42],
    ]);
    // Toasted almond slices on crown
    g.fillStyle = ink('#c88a4b', 'print');
    D.ell(g, -0.32, 1.54, 0.12, 0.055);
    D.ell(g, 0.04, 1.6, 0.13, 0.055);
    D.ell(g, 0.34, 1.5, 0.11, 0.05);
    // Paper baking cup (Chúi terracotta square liner)
    g.fillStyle = ink(PAL.terracotta);
    D.poly(g, [[-0.62, 0], [0.62, 0], [0.74, 0.92], [-0.74, 0.92]]);
    // Cup vertical ribs
    g.fillStyle = ink(PAL.terracottaDeep, 'print');
    for (const rx of [-0.42, -0.14, 0.14, 0.42]) D.rect(g, rx - 0.025, 0.08, 0.05, 0.78, 0.02);
    // Vanilla bean flecks on the cake cheek
    g.fillStyle = ink(PAL.ink, 'print');
    for (const [fx, fy] of [[-0.5, 1.02], [0.52, 0.98], [-0.44, 1.38], [0.46, 1.34]]) D.ell(g, fx, fy, 0.022, 0.022);
    // Cute expressive face on front
    g.fillStyle = ink(PAL.ink, 'print');
    D.ell(g, -0.22, 1.18, 0.06, 0.075);
    D.ell(g, 0.22, 1.18, 0.06, 0.075);
    // Rosy cheeks
    g.fillStyle = ink('#d97458', 'print');
    D.ell(g, -0.36, 1.08, 0.08, 0.05);
    D.ell(g, 0.36, 1.08, 0.08, 0.05);
    // Happy smile
    g.fillStyle = ink(PAL.ink, 'print');
    D.rect(g, -0.11, 1.03, 0.22, 0.045, 0.02);
  }, { w: 1.7, h: 1.85, name: 'chui-body' });

  const bodySide = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#d9a648');
    D.rect(g, -0.42, 0.76, 0.84, 0.9, 0.32);
    g.fillStyle = ink('#e8dcbe');
    D.rect(g, -0.44, 1.2, 0.88, 0.45, 0.22);
    g.fillStyle = ink('#a34d28');
    D.poly(g, [[-0.36, 0], [0.36, 0], [0.44, 0.92], [-0.44, 0.92]]);
  }, { w: 1.0, h: 1.8, name: 'chui-body-side' });

  addCard(bodyFront, seed + 1, { y: 0.62, z: 0.06, name: 'body-front' });
  addCard(bodySide, seed + 2, { y: 0.62, z: -0.46, ry: PROFILE, name: 'body-side' });

  // Arms + Banana Barbell (the exact iconic silhouette of Tiệm Bánh Chúi!)
  const barbellGroup = new THREE.Group();
  barbellGroup.position.set(0, 1.86, 0.14);
  rig.add(barbellGroup);

  const barbellPiece = P2.drawnPiece((g, ink) => {
    // Raised sturdy arms holding the bar
    g.fillStyle = ink(PAL.ink);
    D.poly(g, [[-0.86, 0.05], [-0.64, 0.05], [-0.74, 0.72], [-0.94, 0.72]]);
    D.poly(g, [[0.64, 0.05], [0.86, 0.05], [0.94, 0.72], [0.74, 0.72]]);
    // Horizontal barbell shaft
    g.fillStyle = ink('#6d4630');
    D.rect(g, -1.42, 0.62, 2.84, 0.18, 0.07);
    // Left crescent Laba banana weight!
    g.fillStyle = ink(PAL.banana);
    D.poly(g, [
      [-1.12, 1.24], [-1.42, 1.05], [-1.58, 0.72], [-1.45, 0.35], [-1.14, 0.18],
      [-1.28, 0.48], [-1.32, 0.72], [-1.25, 0.98],
    ]);
    g.fillStyle = ink('#b88928', 'print');
    D.rect(g, -1.24, 1.15, 0.16, 0.12, 0.04);
    // Right crescent Laba banana weight!
    g.fillStyle = ink(PAL.banana);
    D.poly(g, [
      [1.12, 1.24], [1.42, 1.05], [1.58, 0.72], [1.45, 0.35], [1.14, 0.18],
      [1.28, 0.48], [1.32, 0.72], [1.25, 0.98],
    ]);
    g.fillStyle = ink('#b88928', 'print');
    D.rect(g, 1.08, 1.15, 0.16, 0.12, 0.04);
  }, { w: 3.4, h: 1.45, name: 'chui-barbell' });

  addCard(barbellPiece, seed + 20, { y: -0.05, z: 0, parent: barbellGroup, name: 'barbell' });

  // Scale overall hero height to ~3.6 units
  root.scale.setScalar(scale * 1.12);

  root.userData.anim = {
    rig,
    legs,
    barbellGroup,
    mode: 'idle',
    t: 0,
    walkPhase: 0,
    setMode(m) {
      this.mode = m;
      this.t = 0;
    },
    update(dt, time, walkSpeed = 0) {
      this.t += dt;
      const walking = Math.min(1, walkSpeed / 3.2);
      this.walkPhase += walkSpeed * dt * 2.2;

      // Calm storybook breathing idle
      let y = Math.sin(time * 1.45) * 0.025;
      let rotZ = Math.sin(time * 0.95) * 0.018;
      let barY = 1.86 + Math.sin(time * 1.45 - 0.5) * 0.022;
      let barRot = 0;
      let legL = 0;
      let legR = 0;

      if (walking > 0.04) {
        // Gentle toy-like strolling gait as Bé Chúi walks along the storybook path
        y += Math.abs(Math.sin(this.walkPhase)) * 0.14 * walking;
        rotZ += Math.sin(this.walkPhase) * 0.045 * walking;
        legL = Math.sin(this.walkPhase) * 0.34 * walking;
        legR = -legL;
      }

      if (this.mode === 'droop') {
        y = -0.12;
        rotZ = -0.12 + Math.sin(time * 1.1) * 0.018;
        barY = 1.56;
        barRot = -0.1;
      } else if (this.mode === 'shake') {
        const k = Math.max(0, 1 - this.t / 1.05);
        rotZ = Math.sin(this.t * 15) * 0.13 * k;
        y = Math.abs(Math.sin(this.t * 7)) * 0.12 * k;
        if (this.t > 1.1) this.mode = 'idle';
      } else if (this.mode === 'hop') {
        const u = Math.min(1, this.t / 0.78);
        y = Math.sin(u * Math.PI) * 0.62;
        barY = 1.86 + Math.sin(u * Math.PI) * 0.2;
        rotZ = Math.sin(u * Math.PI * 2) * 0.06;
        if (u >= 1) this.mode = 'idle';
      } else if (this.mode === 'celebrate') {
        y = Math.abs(Math.sin(time * 3.1)) * 0.42;
        barY = 1.9 + Math.abs(Math.sin(time * 3.1)) * 0.26;
        rotZ = Math.sin(time * 3.1) * 0.065;
        barRot = Math.sin(time * 3.1) * 0.045;
        legL = Math.sin(time * 3.1) * 0.2;
        legR = -legL;
      }

      rig.position.y = y;
      rig.rotation.z = rotZ;
      barbellGroup.position.y = barY;
      barbellGroup.rotation.z = barRot;
      legs[0].rotation.x = legL;
      legs[1].rotation.x = legR;
    },
  };

  return { node: root, height: 3.6 * scale };
}

// ---- 3. Easter-Egg Baker Friend peeking behind bushes -------------------------------
export function makeBakerFriend(H, seed = 260) {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    // Terracotta apron body
    g.fillStyle = ink(PAL.terracotta);
    D.rect(g, -0.52, 0, 1.04, 1.25, 0.22);
    g.fillStyle = ink(PAL.vanillaCream, 'print');
    D.rect(g, -0.34, 0.12, 0.68, 0.9, 0.12);
    // Warm skin round head
    g.fillStyle = ink('#f0d4b0');
    D.ell(g, 0, 1.56, 0.42, 0.42);
    // Tall pleated paper chef hat!
    g.fillStyle = ink(PAL.vanillaCream);
    D.rect(g, -0.34, 1.86, 0.68, 0.32, 0.08);
    D.ell(g, -0.22, 2.26, 0.26, 0.24);
    D.ell(g, 0.02, 2.34, 0.28, 0.26);
    D.ell(g, 0.24, 2.24, 0.24, 0.22);
    // Smiling face
    g.fillStyle = ink(PAL.ink, 'print');
    D.ell(g, -0.14, 1.58, 0.045, 0.055);
    D.ell(g, 0.14, 1.58, 0.045, 0.055);
    g.fillStyle = ink('#d97b5f', 'print');
    D.ell(g, -0.25, 1.48, 0.06, 0.04);
    D.ell(g, 0.25, 1.48, 0.06, 0.04);
    g.fillStyle = ink(PAL.ink, 'print');
    D.rect(g, -0.09, 1.43, 0.18, 0.035, 0.015);
    // Little wooden whisk raised in right hand
    g.fillStyle = ink(PAL.wood);
    D.rect(g, 0.46, 0.92, 0.14, 0.65, 0.05);
    g.fillStyle = ink(PAL.banana);
    D.ell(g, 0.53, 1.68, 0.16, 0.22);
  }, { w: 1.5, h: 2.75, name: 'baker-friend' });
  const card = makeCard(pts, { paint, paper: H.paper, thickness: 0.07, edgeWidth: 0.05, pxPerUnit: 52, seed, back: 'mirror' });
  return { node: card, height: 2.75 };
}

// ---- 4. Laba Banana Palm (slotted cross, lush tropical banana leaves + yellow bunch) -
export function bananaPalmPiece(r, h = 7.8) {
  const w = h * 0.88;
  const pts = P2.fromDrawing((g) => {
    // Fat tapered trunk
    D.poly(g, [[-w * 0.11, 0], [w * 0.11, 0], [w * 0.08, h * 0.56], [-w * 0.08, h * 0.56]]);
    // 6 chunky drooping banana fronds (wide rounded paddles)
    const fronds = [
      [-w * 0.28, h * 0.58, w * 0.24, h * 0.13, -0.35],
      [w * 0.28, h * 0.58, w * 0.24, h * 0.13, 0.35],
      [-w * 0.26, h * 0.76, w * 0.25, h * 0.14, 0.24],
      [w * 0.26, h * 0.76, w * 0.25, h * 0.14, -0.24],
      [-w * 0.11, h * 0.88, w * 0.17, h * 0.13, 0.65],
      [w * 0.11, h * 0.88, w * 0.17, h * 0.13, -0.65],
    ];
    for (const [cx, cy, rx, ry, ang] of fronds) {
      g.save();
      g.translate(cx, cy);
      g.rotate(ang);
      D.ell(g, 0, 0, rx, ry);
      g.restore();
    }
    // Central crown hub + hanging banana bunch
    D.ell(g, 0, h * 0.7, w * 0.2, h * 0.18);
    D.ell(g, w * 0.13, h * 0.46, w * 0.12, h * 0.13);
  }, { w: w * 1.15, h: h * 1.06, res: 64, name: 'banana-palm' });

  const leafA = r() < 0.5 ? PAL.leafMid : PAL.leafDeep;
  const leafB = P2.mix(leafA, PAL.leafWarm, 0.45);
  const paint = (P) => {
    const { box } = P;
    const cx = (box.x0 + box.x1) / 2;
    P.gradient(P2.shade(leafA, 0.1), P2.shade(leafA, -0.14), 0.5);
    P.felt(0.75);
    // Layered fibrous trunk
    P.layer((ctx) => {
      ctx.fillStyle = PAL.trunk;
      D.poly(ctx, [[cx - w * 0.1, box.y0], [cx + w * 0.1, box.y0], [cx + w * 0.075, box.y0 + h * 0.58], [cx - w * 0.075, box.y0 + h * 0.58]]);
    }, PAL.trunk, { lip: 0.7 });
    // Lighter layered banana fronds with central ribs
    P.layer((ctx) => {
      ctx.fillStyle = leafB;
      const pads = [
        [cx - w * 0.24, box.y0 + h * 0.74, w * 0.22, h * 0.11, 0.22],
        [cx + w * 0.24, box.y0 + h * 0.74, w * 0.22, h * 0.11, -0.22],
        [cx - w * 0.25, box.y0 + h * 0.57, w * 0.2, h * 0.1, -0.35],
        [cx + w * 0.25, box.y0 + h * 0.57, w * 0.2, h * 0.1, 0.35],
        [cx, box.y0 + h * 0.85, w * 0.18, h * 0.11, 0],
      ];
      for (const [fx, fy, rx, ry, a] of pads) {
        ctx.save(); ctx.translate(fx, fy); ctx.rotate(a); D.ell(ctx, 0, 0, rx, ry); ctx.restore();
      }
    }, leafB, { lip: 0.85, rim: 0.7 });
    // Pale leaf midribs
    P.draw((ctx) => {
      ctx.strokeStyle = P2.rgba(PAL.vanillaCream, 0.55);
      ctx.lineWidth = w * 0.025;
      ctx.lineCap = 'round';
      for (const [tx, ty] of [[cx - w * 0.4, box.y0 + h * 0.72], [cx + w * 0.4, box.y0 + h * 0.72], [cx - w * 0.38, box.y0 + h * 0.5], [cx + w * 0.38, box.y0 + h * 0.5]]) {
        ctx.beginPath(); ctx.moveTo(cx, box.y0 + h * 0.65); ctx.lineTo(tx, ty); ctx.stroke();
      }
    });
    // Contrasting golden Laba banana cluster + terracotta banana blossom bract!
    P.layer((ctx) => {
      ctx.fillStyle = PAL.banana;
      for (let i = 0; i < 4; i++) {
        D.ell(ctx, cx + w * (0.06 + i * 0.036), box.y0 + h * (0.5 - i * 0.022), w * 0.042, h * 0.065);
      }
    }, PAL.banana, { lip: 0.9, shadow: 1.0 });
    P.layer((ctx) => {
      ctx.fillStyle = PAL.terracotta;
      D.ell(ctx, cx + w * 0.15, box.y0 + h * 0.37, w * 0.048, h * 0.055);
    }, PAL.terracotta, { lip: 0.7 });
    P.innerShade(PAL.ink, { alpha: 0.3, blurPx: 8 });
  };
  return [flatSnap(pts), paint];
}

// ---- 5. Uji Matcha Tea Tree (slotted cross, scalloped olive crown + cream blossoms) --
export function matchaTreePiece(r, h = 7.0) {
  const w = h * 0.78;
  const pts = P2.fromDrawing((g) => {
    D.poly(g, [[-w * 0.13, 0], [w * 0.13, 0], [w * 0.1, h * 0.38], [-w * 0.1, h * 0.38]]);
    const lobes = 7;
    for (let i = 0; i < lobes; i++) {
      const a = (i / lobes) * Math.PI * 2;
      D.ell(g, Math.cos(a) * w * 0.24, h * 0.64 + Math.sin(a) * h * 0.19, w * 0.24, h * 0.19);
    }
    D.ell(g, 0, h * 0.64, w * 0.32, h * 0.26);
  }, { w: w * 1.06, h: h * 1.04, res: 64, name: 'matcha-tree' });

  const base = r() < 0.5 ? PAL.matcha : PAL.leafMid;
  const paint = (P) => {
    const { box, r: pr } = P;
    const cx = (box.x0 + box.x1) / 2;
    P.gradient(P2.shade(base, 0.12), P2.shade(base, -0.14), 0.55);
    P.felt(0.75);
    // Fat trunk & branches reaching up into the crown
    P.layer((ctx) => {
      ctx.fillStyle = PAL.trunk;
      P2.fillLimb(ctx, cx, box.y0, cx, box.y0 + h * 0.25, cx, box.y0 + h * 0.54, w * 0.19, w * 0.08);
      P2.fillLimb(ctx, cx, box.y0 + h * 0.36, cx - w * 0.12, box.y0 + h * 0.52, cx - w * 0.26, box.y0 + h * 0.66, w * 0.08, w * 0.03);
      P2.fillLimb(ctx, cx, box.y0 + h * 0.38, cx + w * 0.14, box.y0 + h * 0.54, cx + w * 0.26, box.y0 + h * 0.68, w * 0.08, w * 0.03);
    }, PAL.trunk, { lip: 0.7 });
    // Big fat layered tea leaves (~16 countable leaves)
    P.layer((ctx) => {
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2 + pr() * 0.3;
        const dist = (0.12 + pr() * 0.24) * w;
        const lx = cx + Math.cos(a) * dist;
        const ly = box.y0 + h * 0.65 + Math.sin(a) * dist * 0.85;
        ctx.fillStyle = i % 3 === 0 ? PAL.matchaLight : i % 3 === 1 ? PAL.leafDeep : PAL.leafWarm;
        P2.fillLeaf(ctx, lx, ly, w * (0.14 + pr() * 0.04), a + 0.4, 0.36);
      }
    }, PAL.matchaLight, { lip: 0.8 });
    // Cream tea blossoms with golden centers (contrasting accent!)
    P.layer((ctx) => {
      for (const [bx, by] of [[-0.2, 0.74], [0.22, 0.72], [0.02, 0.84], [-0.12, 0.54], [0.16, 0.56]]) {
        const px = cx + bx * w, py = box.y0 + by * h;
        ctx.fillStyle = PAL.vanillaCream;
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2;
          D.ell(ctx, px + Math.cos(a) * w * 0.032, py + Math.sin(a) * w * 0.032, w * 0.026, w * 0.026);
        }
        ctx.fillStyle = PAL.banana;
        D.ell(ctx, px, py, w * 0.024, w * 0.024);
      }
    }, PAL.vanillaCream, { lip: 0.7 });
    P.innerShade(PAL.ink, { alpha: 0.32, blurPx: 8 });
  };
  return [flatSnap(pts), paint];
}

// ---- 6. Vanilla Orchid & Cacao Layered Bush -----------------------------------------
export function makeVanillaBush(H, r, x, z, scale = 1, res = 1) {
  const w = 5.2 + r() * 1.6;
  const base = r() < 0.5 ? PAL.leafMid : PAL.matcha;
  const inner = P2.mix(base, PAL.vanilla, 0.36);
  const backPts = moundOutline(r, w, w * 0.44, 7, 0.16);
  const frontPts = moundOutline(r, w * 0.74, w * 0.32, 5, 0.13);

  const backPaint = (P) => {
    P.gradient(P2.shade(base, 0.08), P2.shade(base, -0.18), 0.5);
    P.felt(0.7);
    P.marks('leaf', { color: P2.shade(base, -0.28), alpha: 0.45, size: 0.12, density: 0.7 });
    P.innerShade(PAL.ink, { alpha: 0.32, blurPx: 7 });
  };
  const frontPaint = (P) => {
    const { box, r: pr } = P;
    P.gradient(P2.shade(inner, 0.1), P2.shade(inner, -0.1), 0.5);
    P.felt(0.65);
    // Dark vanilla pods & cream orchid blossoms
    P.layer((ctx) => {
      for (let i = 0; i < 4; i++) {
        const fx = box.x0 + box.w * (0.2 + i * 0.2 + (pr() - 0.5) * 0.05);
        const fy = box.y0 + box.h * (0.42 + (i % 2) * 0.22);
        ctx.fillStyle = PAL.vanillaCream;
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2;
          D.ell(ctx, fx + Math.cos(a) * box.w * 0.042, fy + Math.sin(a) * box.w * 0.042, box.w * 0.036, box.w * 0.025);
        }
        ctx.fillStyle = PAL.banana;
        D.ell(ctx, fx, fy, box.w * 0.03, box.w * 0.03);
      }
    }, PAL.vanillaCream, { lip: 0.8 });
    P.layer((ctx) => {
      ctx.fillStyle = PAL.cacao;
      for (let i = 0; i < 3; i++) {
        const vx = box.x0 + box.w * (0.28 + i * 0.22);
        const vy = box.y0 + box.h * 0.28;
        P2.fillLimb(ctx, vx, vy + box.h * 0.2, vx + 0.12, vy, vx + 0.06, vy - box.h * 0.18, 0.11, 0.07);
      }
    }, PAL.cacao, { lip: 0.6 });
    P.innerShade(PAL.ink, { alpha: 0.26, blurPx: 6 });
  };

  const node = layeredCard([
    { pts: backPts, paint: backPaint },
    { pts: frontPts, paint: frontPaint, z: 0.36 },
  ], H.cardOpts(x, z, scale, null, res));

  return { node, height: w * 0.44 };
}

// ---- 7. Golden Oat Tuft & Meadow Flowers --------------------------------------------
export function oatTuftPiece(r, w = 3.2, h = 2.3) {
  const pts = flatSnap(P2.shape.mound(r, { w, h, lobes: 7, depth: 0.36 }));
  const paint = (P) => {
    const { box } = P;
    P.gradient('#c6ab60', '#9f8746', 0.5);
    P.felt(0.6);
    P.layer((ctx) => {
      ctx.fillStyle = PAL.bananaLight;
      for (let i = 0; i < 5; i++) {
        const bx = box.x0 + box.w * (0.16 + i * 0.17);
        P2.fillLeaf(ctx, bx, box.y0 + box.h * (0.64 + (i % 2) * 0.12), box.h * 0.32, Math.PI / 2 + (i - 2) * 0.14, 0.34);
      }
    }, PAL.bananaLight, { lip: 0.75 });
    P.innerShade(PAL.ink, { alpha: 0.28, blurPx: 5 });
  };
  return [pts, paint];
}

export function flowerPatchPiece(r, w = 4.6, h = 1.9) {
  const pts = moundOutline(r, w, h, 9, 0.24);
  const paint = (P) => {
    const { box, r: pr } = P;
    P.gradient(PAL.leafWarm, PAL.leafMid, 0.5);
    P.felt(0.65);
    P.layer((ctx) => {
      for (let i = 0; i < 6; i++) {
        const fx = box.x0 + box.w * (0.14 + i * 0.145);
        const fy = box.y0 + box.h * (0.45 + (i % 2) * 0.24);
        ctx.fillStyle = i % 2 === 0 ? PAL.vanillaCream : PAL.bananaLight;
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2 + pr();
          D.ell(ctx, fx + Math.cos(a) * 0.18, fy + Math.sin(a) * 0.18, 0.15, 0.15);
        }
        ctx.fillStyle = PAL.terracotta;
        D.ell(ctx, fx, fy, 0.12, 0.12);
      }
    }, PAL.vanillaCream, { lip: 0.75 });
    P.innerShade(PAL.ink, { alpha: 0.25, blurPx: 5 });
  };
  return [pts, paint];
}

// ---- 8. Dalat Nested Hills (layered parallel sails, stepped ~12% lighter) -----------
export function hillLayerPaint(col) {
  return (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.12), 0.5);
    P.felt(0.65);
    P.layer((ctx) => {
      ctx.fillStyle = P2.mix(col, PAL.vanillaCream, 0.34);
      ctx.fillRect(box.x0, box.y1 - box.h * 0.22, box.w, box.h * 0.24);
    }, P2.mix(col, PAL.vanillaCream, 0.34), { lip: 0.65, shadow: 0.5 });
    P.marks('dab', { color: P2.shade(col, -0.22), alpha: 0.3, size: 0.08, density: 0.45 });
    P.innerShade(PAL.ink, { alpha: 0.25, blurPx: 8 });
  };
}

// ---- 9. Smiling Sun & Clouds on Craft Sticks (signature storybook charm!) -----------
export function sunOnStickPiece() {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    // Wooden craft stick
    g.fillStyle = ink('#c89c68');
    D.rect(g, -0.18, 0, 0.36, 4.6, 0.08);
    // Warm golden scalloped rays (10 chunky rays)
    g.fillStyle = ink(PAL.sunGold);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      D.ell(g, Math.cos(a) * 1.45, 5.6 + Math.sin(a) * 1.45, 0.48, 0.48);
    }
    // Inner cream-gold sun disc
    g.fillStyle = ink(PAL.bananaLight);
    D.ell(g, 0, 5.6, 1.28, 1.28);
    // Happy storybook eyes & cheeks
    g.fillStyle = ink(PAL.ink, 'print');
    D.ell(g, -0.38, 5.72, 0.11, 0.13);
    D.ell(g, 0.38, 5.72, 0.11, 0.13);
    g.fillStyle = ink('#df7a56', 'print');
    D.ell(g, -0.66, 5.44, 0.18, 0.11);
    D.ell(g, 0.66, 5.44, 0.18, 0.11);
    g.fillStyle = ink(PAL.ink, 'print');
    D.rect(g, -0.26, 5.34, 0.52, 0.09, 0.04);
  }, { w: 4.1, h: 7.7, name: 'sun-stick' });
  return [flatSnap(pts), paint];
}

export function cloudOnStickPiece({ storm = false, h = 6.2 } = {}) {
  const body = storm ? PAL.cloudStorm : PAL.cloudCream;
  const shadeCol = storm ? '#555170' : '#dfd2b8';
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#c29968');
    D.rect(g, -0.14, 0, 0.28, h * 0.68, 0.06);
    g.fillStyle = ink(body);
    D.ell(g, -1.1, h * 0.78, 0.95, 0.72);
    D.ell(g, 0, h * 0.86, 1.25, 0.92);
    D.ell(g, 1.12, h * 0.76, 0.9, 0.68);
    D.rect(g, -1.35, h * 0.62, 2.7, 0.62, 0.26);
    g.fillStyle = ink(shadeCol, 'print');
    D.rect(g, -1.2, h * 0.64, 2.4, 0.22, 0.1);
    if (storm) {
      // Paper raindrop tabs connected cleanly to the underside of the storm cloud (one connected cut)
      g.fillStyle = ink('#8da8c8');
      D.rect(g, -0.71, h * 0.44, 0.12, h * 0.24, 0.04);
      D.ell(g, -0.65, h * 0.42, 0.15, 0.2);
      D.rect(g, 0.59, h * 0.44, 0.12, h * 0.24, 0.04);
      D.ell(g, 0.65, h * 0.42, 0.15, 0.2);
      // Grumpy little eyes
      g.fillStyle = ink(PAL.ink, 'print');
      D.ell(g, -0.34, h * 0.82, 0.08, 0.08);
      D.ell(g, 0.34, h * 0.82, 0.08, 0.08);
    }
  }, { w: 4.8, h: h + 1.4, name: storm ? 'storm-cloud' : 'cream-cloud' });
  return [flatSnap(pts), paint];
}

// ---- 10. Afternoon Slump Props (Bench + Sugary 245 kcal Cake + Dry Bar) -------------
export function benchPiece() {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#7c5234');
    D.rect(g, -1.55, 0, 0.28, 1.45, 0.06);
    D.rect(g, 1.27, 0, 0.28, 1.45, 0.06);
    g.fillStyle = ink(PAL.wood);
    D.rect(g, -1.85, 0.92, 3.7, 0.36, 0.08);
    D.rect(g, -1.85, 1.38, 3.7, 0.34, 0.08);
    D.rect(g, -1.9, 0.56, 3.8, 0.28, 0.07);
    g.fillStyle = ink('#7c5234', 'print');
    for (const bx of [-1.42, 1.42]) {
      D.ell(g, bx, 1.1, 0.05, 0.05);
      D.ell(g, bx, 1.54, 0.05, 0.05);
    }
  }, { w: 4.1, h: 1.9, name: 'park-bench' });
  return [flatSnap(pts), paint];
}

export function badSnacksPiece() {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    // Low wooden stool table
    g.fillStyle = ink('#8d603b');
    D.rect(g, -1.45, 0, 0.26, 0.9, 0.05);
    D.rect(g, 1.19, 0, 0.26, 0.9, 0.05);
    D.rect(g, -1.75, 0.78, 3.5, 0.26, 0.08);
    // Left: overly sugary pastel cake slice (245 kcal)
    g.fillStyle = ink('#d99ab0');
    D.rect(g, -1.35, 1.0, 1.15, 0.92, 0.14);
    g.fillStyle = ink('#f6e7dc');
    D.rect(g, -1.35, 1.34, 1.15, 0.18, 0.06);
    D.ell(g, -0.78, 1.98, 0.44, 0.24);
    g.fillStyle = ink('#c84448');
    D.ell(g, -0.78, 2.24, 0.16, 0.16);
    // Right: rock-hard dry protein bar brick
    g.fillStyle = ink('#7e6858');
    D.rect(g, 0.25, 1.0, 1.2, 0.54, 0.08);
    g.fillStyle = ink('#5d4b3e', 'print');
    D.rect(g, 0.42, 1.14, 0.86, 0.07, 0.03);
    D.rect(g, 0.42, 1.3, 0.64, 0.07, 0.03);
  }, { w: 3.8, h: 2.6, name: 'bad-snacks' });
  return [flatSnap(pts), paint];
}

// ---- 11. Hero Golden Laba Banana Bunch (Spread 3 Interactive Target) ----------------
export function labaBunchPiece() {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    // Broad green banana leaf cushion base (kept cleanly >= y=0.06 inside box!)
    g.fillStyle = ink(PAL.leafMid);
    D.ell(g, 0, 0.58, 1.62, 0.5);
    // Wooden crate/pedestal resting on y = 0
    g.fillStyle = ink(PAL.wood);
    D.rect(g, -1.1, 0, 2.2, 0.68, 0.12);
    // Chunky hand of 5 golden Laba bananas curving proudly!
    g.fillStyle = ink('#c9952c');
    D.ell(g, -0.82, 1.48, 0.36, 0.84);
    g.fillStyle = ink('#c9952c');
    D.ell(g, 0.82, 1.48, 0.36, 0.84);
    g.fillStyle = ink(PAL.banana);
    D.ell(g, -0.44, 1.6, 0.38, 0.94);
    D.ell(g, 0.44, 1.6, 0.38, 0.94);
    g.fillStyle = ink(PAL.bananaLight);
    D.ell(g, 0, 1.72, 0.42, 0.98);
    // Crown stem cap
    g.fillStyle = ink(PAL.leafDeep);
    D.rect(g, -0.58, 2.46, 1.16, 0.32, 0.1);
    D.rect(g, -0.22, 2.72, 0.44, 0.36, 0.1);
    // Vanilla flower tucked beside the bananas
    g.fillStyle = ink(PAL.vanillaCream);
    D.ell(g, -1.05, 0.98, 0.34, 0.32);
    g.fillStyle = ink(PAL.terracotta, 'print');
    D.ell(g, -1.05, 0.98, 0.12, 0.12);
  }, { w: 4.4, h: 3.6, name: 'laba-bunch' });
  return [flatSnap(pts), paint];
}

// ---- 12. Folding Banana-Leaf Barrier Fronds (Spread 4 Fold-Flat Reveal!) ------------
export function foldingFrondPiece(r, flip = 1) {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    // Thick lush overlapping banana-leaf curtain that hides the bakery behind it!
    g.fillStyle = ink(PAL.leafDeep);
    D.rect(g, -2.5, 0, 5.0, 2.2, 0.45);
    g.fillStyle = ink(PAL.leafMid);
    g.save(); g.translate(-1.2 * flip, 3.2); g.rotate(0.24 * flip); D.ell(g, 0, 0, 1.9, 2.6); g.restore();
    g.save(); g.translate(1.3 * flip, 3.5); g.rotate(-0.22 * flip); D.ell(g, 0, 0, 1.8, 2.8); g.restore();
    g.fillStyle = ink(PAL.leafWarm);
    D.ell(g, 0, 3.9, 1.85, 2.4);
    // Cream leaf veins & bright golden blossoms so it reads as lush jungle foliage
    g.fillStyle = ink(PAL.vanillaCream, 'print');
    D.rect(g, -0.09, 0.7, 0.18, 4.9, 0.08);
    g.fillStyle = ink(PAL.banana);
    D.ell(g, -1.2, 1.7, 0.42, 0.42);
    D.ell(g, 1.1, 2.1, 0.38, 0.38);
    g.fillStyle = ink(PAL.terracotta, 'print');
    D.ell(g, -1.2, 1.7, 0.16, 0.16);
    D.ell(g, 1.1, 2.1, 0.15, 0.15);
  }, { w: 6.8, h: 6.8, name: 'folding-frond' });
  return [flatSnap(pts), paint];
}

// ---- 13. Xưởng Nướng Chúi 165°C (Box-Fold Bakery Cottage with Glowing Oven!) --------
export function makeBakeryCottage(H, seed = 410) {
  const w = 9.2, d = 6.6, wallH = 4.6, roofH = 2.8;

  const frontPaint = (P) => {
    const { box } = P;
    const cx = (box.x0 + box.x1) / 2;
    // Warm cream bakery plaster wall
    P.gradient('#f2e4c7', '#e0cca5', 0.55);
    P.felt(0.7);
    // Terracotta stone plinth base
    P.layer((ctx) => {
      ctx.fillStyle = PAL.terracotta;
      ctx.fillRect(box.x0, box.y0, box.w, box.h * 0.16);
    }, PAL.terracotta, { lip: 0.7 });
    // Corner bricks
    P.layer((ctx) => {
      ctx.fillStyle = '#cda87f';
      for (let i = 0; i < 4; i++) {
        const by = box.y0 + box.h * (0.2 + i * 0.16);
        D.rect(ctx, box.x0 + 0.18, by, 0.72, 0.42, 0.08);
        D.rect(ctx, box.x1 - 0.9, by, 0.72, 0.42, 0.08);
      }
    }, '#cda87f', { lip: 0.6 });
    // Arched espresso bakery door on left
    P.layer((ctx) => {
      ctx.fillStyle = PAL.cacao;
      D.rect(ctx, cx - 2.95, box.y0 + 0.12, 1.85, 2.4, 0.2);
      D.ell(ctx, cx - 2.025, box.y0 + 2.45, 0.92, 0.62);
    }, PAL.cacao, { lip: 0.85, rim: 0.8 });
    P.layer((ctx) => {
      ctx.fillStyle = PAL.banana;
      D.ell(ctx, cx - 1.38, box.y0 + 1.3, 0.13, 0.13);
    }, PAL.banana, { lip: 0.6 });
    // Glowing 165°C Bakery Oven Display Window on right!
    P.layer((ctx) => {
      ctx.fillStyle = PAL.cacao;
      D.rect(ctx, cx - 0.25, box.y0 + 1.1, 3.35, 2.05, 0.24);
    }, PAL.cacao, { lip: 0.8 });
    P.draw((ctx) => {
      ctx.fillStyle = PAL.ovenGlow;
      D.rect(ctx, cx + 0.02, box.y0 + 1.35, 2.8, 1.55, 0.14);
      // Warm cake silhouettes inside the glowing bakery window
      ctx.fillStyle = P2.rgba(PAL.terracotta, 0.72);
      for (const sx of [0.55, 1.42, 2.28]) {
        D.rect(ctx, cx + sx - 0.28, box.y0 + 1.46, 0.56, 0.52, 0.1);
      }
      // Window muntin crossbars
      ctx.fillStyle = PAL.cacao;
      ctx.fillRect(cx + 1.36, box.y0 + 1.34, 0.12, 1.58);
      ctx.fillRect(cx + 0.02, box.y0 + 2.08, 2.8, 0.11);
    });
    // Mark the bakery oven panes as emissive glow!
    P.glow((ctx) => {
      ctx.fillStyle = '#ffffff';
      D.rect(ctx, cx + 0.05, box.y0 + 1.38, 2.74, 1.49, 0.12);
    });
    // Scalloped red-and-cream bakery awning cleanly below eaves
    P.layer((ctx) => {
      const stripes = 8;
      const sw = (box.w - 0.9) / stripes;
      for (let i = 0; i < stripes; i++) {
        ctx.fillStyle = i % 2 === 0 ? PAL.awningRed : PAL.vanillaCream;
        const sx = box.x0 + 0.45 + i * sw;
        D.rect(ctx, sx, box.y0 + 3.04, sw + 0.03, 0.7, 0.08);
        D.ell(ctx, sx + sw / 2, box.y0 + 3.04, sw * 0.52, 0.25);
      }
    }, PAL.awningRed, { lip: 0.85, shadow: 1.2 });
    // Signboard centered cleanly on the awning band so roof eaves never obscure it!
    P.layer((ctx) => {
      ctx.fillStyle = PAL.vanillaCream;
      D.rect(ctx, cx - 2.95, box.y0 + 3.32, 5.9, 0.62, 0.15);
    }, PAL.vanillaCream, { lip: 0.8, shadow: 0.9 });
    P.text('XƯỞNG NƯỚNG CHÚI · 165°C', cx, box.y0 + 3.62, {
      size: 0.36,
      maxWidth: 5.4,
      weight: 800,
      color: PAL.terracottaDeep,
      font: '"Nunito", Georgia, serif',
    });
    P.innerShade(PAL.ink, { alpha: 0.24, blurPx: 8 });
  };

  const gablePaint = (P) => {
    const { box } = P;
    const cx = (box.x0 + box.x1) / 2;
    P.gradient('#ead9b8', '#d5be95', 0.5);
    P.felt(0.7);
    P.layer((ctx) => {
      ctx.fillStyle = PAL.terracotta;
      ctx.fillRect(box.x0, box.y0, box.w, box.h * 0.12);
    }, PAL.terracotta, { lip: 0.6 });
    // Round attic oven vent window (glowing!)
    P.layer((ctx) => {
      ctx.fillStyle = PAL.cacao;
      D.ell(ctx, cx, box.y0 + box.h * 0.66, 0.85, 0.85);
    }, PAL.cacao, { lip: 0.75 });
    P.draw((ctx) => {
      ctx.fillStyle = PAL.ovenGlow;
      D.ell(ctx, cx, box.y0 + box.h * 0.66, 0.64, 0.64);
    });
    P.glow((ctx) => {
      ctx.fillStyle = '#ffffff';
      D.ell(ctx, cx, box.y0 + box.h * 0.66, 0.6, 0.6);
    });
    // Side timber beams
    P.layer((ctx) => {
      ctx.fillStyle = PAL.wood;
      D.rect(ctx, box.x0 + 0.4, box.y0 + 0.8, 0.38, box.h * 0.48, 0.06);
      D.rect(ctx, box.x1 - 0.78, box.y0 + 0.8, 0.38, box.h * 0.48, 0.06);
    }, PAL.wood, { lip: 0.6 });
    P.innerShade(PAL.ink, { alpha: 0.26, blurPx: 8 });
  };

  const roofPaint = (P) => {
    const { box } = P;
    P.gradient(P2.shade(PAL.terracotta, 0.1), P2.shade(PAL.terracotta, -0.18), 0.5);
    P.felt(0.65);
    P2.scallopTiles(P, box, { color: PAL.terracotta, rows: 6 });
    P.innerShade(PAL.ink, { alpha: 0.25, blurPx: 8 });
  };

  const cottage = boxFold({
    w,
    d,
    wallH,
    roofH,
    paper: H.paper,
    seed,
    paints: { front: frontPaint, gable: gablePaint, roof: roofPaint },
    print: { pxPerUnit: 40, effects: 1 },
  });

  // Chimney riding the roof ridge
  const [chimPts, chimPaint] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(PAL.cacaoMid);
    D.rect(g, -0.58, 0, 1.16, 1.9, 0.08);
    g.fillStyle = ink(PAL.terracotta);
    D.rect(g, -0.72, 1.62, 1.44, 0.36, 0.08);
    g.fillStyle = ink(PAL.ink, 'print');
    for (let i = 0; i < 4; i++) D.rect(g, -0.45, 0.28 + i * 0.34, 0.9, 0.06, 0.02);
  }, { w: 1.7, h: 2.1, name: 'bakery-chimney' });
  const chim = makeCard(chimPts, { paint: chimPaint, paper: H.paper, thickness: 0.08, edgeWidth: 0.05, pxPerUnit: 44, seed: seed + 19, back: 'mirror' });
  chim.position.set(2.5, -0.2, 0);
  cottage.userData.ridge.add(chim);

  // Cute round rooftop cake emblem sign riding the ridge!
  const [signPts, signPaint] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(PAL.wood);
    D.rect(g, -0.15, 0, 0.3, 0.85, 0.05);
    g.fillStyle = ink(PAL.banana);
    D.ell(g, 0, 1.55, 1.05, 1.05);
    g.fillStyle = ink(PAL.vanillaCream);
    D.ell(g, 0, 1.55, 0.84, 0.84);
    // Mini cake silhouette inside the round sign
    g.fillStyle = ink(PAL.terracotta);
    D.rect(g, -0.42, 1.12, 0.84, 0.48, 0.1);
    g.fillStyle = ink('#e5b454');
    D.ell(g, 0, 1.66, 0.44, 0.3);
  }, { w: 2.3, h: 2.75, name: 'bakery-sign' });
  const roofSign = makeCard(signPts, { paint: signPaint, paper: H.paper, thickness: 0.08, edgeWidth: 0.05, pxPerUnit: 48, seed: seed + 23, back: 'mirror' });
  roofSign.position.set(-1.6, -0.1, 0);
  cottage.userData.ridge.add(roofSign);

  H.glowing(cottage);
  return { node: cottage, height: wallH + roofH + 2.2 };
}

// ---- 14. 3 Flavor 70g Cake Pedestals (Vani 15g, Socola 14g, Matcha 13g) -------------
export function makeCakePedestal(H, flavorKey, seed = 510) {
  const cfg = {
    vani: { crumb: '#e8bd62', top: '#f6ecd5', cup: PAL.terracotta, ped: '#e8d7b7', tag: 'VANI · 15G' },
    socola: { crumb: '#5d3827', top: '#875741', cup: '#4b2d20', ped: '#e4cfb4', tag: 'SOCOLA · 14G' },
    matcha: { crumb: '#6f8d54', top: '#94ad73', cup: '#425937', ped: '#dbe0c2', tag: 'MATCHA · 13G' },
  }[flavorKey];

  const group = new THREE.Group();

  // Folded cream-wood display stand card + 3D square-liner 70g cake card
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    // Sturdy display pedestal table
    g.fillStyle = ink(PAL.wood);
    D.rect(g, -0.35, 0, 0.7, 1.05, 0.08);
    D.rect(g, -0.95, 0, 1.9, 0.24, 0.08);
    g.fillStyle = ink(cfg.ped);
    D.rect(g, -1.28, 0.94, 2.56, 0.36, 0.1);
    // Ceramic plate under the 70g cake
    g.fillStyle = ink(PAL.vanillaCream);
    D.ell(g, 0, 1.38, 1.08, 0.22);
    // Square paper baking mold + lush baked cake dome!
    g.fillStyle = ink(cfg.crumb);
    D.rect(g, -0.74, 1.88, 1.48, 0.95, 0.34);
    g.fillStyle = ink(cfg.top);
    D.ell(g, 0, 2.66, 0.72, 0.32);
    // Almond slices sprinkled on top (exact look of real Chúi cakes!)
    g.fillStyle = ink('#f5e8cc', 'print');
    D.ell(g, -0.32, 2.7, 0.16, 0.07);
    D.ell(g, 0.05, 2.78, 0.17, 0.07);
    D.ell(g, 0.34, 2.66, 0.15, 0.065);
    // Square kraft/brand baking cup
    g.fillStyle = ink(cfg.cup);
    D.poly(g, [[-0.68, 1.36], [0.68, 1.36], [0.78, 2.18], [-0.78, 2.18]]);
    // Cup fold creases
    g.fillStyle = ink(PAL.ink, 'print');
    D.rect(g, -0.44, 1.44, 0.05, 0.66, 0.02);
    D.rect(g, 0.39, 1.44, 0.05, 0.66, 0.02);
    // Vanilla flecks / cacao chips / matcha dust
    g.fillStyle = ink(flavorKey === 'vani' ? PAL.ink : PAL.vanillaCream, 'print');
    for (const [dx, dy] of [[-0.4, 2.38], [0.02, 2.42], [0.38, 2.35], [-0.18, 2.52], [0.22, 2.54]]) {
      D.ell(g, dx, dy, 0.032, 0.032);
    }
  }, { w: 2.9, h: 3.25, name: `cake-${flavorKey}` });

  const fullPaint = (P) => {
    paint(P);
    // Printed flavor ribbon on the pedestal base
    P.text(cfg.tag, 0, 1.11, {
      size: 0.27,
      maxWidth: 2.25,
      weight: 800,
      color: PAL.ink,
      font: '"Nunito", Georgia, serif',
    });
  };

  const card = makeCard(flatSnap(pts), {
    paint: fullPaint,
    paper: H.paper,
    thickness: 0.08,
    edgeWidth: 0.05,
    pxPerUnit: 52,
    seed,
    back: 'mirror',
  });
  group.add(card);
  return { node: group, height: 3.3 };
}

// ---- 15. Pop-Up Story Plaques (165°C Oven Sign & 7-Day Fresh Box) -------------------
export function plaquePiece(title, subtitle, accent = PAL.terracotta) {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(PAL.wood);
    D.rect(g, -0.18, 0, 0.36, 1.35, 0.06);
    g.fillStyle = ink(accent);
    D.rect(g, -2.05, 1.15, 4.1, 1.95, 0.28);
    g.fillStyle = ink(PAL.vanillaCream);
    D.rect(g, -1.85, 1.33, 3.7, 1.59, 0.2);
  }, { w: 4.5, h: 3.3, name: 'plaque' });

  const fullPaint = (P) => {
    paint(P);
    P.text(title, 0, 2.35, {
      size: 0.56,
      maxWidth: 3.35,
      weight: 800,
      color: accent,
      font: '"Baloo 2", "Nunito", Georgia, serif',
      layer: true,
    });
    P.text(subtitle, 0, 1.66, {
      size: 0.3,
      maxWidth: 3.35,
      weight: 700,
      color: PAL.ink,
      font: '"Nunito", Georgia, serif',
    });
  };
  return [flatSnap(pts), fullPaint];
}

// ---- 16. Hộp 6 Bánh Chúi 420g (Folded Gift Box on Spread 7) -------------------------
export function makeGiftBox(H, seed = 610) {
  const w = 4.4, d = 3.2, h = 2.1;
  const sidePaint = (P) => {
    const { box } = P;
    const cx = (box.x0 + box.x1) / 2;
    P.gradient(PAL.vanillaCream, '#e4d3b0', 0.5);
    P.felt(0.65);
    P.layer((ctx) => {
      ctx.fillStyle = PAL.terracotta;
      ctx.fillRect(box.x0, box.y1 - 0.52, box.w, 0.52);
      ctx.fillRect(cx - 0.28, box.y0, 0.56, box.h);
    }, PAL.terracotta, { lip: 0.7 });
    P.text('HỘP 6 BÁNH · 70G', cx, box.y0 + 0.65, {
      size: 0.34,
      maxWidth: box.w - 0.6,
      weight: 800,
      color: PAL.ink,
      font: '"Nunito", Georgia, serif',
    });
  };
  const lidPaint = (P) => {
    const { box } = P;
    const cx = (box.x0 + box.x1) / 2;
    const cy = (box.y0 + box.y1) / 2;
    P.gradient(P2.shade(PAL.terracotta, 0.1), P2.shade(PAL.terracotta, -0.14), 0.5);
    P.felt(0.7);
    P.layer((ctx) => {
      ctx.fillStyle = PAL.banana;
      ctx.fillRect(box.x0, cy - 0.25, box.w, 0.5);
      ctx.fillRect(cx - 0.25, box.y0, 0.5, box.h);
    }, PAL.banana, { lip: 0.7 });
    P.layer((ctx) => {
      ctx.fillStyle = PAL.vanillaCream;
      D.ell(ctx, cx, cy, 0.92, 0.72);
    }, PAL.vanillaCream, { lip: 0.8 });
    P.text('Chúi', cx, cy, {
      size: 0.62,
      maxWidth: 1.6,
      weight: 800,
      color: PAL.terracottaDeep,
      font: '"Baloo 2", Georgia, serif',
    });
  };

  const footprint = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]];
  const box = prismFold(footprint, {
    h,
    roof: 'flat',
    center: true,
    paper: H.paper,
    seed,
    paints: { wall: sidePaint, roof: lidPaint },
    print: { pxPerUnit: 44, effects: 1 },
  });
  return { node: box, height: h };
}

// ---- 17. Wooden Picket Fence & Rustic Signpost --------------------------------------
export function fencePiece(w = 5.0, h = 1.8) {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#9e6e42');
    D.rect(g, -w / 2, h * 0.26, w, h * 0.16, 0.04);
    D.rect(g, -w / 2, h * 0.66, w, h * 0.16, 0.04);
    g.fillStyle = ink('#d9be95');
    const n = 5;
    for (let i = 0; i < n; i++) {
      const px = -w * 0.42 + (i / (n - 1)) * w * 0.84;
      D.rect(g, px - 0.22, 0, 0.44, h * 0.88, 0.06);
      D.poly(g, [[px - 0.22, h * 0.84], [px, h], [px + 0.22, h * 0.84]]);
    }
  }, { w: w + 0.4, h: h + 0.15, name: 'picket-fence' });
  return [flatSnap(pts), paint];
}
