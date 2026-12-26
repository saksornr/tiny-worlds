import * as THREE from 'three';
import { PALETTE, BLOCK, STREETS } from '../core/config.js';
import { Rng } from '../core/utils.js';
import { townhouse, creoleCottage, shotgunHouse, SIGN_LIBRARY, addStreetSign, pickGlass, addWindow, addDoor } from './buildings.js';

const FLOOR_H = 0.46;

function splitUnits(rng, x0, x1, minW = 0.78, maxW = 1.22) {
  const out = [];
  let x = x0;
  while (x < x1 - 1e-4) {
    const rem = x1 - x;
    let w;
    if (rem <= maxW * 1.04) w = rem;
    else {
      w = rng.range(minW, maxW);
      if (rem - w < minW) w = rem;
    }
    out.push({ x0: x, x1: x + w, w });
    x += w;
  }
  return out;
}

function pickAwn(rng) {
  const c1 = rng.pick(PALETTE.awnings);
  const c2 = rng.chance(0.75) ? '#f5efe0' : rng.pick(['#f0cc8c', '#e8dcc0', '#f7e3c2']);
  return [c1, c2];
}

/** Build a row of attached buildings along X. facing '+z' or '-z'. Returns count. */
function buildRow(world, { x0, x1, zMin, zMax, facing = '+', minW = 0.8, maxW = 1.2, gap = 0.035, make, setback = 0.035, skip = null }) {
  const b = world.builder, rng = world.rng;
  const units = splitUnits(rng, x0, x1, minW, maxW);
  const frontEdge = facing === '+' ? zMax - setback : zMin + setback;
  const backEdge = facing === '+' ? zMin : zMax;
  const D = Math.abs(frontEdge - backEdge);
  const centerZ = (frontEdge + backEdge) / 2;
  const ry = facing === '+' ? 0 : Math.PI;
  let i = 0;
  for (const u of units) {
    const W = u.w - gap;
    const cx = (u.x0 + u.x1) / 2;
    if (skip && skip(i, units.length, cx)) { i++; continue; }
    const opts = make(i, units.length, W, D, cx);
    if (!opts) { i++; continue; }
    opts.W = W; opts.D = D;
    b.push(cx, 0.08, centerZ, ry);
    townhouse(b, world, opts);
    b.pop();
    i++;
  }
  return units.length;
}

// ─────────────── townhouse option generators per street ───────────────

function decaturRowOpts(rng, i, n, W, D) {
  const floors = rng.chance(0.38) ? 3 : 2;
  const wall = rng.pick(PALETTE.stucco);
  const trim = rng.pick(PALETTE.trim);
  const shutter = rng.pick(PALETTE.shutters);
  const lib = SIGN_LIBRARY.decatur;
  const sg = rng.pick(lib);
  const shop = rng.chance(0.9);
  const roofType = rng.chance(0.6) ? 'gableX' : rng.chance(0.5) ? 'hip' : 'mansard';
  const gallery = rng.chance(0.5) ? 'gallery2' : rng.chance(0.55) ? 'balcony' : 'none';
  return {
    floors, wall, trim, shutter, doorColor: rng.pick(['#2e4a3c', '#5a2a2a', '#27405e', '#6b3d22', '#3d2b47']),
    roofColor: rng.pick(PALETTE.roofs), roofType, gallery, iron: rng.pick(PALETTE.iron),
    floor: rng.pick(['#d9c8aa', '#cbb693', '#e0d0b4']), shop,
    awning: shop && rng.chance(0.68), awningColors: pickAwn(rng),
    sign: shop ? sg[0] : null, signBg: sg[1], signFg: sg[2], signFg2: sg[2],
    blade: shop && rng.chance(0.24) ? rng.pick(['CAFE', 'PO-BOYS', 'SEAFOOD', 'FRENCH MARKET', 'CIGARS', 'OYSTERS']) : null,
    neon: false, dentils: rng.chance(0.5), archWindows: true, gableWindow: rng.chance(0.3),
    back: false, floorH: FLOOR_H, groundH: 0.55,
  };
}

function chartresRowOpts(rng, i, n, W, D) {
  const floors = rng.chance(0.35) ? 3 : 2;
  const wall = rng.pick(PALETTE.stucco);
  const trim = rng.pick(PALETTE.trim);
  const shop = rng.chance(0.62);
  const sg = rng.pick(SIGN_LIBRARY.chartres);
  const gallery = rng.chance(0.42) ? 'balcony' : rng.chance(0.3) ? 'gallery2' : 'none';
  return {
    floors, wall, trim, shutter: rng.pick(PALETTE.shutters), roofColor: rng.pick(PALETTE.roofs),
    roofType: rng.chance(0.45) ? 'hip' : rng.chance(0.85) ? 'gableX' : 'gableZ', gallery,
    iron: rng.pick(PALETTE.iron), floor: '#d5c4a6', shop,
    awning: shop && rng.chance(0.4), awningColors: pickAwn(rng),
    sign: shop ? sg[0] : null, signBg: sg[1], signFg: sg[2], blade: shop && rng.chance(0.2) ? rng.pick(['BOOKS', 'TAROT', 'CAFE', 'POSTCARDS']) : null,
    neon: false, archWindows: true, shuttersP: 0.86, dentils: rng.chance(0.4), back: false,
    gableWindow: rng.chance(0.35), floorH: FLOOR_H, groundH: 0.55,
  };
}

function royalRowOpts(rng, i, n, W, D) {
  const floors = rng.chance(0.45) ? 3 : 2;
  const wall = rng.pick(PALETTE.stucco);
  const trim = rng.pick(PALETTE.trim);
  const sg = rng.pick(SIGN_LIBRARY.royal);
  const gallery = rng.chance(0.5) ? 'gallery2' : rng.chance(0.5) ? 'balcony' : 'none';
  return {
    floors, wall, trim, shutter: rng.pick(PALETTE.shutters), roofColor: rng.pick(PALETTE.roofs),
    roofType: rng.chance(0.12) ? 'mansard' : rng.chance(0.55) ? 'gableX' : 'hip', gallery,
    iron: rng.pick(PALETTE.iron), floor: rng.pick(['#d9c8aa', '#cfbfa2', '#e2d2b6']), shop: true,
    awning: rng.chance(0.5), awningColors: pickAwn(rng),
    sign: sg[0], signBg: sg[1], signFg: sg[2],
    blade: rng.chance(0.42) ? rng.pick(['GALLERY', 'ANTIQUES', 'FINE ART', 'JEWELRY', 'BOUTIQUE']) : null,
    neon: false, dentils: rng.chance(0.55), archWindows: true, back: true, backBalcony: rng.chance(0.35),
    floorH: FLOOR_H, groundH: 0.55,
  };
}

function bourbonRowOpts(rng, i, n, W, D) {
  const floors = rng.chance(0.45) ? 3 : 2;
  const bright = ['#e9b8a8', '#d98e73', '#f2c9a8', '#c9a7b8', '#aec9c0', '#e9d19f', '#dcb890', '#cf8a72', '#f6eedb', '#b99ad6', '#8fb8b0'];
  const wall = rng.chance(0.8) ? rng.pick(bright) : rng.pick(PALETTE.stucco);
  const trim = rng.pick(PALETTE.trim);
  const sg = rng.pick(SIGN_LIBRARY.bourbon);
  const neonColor = sg[1];
  const gallery = rng.chance(0.58) ? 'gallery2' : rng.chance(0.5) ? 'balcony' : 'none';
  const hasNeon = rng.chance(0.85);
  return {
    floors, wall, trim, shutter: rng.pick(PALETTE.shutters), roofColor: rng.pick(PALETTE.roofs),
    roofType: rng.chance(0.16) ? 'mansard' : rng.chance(0.55) ? 'gableX' : 'hip', gallery,
    iron: rng.pick([...PALETTE.iron, '#2b1d33']), floor: rng.pick(['#d9c8aa', '#c9b18f', '#e0cfb2']), shop: true,
    awning: rng.chance(0.62), awningColors: pickAwn(rng),
    sign: sg[0], neon: hasNeon, neonColor, signBg: '#170d24', signFg: neonColor,
    blade: rng.chance(0.68) ? rng.pick(SIGN_LIBRARY.bourbon.slice(0, 6)).map((v) => v[0]).concat(['JAZZ', 'BLUES', 'GUMBO', 'BAR'])[rng.int(0, 9)] : null,
    dentils: rng.chance(0.4), archWindows: true, back: true, backBalcony: rng.chance(0.4),
    floorH: FLOOR_H, groundH: 0.54,
  };
}

function bourbonNorthOpts(rng, i, n, W, D) {
  const floors = 2;
  const bright = ['#e6b89c', '#f2c9a8', '#c9a7b8', '#aec9c0', '#e9d19f', '#dd967c', '#f1d7c9', '#b99ad6', '#93b3ab', '#f2e3c6'];
  const wall = rng.pick(bright);
  const trim = rng.pick(PALETTE.trim);
  const sg = rng.pick(SIGN_LIBRARY.bourbon);
  const gallery = rng.chance(0.66) ? 'balcony' : rng.chance(0.4) ? 'gallery2' : 'none';
  return {
    floors, wall, trim, shutter: rng.pick(PALETTE.shutters), roofColor: rng.pick(PALETTE.roofs),
    roofType: rng.chance(0.7) ? 'gableX' : 'hip', gallery,
    iron: rng.pick([...PALETTE.iron, '#2b1d33']), floor: '#d6c4a4', shop: true,
    awning: rng.chance(0.45), awningColors: pickAwn(rng),
    sign: sg[0], neon: rng.chance(0.9), neonColor: sg[1], signBg: '#170d24', signFg: sg[1],
    blade: rng.chance(0.6) ? rng.pick(['JAZZ', 'BLUES', 'GUMBO', 'BAR', 'CAFE', 'BEADS']) : null,
    archWindows: true, back: false, floorH: FLOOR_H, groundH: 0.54, chimney: rng.chance(0.6),
  };
}

function makeShotgunOpts(rng, W, D) {
  const wall = rng.pick(PALETTE.shotguns);
  return {
    W, D, wall, trim: rng.pick(['#fbf3e2', '#f7ead0', '#fff8ec']),
    shutter: rng.pick(['#2f5d53', '#3d6b5c', '#2b4a5e', '#5a2a3a', '#fbf3e2', '#e9d8b8']),
    roofColor: rng.pick(['#5a5b60', '#63646a', '#52555c', '#6b6c72']),
    H: rng.range(0.54, 0.62), roofH: rng.range(0.34, 0.46), porchD: 0.26,
    doorX: rng.chance(0.5) ? -W * 0.17 : W * 0.17,
    camelback: rng.chance(0.18), swing: rng.chance(0.45), posts: W > 1.1 ? 4 : 3,
    floor: rng.pick(['#cdbb9c', '#d8c7a8', '#c2b092']),
  };
}

export function buildQuarter(world) {
  const b = world.builder, rng = world.rng;
  const cols = [
    { name: 'left', x0: BLOCK.midLeftX[0], x1: BLOCK.midLeftX[1] },
    { name: 'center', x0: BLOCK.superX[0], x1: BLOCK.superX[1] },
    { name: 'right', x0: BLOCK.midRightX[0], x1: BLOCK.midRightX[1] },
  ];

  // ── Band A (Decatur-facing and Chartres-facing rows around walled courtyards), mid blocks only ──
  for (const c of [cols[0], cols[2]]) {
    // Decatur row (faces +z)
    buildRow(world, {
      x0: c.x0, x1: c.x1, zMin: 2.18, zMax: 3.165, facing: '+', minW: 0.82, maxW: 1.18, gap: 0.04,
      make: (i, n, W, D) => decaturRowOpts(rng, i, n, W, D),
    });
    // Chartres row (faces -z)
    buildRow(world, {
      x0: c.x0, x1: c.x1, zMin: -1.52, zMax: -0.58, facing: '-', minW: 0.8, maxW: 1.18, gap: 0.04,
      make: (i, n, W, D) => chartresRowOpts(rng, i, n, W, D),
    });
    // courtyard between the two rows
    world.courtyards.push({ cx: (c.x0 + c.x1) / 2, cz: 0.82, w: c.x1 - c.x0 - 0.12, d: 2.7 });
  }

  // ── Row B: Royal Street storefronts, backs to Chartres ──
  for (const c of cols) {
    buildRow(world, {
      x0: c.x0, x1: c.x1, zMin: BLOCK.bandB[0] + 0.005, zMax: BLOCK.bandB[1] - 0.01, facing: '-',
      minW: 0.78, maxW: 1.2, gap: 0.035,
      make: (i, n, W, D) => royalRowOpts(rng, i, n, W, D),
    });
  }

  // ── Row C: Bourbon Street jazz clubs (south side of Bourbon), backs to Royal ──
  for (const c of cols) {
    buildRow(world, {
      x0: c.x0, x1: c.x1, zMin: BLOCK.bandC[0] + 0.005, zMax: BLOCK.bandC[1] - 0.01, facing: '-',
      minW: 0.8, maxW: 1.2, gap: 0.035,
      make: (i, n, W, D) => bourbonRowOpts(rng, i, n, W, D),
    });
  }

  // ── Row D1: Bourbon Street north side ──
  for (const c of cols) {
    buildRow(world, {
      x0: c.x0, x1: c.x1, zMin: -8.04, zMax: -7.175, facing: '+', minW: 0.82, maxW: 1.2, gap: 0.035,
      make: (i, n, W, D) => bourbonNorthOpts(rng, i, n, W, D),
    });
  }

  // ── Row D2: Esplanade Avenue shotgun houses ──
  for (const c of cols) {
    buildRow(world, {
      x0: c.x0, x1: c.x1, zMin: -9.11, zMax: -8.11, facing: '-', minW: 0.92, maxW: 1.28, gap: 0.07,
      make: (i, n, W, D, cx) => {
        const o = makeShotgunOpts(rng, W, D);
        return o;
      },
    });
  }

  // ── Outer strips ──
  // Left outer front: two creole cottages with a front garden, facing Decatur (+z)
  {
    const units = splitUnits(rng, -13.5, -11.02, 1.1, 1.35);
    for (const u of units) {
      const W = u.w - 0.08;
      const o = {
        W, D: 1.38, wall: rng.pick(PALETTE.stucco), trim: rng.pick(PALETTE.trim),
        shutter: rng.pick(PALETTE.shutters), roofColor: rng.pick(['#5b4b45', '#5c5450', '#514b4b', '#6b4a3e']),
        H: rng.range(0.62, 0.72),
      };
      b.push((u.x0 + u.x1) / 2, 0.08, 2.42, 0);
      creoleCottage(b, world, o);
      b.pop();
      world.plantings.push({ type: 'magnolia', x: (u.x0 + u.x1) / 2 + rng.range(-0.2, 0.2), z: 1.15, s: 0.7 });
      world.plantings.push({ type: 'flowerBed', x: (u.x0 + u.x1) / 2, z: 1.72, w: 0.86, d: 0.16 });
    }
  }

  // Outer mid rows facing the cross streets
  const outerRow = (sideX, facingRight, xMin, xMax, ry) => {
    const z0 = -5.85, z1 = -1.66;
    const units = splitUnits(rng, z0, z1, 1.18, 1.48);
    units.forEach((u, i) => {
      const W = u.w - 0.06;
      const cz = (u.x0 + u.x1) / 2;
      if (i === 1) {
        // a creole cottage between townhouses
        const o = { W, D: 1.75, wall: rng.pick(PALETTE.stucco), trim: rng.pick(PALETTE.trim), shutter: rng.pick(PALETTE.shutters), roofColor: rng.pick(PALETTE.roofs), H: rng.range(0.64, 0.72), galD: 0.32 };
        b.push(facingRight ? xMax - 0.875 : xMin + 0.875, 0.08, cz, ry);
        creoleCottage(b, world, o);
        b.pop();
      } else {
        const o = royalRowOpts(rng, i, units.length, W, 2.0);
        o.W = W; o.D = 2.0; o.back = false; o.floors = rng.chance(0.4) ? 3 : 2;
        o.gallery = rng.chance(0.55) ? 'gallery2' : rng.chance(0.5) ? 'balcony' : 'none';
        o.sign = rng.pick(SIGN_LIBRARY.general)[0];
        const sg = SIGN_LIBRARY.general.find((s) => s[0] === o.sign) || SIGN_LIBRARY.general[0];
        o.signBg = sg[1]; o.signFg = sg[2]; o.blade = rng.chance(0.3) ? o.sign : null; o.neon = false;
        b.push(facingRight ? xMax - 1.0 : xMin + 1.0, 0.08, cz, ry);
        townhouse(b, world, o);
        b.pop();
      }
    });
  };
  outerRow(-1, true, -13.25, -10.99, Math.PI / 2);   // left outer row faces +x
  outerRow(1, false, 10.99, 13.25, -Math.PI / 2);    // right outer row faces -x

  // ── Street signs on posts at the corners ──
  const crossName = (x) => (x < 0 ? (x > -8 ? 'ST. PETER ST' : 'ST. LOUIS ST') : (x < 8 ? 'ST. ANN ST' : 'DUMAINE ST'));
  const signs = [
    [4.95, 3.06, ['DECATUR ST', 'ST. ANN ST']],
    [-4.95, 3.06, ['DECATUR ST', 'ST. PETER ST']],
    [9.7, 3.06, ['DECATUR ST', 'DUMAINE ST']],
    [-9.7, 3.06, ['DECATUR ST', 'ST. LOUIS ST']],
    [4.95, -4.72, ['ROYAL ST', 'ST. ANN ST']],
    [-4.95, -4.72, ['ROYAL ST', 'ST. PETER ST']],
    [4.95, -7.02, ['BOURBON ST', 'ST. ANN ST']],
    [-4.95, -7.02, ['BOURBON ST', 'ST. PETER ST']],
    [4.6, -9.13, ['ESPLANADE AV', 'ST. ANN ST']],
    [-4.6, -9.13, ['ESPLANADE AV', 'ST. PETER ST']],
  ];
  for (const [x, z, names] of signs) addStreetSign(world, x, z, names);
}

/** Wall of a little private courtyard at the back of a row (used sparingly) — kept simple. */
export function courtyardWalls() {}
