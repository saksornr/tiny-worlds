import * as THREE from 'three';
import { shareMat } from './utils.js';

export function createMaterials(tex) {
  const m = {};

  m.stucco = shareMat(0xefe6d2, { roughness: 0.9, map: tex.stucco });
  m.stuccoCream = shareMat(0xf5f0e6, { roughness: 0.88 });
  m.stuccoWarm = shareMat(0xf0dfc2, { roughness: 0.88 });
  m.brick = shareMat(0xb25548, { roughness: 0.86, map: tex.brick });
  m.slate = shareMat(0x3c4450, { roughness: 0.55, metalness: 0.1 });
  m.roofTile = shareMat(0x6a3a32, { roughness: 0.8 });
  m.iron = shareMat(0x1a1a18, { roughness: 0.4, metalness: 0.55 });
  m.ironLace = new THREE.MeshStandardMaterial({
    color: 0x1a1a18,
    roughness: 0.38,
    metalness: 0.6,
    alphaMap: tex.ironLace,
    transparent: true,
    side: THREE.DoubleSide,
    alphaTest: 0.3
  });
  m.gold = shareMat(0xc9a24a, { roughness: 0.35, metalness: 0.7 });
  m.brass = shareMat(0xb08a3e, { roughness: 0.32, metalness: 0.75 });
  m.wood = shareMat(0x5a3a22, { roughness: 0.8, map: tex.wood });
  m.woodDark = shareMat(0x2a1810, { roughness: 0.78 });
  m.cobble = shareMat(0x8a8174, { roughness: 0.92, map: tex.cobble });
  m.grass = shareMat(0x4a6b38, { roughness: 0.95, map: tex.grass });
  m.dirt = shareMat(0x6a5438, { roughness: 0.95 });
  m.stone = shareMat(0xb7aea0, { roughness: 0.86 });
  m.water = new THREE.MeshPhysicalMaterial({
    color: 0x6b7548,
    roughness: 0.18,
    metalness: 0.0,
    transmission: 0.15,
    thickness: 0.6,
    transparent: true,
    opacity: 0.94,
    map: tex.water,
    envMapIntensity: 1.2
  });
  m.glassDay = shareMat(0x87a8c8, { roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.55 });
  m.windowLit = shareMat(0xffd18a, {
    roughness: 0.4,
    emissive: 0xffc978,
    emissiveIntensity: 0.0
  });
  m.lampGlow = shareMat(0xffe6a8, {
    roughness: 0.2,
    emissive: 0xffcc66,
    emissiveIntensity: 0.35
  });
  m.palm = shareMat(0x8a5a32, { roughness: 0.85 });
  m.trunk = shareMat(0x4a3424, { roughness: 0.9 });
  m.leaf = shareMat(0x3d6b32, { roughness: 0.86, map: tex.leaf });
  m.leafDark = shareMat(0x2a4a28, { roughness: 0.88 });
  m.moss = shareMat(0x8a8f70, { roughness: 0.95, transparent: true, opacity: 0.85 });
  m.fern = shareMat(0x3f7a3a, { roughness: 0.8 });
  m.beadP = shareMat(0x5c2d91, { roughness: 0.25, metalness: 0.3 });
  m.beadG = shareMat(0x009a44, { roughness: 0.25, metalness: 0.3 });
  m.beadY = shareMat(0xf0c014, { roughness: 0.25, metalness: 0.3 });
  m.white = shareMat(0xf6f1e6, { roughness: 0.55 });
  m.black = shareMat(0x161513, { roughness: 0.5 });
  m.red = shareMat(0x8b1e2d, { roughness: 0.55 });
  m.greenPaint = shareMat(0x2f5e3a, { roughness: 0.6 });
  m.streetcarGreen = shareMat(0x3a5c32, { roughness: 0.55 });
  m.hull = shareMat(0xf4f0e6, { roughness: 0.5 });
  m.paddle = shareMat(0x9a1c28, { roughness: 0.55 });
  m.awning = shareMat(0xf3f0e4, { roughness: 0.7, map: tex.awning });
  m.awningRed = shareMat(0xf3f0e4, { roughness: 0.7, map: tex.awningRed });
  m.clock = shareMat(0xffffff, { roughness: 0.4, map: tex.clock, metalness: 0.05 });
  m.jazz = shareMat(0xffffff, {
    roughness: 0.45,
    map: tex.jazz,
    emissive: 0xffcc66,
    emissiveIntensity: 0.15
  });
  m.cafeSign = shareMat(0xffffff, { roughness: 0.5, map: tex.cafeSign });
  m.motto = shareMat(0xffffff, { roughness: 0.5, map: tex.motto, side: THREE.DoubleSide });
  m.fleur = shareMat(0xffffff, {
    roughness: 0.35,
    metalness: 0.55,
    map: tex.fleur,
    transparent: true,
    side: THREE.DoubleSide
  });
  m.plaque = shareMat(0xffffff, { roughness: 0.4, metalness: 0.35, map: tex.plaque });
  m.canvasA = shareMat(0xffffff, { roughness: 0.7, map: tex.paintingA });
  m.canvasB = shareMat(0xffffff, { roughness: 0.7, map: tex.paintingB });
  m.skin = [
    shareMat(0xe8c4a0, { roughness: 0.7 }),
    shareMat(0xc48a62, { roughness: 0.7 }),
    shareMat(0x8d5a3c, { roughness: 0.7 }),
    shareMat(0x5a3828, { roughness: 0.7 }),
    shareMat(0xf0d5b8, { roughness: 0.7 })
  ];
  m.cloth = [
    shareMat(0xf4ead6, { roughness: 0.8 }),
    shareMat(0x2c2c2c, { roughness: 0.7 }),
    shareMat(0x5c2d91, { roughness: 0.7 }),
    shareMat(0x1f6b3a, { roughness: 0.7 }),
    shareMat(0xb83a3a, { roughness: 0.7 }),
    shareMat(0x3d5a8a, { roughness: 0.7 }),
    shareMat(0xd4a54a, { roughness: 0.7 }),
    shareMat(0xe08a6a, { roughness: 0.7 }),
    shareMat(0x1a1a18, { roughness: 0.65 }),
    shareMat(0xf0c014, { roughness: 0.65 })
  ];
  m.town = [
    shareMat(0xe08a6a, { roughness: 0.86 }),
    shareMat(0x7fb59a, { roughness: 0.86 }),
    shareMat(0xd4a54a, { roughness: 0.86 }),
    shareMat(0xb39bc7, { roughness: 0.86 }),
    shareMat(0xefc4a0, { roughness: 0.86 }),
    shareMat(0xd4655a, { roughness: 0.86 }),
    shareMat(0xefe6d0, { roughness: 0.86 }),
    shareMat(0x3d7a7a, { roughness: 0.86 }),
    shareMat(0xcfc1a1, { roughness: 0.86 }),
    shareMat(0xa6453d, { roughness: 0.86 }),
    shareMat(0x8fa8c0, { roughness: 0.86 }),
    shareMat(0xd9b48a, { roughness: 0.86 })
  ];
  m.shutter = [
    shareMat(0x2f5e3a, { roughness: 0.75 }),
    shareMat(0x3d4a6b, { roughness: 0.75 }),
    shareMat(0x7a1c2b, { roughness: 0.75 }),
    shareMat(0x5c4030, { roughness: 0.75 }),
    shareMat(0xf4ead6, { roughness: 0.75 })
  ];
  m.mule = shareMat(0x6a5340, { roughness: 0.85 });
  m.note = shareMat(0x1a1a18, { roughness: 0.4 });

  m.windows = [];
  m.lamps = [];
  m.neons = [m.jazz];

  m.setNight = (amount) => {
    const w = amount;
    m.windowLit.emissiveIntensity = w * 1.4;
    m.lampGlow.emissiveIntensity = 0.25 + w * 1.6;
    m.jazz.emissiveIntensity = 0.12 + w * 1.1;
    m.windows.forEach((mat, i) => {
      const on = (i * 17) % 5 !== 0;
      mat.emissiveIntensity = on ? w * (1.1 + (i % 3) * 0.2) : w * 0.15;
    });
  };

  return m;
}
