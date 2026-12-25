import * as THREE from 'three';
import { gauss, fbm, smoothstep } from './utils.js';

export const WATER_Y = 0.02;
export const TRAY = { halfX: 12.2, halfZ: 10.2 };

/** Meandering river running west-to-east through the middle, widening into the lotus pond. */
export const RIVER_POINTS = [
  [-13.2, -2.0], [-10.0, -0.9], [-7.0, 1.05], [-4.0, 1.55],
  [-1.0, 0.45], [1.9, -0.55], [4.7, -0.1], [7.6, 1.25], [10.6, 2.15], [13.2, 2.5],
];

export const riverCurve = new THREE.CatmullRomCurve3(
  RIVER_POINTS.map(([x, z]) => new THREE.Vector3(x, 0, z)),
  false, 'catmullrom', 0.5
);

const riverSamples = riverCurve.getPoints(90);

export function distToRiver(x, z) {
  let best = 1e9;
  for (let i = 0; i < riverSamples.length; i++) {
    const p = riverSamples[i];
    const dx = x - p.x, dz = z - p.z;
    const d = dx * dx + dz * dz;
    if (d < best) best = d;
  }
  return Math.sqrt(best);
}

export function terrainHeight(x, z) {
  let h = 0;
  h += 1.62 * gauss(x, z, -5.4, -4.7, 5.9, 4.6);  // NW: main hall hill
  h += 1.45 * gauss(x, z, 5.2, -4.9, 5.6, 4.6);   // NE: pagoda hill
  h += 1.30 * gauss(x, z, 6.1, 5.0, 5.5, 4.8);    // SE: tea pavilion hill
  h += 1.18 * gauss(x, z, -6.6, 5.4, 5.1, 4.6);   // SW: bamboo & village hill
  h += 0.85 * gauss(x, z, 0.0, -7.6, 4.6, 2.5);   // north ridge
  h += 0.78 * gauss(x, z, -0.4, 7.6, 4.4, 2.5);   // south ridge
  h += 0.10 * (fbm(x * 0.42 + 3, z * 0.42 + 7, 3) - 0.45);

  const pond = 2.55 * gauss(x, z, -0.7, 0.45, 3.45, 2.55);
  const river = 2.5 * Math.exp(-Math.pow(distToRiver(x, z) / 1.55, 2));
  h -= Math.max(pond, river);

  const edge = Math.min(11.5 - Math.abs(x), 9.55 - Math.abs(z));
  h *= smoothstep(0.0, 2.4, edge);
  h -= 0.34;
  return h;
}

export function isLand(x, z, margin = 0.05) {
  return terrainHeight(x, z) > WATER_Y + margin;
}

/** Flat stone platforms are blended into the terrain where landmarks sit. */
export const PLATEAUS = [
  { x: -5.4, z: -4.7, rx: 3.4, rz: 2.8, y: 0.92, blend: 1.4 },   // Main hall
  { x: 5.2, z: -4.9, rx: 2.5, rz: 2.5, y: 0.86, blend: 1.2 },    // Pagoda
  { x: 6.3, z: 5.0, rx: 2.3, rz: 2.1, y: 0.78, blend: 1.2 },     // Tea pavilion
  { x: -6.8, z: 5.4, rx: 2.9, rz: 2.3, y: 0.72, blend: 1.2 },    // Moon gate court
  { x: 0.0, z: -7.4, rx: 2.4, rz: 1.5, y: 0.62, blend: 1.0 },    // North ridge garden
];

/** Final terrain height including flattened building terraces. */
export function groundHeight(x, z) {
  let h = terrainHeight(x, z);
  for (const p of PLATEAUS) {
    const d = Math.hypot((x - p.x) / p.rx, (z - p.z) / p.rz);
    const w = 1 - smoothstep(0.72, 1.0 + p.blend / Math.max(p.rx, p.rz), d);
    h = h * (1 - w) + p.y * w;
  }
  return h;
}
