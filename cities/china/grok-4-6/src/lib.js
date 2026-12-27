import * as THREE from 'three';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Rng {
  constructor(seed) {
    this.f = mulberry32(seed);
  }
  next() {
    return this.f();
  }
  range(a, b) {
    return a + this.next() * (b - a);
  }
  int(a, b) {
    return Math.floor(this.range(a, b + 1));
  }
  pick(arr) {
    return arr[this.int(0, arr.length - 1)];
  }
  chance(p) {
    return this.next() < p;
  }
  sign() {
    return this.next() < 0.5 ? -1 : 1;
  }
}

export const C = {
  woodDark: 0x3a2416,
  wood: 0x6b3d1f,
  woodLight: 0x8d5a32,
  lacquer: 0x7a241c,
  vermillion: 0xa02828,
  roof: 0x2a2c33,
  roofBlue: 0x2c3540,
  plaster: 0xe6d5bc,
  stone: 0x6e6a62,
  stoneDark: 0x4a4741,
  moss: 0x4a5a38,
  gold: 0xd4a054,
  lantern: 0xc41e30,
  glow: 0xff9a4d,
  water: 0x0e3036,
  indigo: 0x1b2744,
  peach: 0xf0a3b8,
  leaf: 0x3d5a32,
  willow: 0x6a8a44,
  night: 0x0b1020,
};

export function color(hex) {
  return new THREE.Color(hex);
}

export function vary(hex, rng, amount = 0.07) {
  const c = new THREE.Color(hex);
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl);
  hsl.h = (hsl.h + rng.range(-amount, amount) + 1) % 1;
  hsl.s = THREE.MathUtils.clamp(hsl.s + rng.range(-amount, amount), 0.05, 0.95);
  hsl.l = THREE.MathUtils.clamp(hsl.l + rng.range(-amount * 1.2, amount * 1.2), 0.04, 0.9);
  c.setHSL(hsl.h, hsl.s, hsl.l);
  return c;
}

export function shadow(mesh, cast = true, receive = true) {
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}

export function box(w, h, d, mat) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  return shadow(m);
}

export function cyl(rTop, rBot, h, segs, mat) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, segs), mat);
  return shadow(m);
}

export function sph(r, segs, mat) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, segs, segs), mat);
  return shadow(m, true, false);
}

export function mat(opts) {
  return new THREE.MeshStandardMaterial(opts);
}

export function roundedRectShape(w, h, r, clockwise = false) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  if (!clockwise) {
    s.moveTo(-hw + r, -hh);
    s.lineTo(hw - r, -hh);
    s.quadraticCurveTo(hw, -hh, hw, -hh + r);
    s.lineTo(hw, hh - r);
    s.quadraticCurveTo(hw, hh, hw - r, hh);
    s.lineTo(-hw + r, hh);
    s.quadraticCurveTo(-hw, hh, -hw, hh - r);
    s.lineTo(-hw, -hh + r);
    s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  } else {
    s.moveTo(-hw + r, -hh);
    s.quadraticCurveTo(-hw, -hh, -hw, -hh + r);
    s.lineTo(-hw, hh - r);
    s.quadraticCurveTo(-hw, hh, -hw + r, hh);
    s.lineTo(hw - r, hh);
    s.quadraticCurveTo(hw, hh, hw, hh - r);
    s.lineTo(hw, -hh + r);
    s.quadraticCurveTo(hw, -hh, hw - r, -hh);
    s.lineTo(-hw + r, -hh);
  }
  return s;
}

export function lerpHex(a, b, t) {
  const ca = new THREE.Color(a);
  const cb = new THREE.Color(b);
  return ca.lerp(cb, t);
}

export const RIVER_HALF = 4.35;
export const TOWN_LEN = 36;
