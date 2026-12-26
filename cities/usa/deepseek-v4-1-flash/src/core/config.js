import * as THREE from 'three';

// Layout & mood definitions for The Miniature American City — New Orleans

export const LAND = {
  x: 13.6,
  zBack: -10.5,
  slabBottom: -1.45,
  tableR: 25.2,
  tableTop: -1.5,
  waterR: 24.2,
  waterY: -0.42,
  promenadeY: 0.02,
};

/** Front (river-side) edge of the crescent-shaped land mass. */
export function zEdge(x) {
  const t = Math.max(0, 1 - (x / 17) ** 2);
  return 1.4 + 5.8 * Math.sqrt(t);
}

export const STREETS = {
  decatur: { z0: 3.2, z1: 4.9, c: 4.05 }, // riverfront boulevard
  chartres: { z0: -2.55, z1: -1.55, c: -2.05 },
  royal: { z0: -4.8, z1: -3.75, c: -4.275 },
  bourbon: { z0: -7.15, z1: -5.95, c: -6.55 },
  esplanade: { z0: -10.05, z1: -9.15, c: -9.6 },
  crossX: [-10.4, -5.7, 5.7, 10.4],
  crossW: 1.1,
};

export const BLOCK = {
  superX: [-5.15, 5.15],
  midLeftX: [-9.85, -6.25],
  midRightX: [6.25, 9.85],
  outerLeftX: [-13.6, -10.95],
  outerRightX: [10.95, 13.6],
  // z bands of building blocks between streets
  bandA: [-1.55, 3.2],   // between Chartres & Decatur
  bandB: [-3.75, -2.55], // between Royal & Chartres
  bandC: [-5.95, -4.8],  // between Bourbon & Royal
  bandD: [-9.15, -7.15], // between Esplanade & Bourbon
  outerMid: [-5.95, -1.55],
  outerBack: [-9.15, -5.95],
};

export const SQUARE = { x0: -2.62, x1: 2.62, z0: 0.58, z1: 3.02, cx: 0, cz: 1.8 };

export const PALETTE = {
  stucco: [
    '#f2e3c6', '#e8c9a0', '#f0d9b5', '#dcb890', '#e6b89c', '#cf8a72', '#dd967c',
    '#eabca9', '#f4e6cf', '#c3d4bd', '#aec9c0', '#e9d19f', '#d6a677', '#bd8d72',
    '#f1d7c9', '#93b3ab', '#a8c0ac', '#f2c9a8', '#f6eedb', '#e3b38c', '#c9a7b8',
  ],
  shotguns: ['#e98a7a', '#7fc4bd', '#f2c76e', '#b99ad6', '#8ec98a', '#f4a261', '#6fb3d9', '#f28fa8', '#f5e6c8', '#9ad0c2'],
  trim: ['#fbf3e2', '#f7ead0', '#fff8ec', '#efe2c8'],
  shutters: ['#2f5d53', '#3d6b5c', '#1f3b4a', '#5a2a3a', '#54301f', '#2b4a5e', '#6b2d2d', '#274036', '#7a3f2c'],
  iron: ['#1d1b20', '#242126', '#191a1c', '#27231f', '#20302a', '#2b1d33'],
  roofs: ['#514b4b', '#5b4b45', '#464c53', '#5c5450', '#414149', '#6b4a3e', '#3f4b52', '#585047'],
  brick: ['#a8523d', '#b46248', '#94452f', '#c0704f', '#9c4f3c'],
  mardi: ['#7b3fa0', '#3fae7a', '#f2c14e', '#8e44ad', '#2ecc8f', '#ffd166'],
  awnings: ['#1e5a45', '#7b2d3a', '#2c4c7a', '#a8552e', '#4c2f6e', '#1f6f6a', '#b23a48'],
};

// ─────────────────────────── Moods (time of day) ───────────────────────────
export const MOODS = {
  golden: {
    label: 'Golden Hour',
    exposure: 1.16,
    sun: { color: '#ffb670', intensity: 3.9, pos: [-27, 20.5, 21] },
    fill: { color: '#8494e6', intensity: 0.62, pos: [18, 13, -14] },
    hemi: { sky: '#ffe0bd', ground: '#5a3f4e', intensity: 1.22 },
    fog: { color: '#8a5660', density: 0.0036 },
    sky: { zenith: '#232a66', mid: '#a2476e', horizon: '#ff9c58', glow: '#ffd991', stars: 0.0, moon: 0.25, clouds: 0.55, cloudLight: '#ffc08a', cloudDark: '#7a3f68' },
    water: { deep: '#1c3050', mid: '#39607a', shallow: '#a06a52', skyLow: '#ffb066', skyHigh: '#9c7796', sun: '#fff1cc', glint: 2.2, foam: '#ffe2bb' },
    winLit: 0.95, winDim: 0.42, winDark: 0.45,
    lamp: 0.95, neon: 0.9, glow: 0.62, fireflies: 0.55, mist: 0.32, stars: 0.0,
    bloom: 0.55, bloomThreshold: 0.64,
    pointLights: 0.6,
    grade: { blur: 2.3, focus: 0.5, band: 0.17, vignette: 0.38, saturation: 1.14, contrast: 1.03, warmth: 0.3 },
  },
  blue: {
    label: 'Blue Hour',
    exposure: 1.06,
    sun: { color: '#ff8a6a', intensity: 0.85, pos: [-32, 5, 16] },
    fill: { color: '#8ba0ff', intensity: 0.75, pos: [20, 16, 10] },
    hemi: { sky: '#9b8cff', ground: '#2a1e45', intensity: 0.78 },
    fog: { color: '#3d3a72', density: 0.0052 },
    sky: { zenith: '#131c4c', mid: '#4c3d8e', horizon: '#f0836f', glow: '#ffb48a', stars: 0.45, moon: 0.6, clouds: 0.5, cloudLight: '#f2a49a', cloudDark: '#47306e' },
    water: { deep: '#141f42', mid: '#2a3566', shallow: '#6b4668', skyLow: '#f08a74', skyHigh: '#4c4a9a', sun: '#ffd2b0', glint: 1.6, foam: '#f3c0b0' },
    winLit: 1.55, winDim: 0.85, winDark: 0.62,
    lamp: 1.6, neon: 1.5, glow: 1.05, fireflies: 0.85, mist: 0.55, stars: 0.45,
    bloom: 0.78, bloomThreshold: 0.58,
    pointLights: 1.05,
    grade: { blur: 2.4, focus: 0.52, band: 0.16, vignette: 0.46, saturation: 1.18, contrast: 1.05, warmth: 0.12 },
  },
  night: {
    label: 'Night',
    exposure: 1.12,
    sun: { color: '#9db4ff', intensity: 1.25, pos: [19, 24, 13] },
    fill: { color: '#ffae72', intensity: 0.32, pos: [-10, 9, 22] },
    hemi: { sky: '#38488f', ground: '#17122c', intensity: 0.5 },
    fog: { color: '#141a3a', density: 0.0058 },
    sky: { zenith: '#050817', mid: '#101b45', horizon: '#2c2f6b', glow: '#5d4a8c', stars: 1.0, moon: 1.0, clouds: 0.3, cloudLight: '#4d5a9e', cloudDark: '#121838' },
    water: { deep: '#07102a', mid: '#15224e', shallow: '#3a2c5e', skyLow: '#3a3478', skyHigh: '#141a44', sun: '#dfe6ff', glint: 2.0, foam: '#9fb0e8' },
    winLit: 2.35, winDim: 1.35, winDark: 0.5,
    lamp: 2.4, neon: 2.1, glow: 1.7, fireflies: 1.0, mist: 0.42, stars: 1.0,
    bloom: 0.95, bloomThreshold: 0.52,
    pointLights: 1.35,
    grade: { blur: 2.5, focus: 0.52, band: 0.16, vignette: 0.5, saturation: 1.18, contrast: 1.06, warmth: -0.04 },
  },
};

/** Recursively interpolate a "mood" (hex strings, numbers, nested objects). */
export function lerpMood(out, a, b, t) {
  for (const k of Object.keys(b)) {
    const va = a[k], vb = b[k];
    if (va === undefined) { out[k] = vb; continue; }
    if (typeof vb === 'number') out[k] = va + (vb - va) * t;
    else if (typeof vb === 'string') {
      if (vb[0] === '#') {
        if (!out[k] || !out[k].isColor) out[k] = new THREE.Color();
        out[k].set(va).lerp(_tmpColor.set(vb), t);
      } else out[k] = vb;
    } else if (typeof vb === 'object') {
      if (!out[k]) out[k] = {};
      lerpMood(out[k], va, vb, t);
    }
  }
}
const _tmpColor = new THREE.Color();

export function cloneMood(m) {
  const c = {};
  for (const k of Object.keys(m)) {
    const v = m[k];
    if (typeof v === 'string' && v[0] === '#') c[k] = new THREE.Color(v);
    else if (typeof v === 'number') c[k] = v;
    else if (typeof v === 'object') c[k] = cloneMood(v);
    else c[k] = v;
  }
  return c;
}

