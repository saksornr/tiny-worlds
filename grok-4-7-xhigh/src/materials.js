import * as THREE from 'three';

export function createMaterials(tex) {
  const std = (opts) => new THREE.MeshStandardMaterial(opts);

  return {
    wood: std({ map: tex.wood, roughness: 0.72, metalness: 0.04, color: 0xffffff }),
    darkWood: std({ map: tex.darkWood, roughness: 0.68, metalness: 0.05 }),
    vermillion: std({ color: 0xb4332a, roughness: 0.48, metalness: 0.08 }),
    vermillionDark: std({ color: 0x7e241e, roughness: 0.55, metalness: 0.06 }),
    gold: std({ color: 0xc9a15b, roughness: 0.32, metalness: 0.72 }),
    plaster: std({ map: tex.plaster, roughness: 0.86, metalness: 0.0 }),
    stone: std({ map: tex.stone, roughness: 0.9, metalness: 0.02 }),
    mossStone: std({ map: tex.mossStone, roughness: 0.92, metalness: 0.02 }),
    roof: std({ map: tex.roof, roughness: 0.62, metalness: 0.12, side: THREE.DoubleSide }),
    goldRoof: std({ map: tex.goldRoof, roughness: 0.4, metalness: 0.35, side: THREE.DoubleSide }),
    grass: std({ map: tex.grass, roughness: 0.92, metalness: 0.0, color: 0xcfe6b4 }),
    dirt: std({ map: tex.dirt, roughness: 0.96 }),
    lattice: std({
      map: tex.lattice,
      roughness: 0.55,
      metalness: 0.08,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide
    }),
    lanternPaper: std({
      map: tex.lantern,
      color: 0xffc27a,
      emissive: 0xff7a32,
      emissiveIntensity: 0.85,
      roughness: 0.45,
      metalness: 0.0,
      side: THREE.DoubleSide
    }),
    silk: std({ map: tex.silk, roughness: 0.62, side: THREE.DoubleSide }),
    leaf: std({ color: 0x3d7a45, roughness: 0.7, side: THREE.DoubleSide }),
    leafDark: std({ color: 0x245c38, roughness: 0.74, side: THREE.DoubleSide }),
    maple: std({ color: 0xc4532a, roughness: 0.68, side: THREE.DoubleSide }),
    mapleGold: std({ color: 0xd4892a, roughness: 0.66, side: THREE.DoubleSide }),
    bamboo: std({ color: 0x6f9a3e, roughness: 0.55 }),
    bambooDark: std({ color: 0x4d732c, roughness: 0.6 }),
    lotusPink: std({ color: 0xf0a8bc, roughness: 0.5, side: THREE.DoubleSide }),
    lotusWhite: std({ color: 0xf7efe4, roughness: 0.5, side: THREE.DoubleSide }),
    blossom: std({ color: 0xf3b7c6, roughness: 0.55, side: THREE.DoubleSide }),
    pad: std({ color: 0x2f7a45, roughness: 0.7, side: THREE.DoubleSide }),
    ink: std({ color: 0x1a1410, roughness: 0.6 }),
    cream: std({ color: 0xf3ead7, roughness: 0.7 }),
    skin: std({ color: 0xe2b892, roughness: 0.62 }),
    hair: std({ color: 0x1c1410, roughness: 0.55 }),
    tableWood: std({ map: tex.wood, roughness: 0.55, metalness: 0.06, color: 0xd8b48a }),
    plaque: std({ map: tex.plaque, roughness: 0.5, metalness: 0.15 }),
    waterDeep: 0x0d4d5c
  };
}
