import * as THREE from 'three';
import {
  makeBrickTexture,
  makePlasterTexture,
  makeCobbleTexture,
  makeBrickWalkTexture,
  makeGrassTexture,
  makeWoodTexture,
  makeRoofTexture,
} from './textures.js';

export function createMaterials() {
  const brickMap = makeBrickTexture();
  const plasterMap = makePlasterTexture('#dccfb6');
  const creamMap = makePlasterTexture('#efe4cf');
  const sageMap = makePlasterTexture('#c5cbb0');
  const blushMap = makePlasterTexture('#e2c4b4');
  const cobbleMap = makeCobbleTexture();
  const walkMap = makeBrickWalkTexture();
  const grassMap = makeGrassTexture();
  const woodMap = makeWoodTexture();
  const roofMap = makeRoofTexture();

  const std = (opts) => new THREE.MeshStandardMaterial(opts);

  const mats = {
    brick: std({ map: brickMap, roughness: 0.86, metalness: 0.02, color: 0xffffff }),
    brickDark: std({ map: brickMap, roughness: 0.88, color: 0xc9a090 }),
    plaster: std({ map: plasterMap, roughness: 0.9, color: 0xffffff }),
    cream: std({ map: creamMap, roughness: 0.82, color: 0xffffff }),
    sage: std({ map: sageMap, roughness: 0.88, color: 0xffffff }),
    blush: std({ map: blushMap, roughness: 0.88, color: 0xffffff }),
    stone: std({ map: creamMap, roughness: 0.78, color: 0xf3ead8 }),
    cobble: std({ map: cobbleMap, roughness: 0.92, color: 0xffffff }),
    sidewalk: std({ map: walkMap, roughness: 0.9, color: 0xffffff }),
    grass: std({ map: grassMap, roughness: 0.92, color: 0xffffff }),
    lawnDark: std({ map: grassMap, roughness: 0.92, color: 0xe4f0c8 }),
    wood: std({ map: woodMap, roughness: 0.72, color: 0xffffff }),
    woodDark: std({ map: woodMap, roughness: 0.7, color: 0xb08968 }),
    roof: std({ map: roofMap, roughness: 0.8, color: 0xffffff }),
    roofRed: std({ map: roofMap, roughness: 0.78, color: 0xc47a62 }),
    slate: std({ color: 0x4a5158, roughness: 0.7, metalness: 0.08 }),
    shutter: std({ color: 0x243f34, roughness: 0.62 }),
    shutterBlue: std({ color: 0x2a3f55, roughness: 0.62 }),
    door: std({ color: 0x3a2418, roughness: 0.55 }),
    doorRed: std({ color: 0x6e2420, roughness: 0.55 }),
    iron: std({ color: 0x1c1c1e, roughness: 0.4, metalness: 0.7 }),
    gold: std({ color: 0xd4a84b, roughness: 0.28, metalness: 0.82, emissive: 0x6a4a10, emissiveIntensity: 0.12 }),
    whitePaint: std({ color: 0xf4efe4, roughness: 0.55 }),
    trim: std({ color: 0xf7f1e4, roughness: 0.5 }),
    window: std({
      color: 0x7f97a0,
      roughness: 0.18,
      metalness: 0.22,
      emissive: 0xffc27a,
      emissiveIntensity: 0.04,
    }),
    windowDark: std({
      color: 0x3d4c52,
      roughness: 0.22,
      metalness: 0.18,
      emissive: 0xffb86a,
      emissiveIntensity: 0.03,
    }),
    lampGlow: std({
      color: 0xffe2a8,
      emissive: 0xffc878,
      emissiveIntensity: 0.2,
      roughness: 0.3,
    }),
    bark: std({ color: 0x4a3424, roughness: 0.92 }),
    barkLight: std({ color: 0x5c4330, roughness: 0.9 }),
    oak: std({ color: 0x2c4a28, roughness: 0.86 }),
    oakMid: std({ color: 0x3a5c30, roughness: 0.84 }),
    oakLite: std({ color: 0x4a6e38, roughness: 0.82 }),
    moss: std({ color: 0xb7c49a, roughness: 0.95 }),
    mossDark: std({ color: 0x8d9a74, roughness: 0.95 }),
    palm: std({ color: 0x3d6a34, roughness: 0.8 }),
    azaleaPink: std({ color: 0xd46a86, roughness: 0.7 }),
    azaleaWhite: std({ color: 0xf0e6ea, roughness: 0.7 }),
    azaleaCoral: std({ color: 0xe08a62, roughness: 0.7 }),
    hedge: std({ color: 0x2f542c, roughness: 0.9 }),
    waterFoam: std({ color: 0xc5d8cc, roughness: 0.4, transparent: true, opacity: 0.45 }),
    fountain: std({ color: 0xe8e2d4, roughness: 0.45, metalness: 0.08 }),
    fountainWater: std({
      color: 0x6aa0a8,
      roughness: 0.12,
      metalness: 0.2,
      transparent: true,
      opacity: 0.72,
    }),
    horse: std({ color: 0x3a2a20, roughness: 0.7 }),
    horseBay: std({ color: 0x6a3e28, roughness: 0.7 }),
    carriage: std({ color: 0x2a1c14, roughness: 0.5 }),
    carriageGreen: std({ color: 0x1f3a2c, roughness: 0.5 }),
    trolley: std({ color: 0x8b2e24, roughness: 0.45, metalness: 0.15 }),
    boat: std({ color: 0xf0ebe0, roughness: 0.5 }),
    boatHull: std({ color: 0x2c3a48, roughness: 0.55 }),
    skin: [
      std({ color: 0xf0c8a8, roughness: 0.7 }),
      std({ color: 0xc68a62, roughness: 0.7 }),
      std({ color: 0x8d5a3c, roughness: 0.7 }),
      std({ color: 0x5c3a28, roughness: 0.7 }),
      std({ color: 0xe8b892, roughness: 0.7 }),
    ],
    cloth: [
      std({ color: 0x2f4d6e, roughness: 0.75 }),
      std({ color: 0x8b3a32, roughness: 0.75 }),
      std({ color: 0xe8dcc4, roughness: 0.75 }),
      std({ color: 0x2d4a3a, roughness: 0.75 }),
      std({ color: 0xc4a05a, roughness: 0.75 }),
      std({ color: 0x4a3a58, roughness: 0.75 }),
      std({ color: 0xd8d2c8, roughness: 0.75 }),
      std({ color: 0x3a3a3c, roughness: 0.75 }),
    ],
    asphalt: std({ color: 0x3a3834, roughness: 0.92 }),
    sand: std({ color: 0xc2b08a, roughness: 0.95 }),
    plaque: std({ color: 0xc4a05a, roughness: 0.35, metalness: 0.7 }),
    table: std({ color: 0x1a120e, roughness: 0.85 }),
    cloud: std({ color: 0xf4efe6, roughness: 1, transparent: true, opacity: 0.78, depthWrite: false }),
    bird: std({ color: 0x2a2420, roughness: 0.6 }),
  };

  mats.windowMats = [mats.window, mats.windowDark];
  mats.glowMats = [mats.window, mats.windowDark, mats.lampGlow, mats.gold];
  return mats;
}

export function setNightGlow(mats, night, golden) {
  const win = 0.04 + night * 1.55 + golden * 0.18;
  mats.window.emissiveIntensity = win;
  mats.windowDark.emissiveIntensity = win * 0.85;
  mats.lampGlow.emissiveIntensity = 0.15 + night * 2.4 + golden * 0.7;
  mats.gold.emissiveIntensity = 0.1 + golden * 0.25 + night * 0.35;
}
