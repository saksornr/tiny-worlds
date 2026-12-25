import * as THREE from 'three';

export const TAU = Math.PI * 2;

export const rand = (a, b) => a + Math.random() * (b - a);
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
export function lerp(a, b, t) { return a + (b - a) * t; }
export function damp(t, lambda, dt) { return 1 - Math.exp(-lambda * dt); }
export function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}
export function dampT(t, lambda, dt) { return Math.exp(-lambda * dt); }
export function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }
export function range(n) { return (Math.random() < 0.5 ? -1 : 1) * rand(0.5, 1) * n; }
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
