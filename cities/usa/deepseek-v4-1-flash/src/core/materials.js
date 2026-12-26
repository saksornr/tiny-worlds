import * as THREE from 'three';

/** Shared materials for the static batched world. */
export function createMaterials() {
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const mats = {
    matte: std({ roughness: 0.88, metalness: 0.0 }),
    satin: std({ roughness: 0.52, metalness: 0.06 }),
    roof: std({ roughness: 0.78, metalness: 0.08 }),
    iron: std({ roughness: 0.48, metalness: 0.55 }),
    gold: std({ roughness: 0.3, metalness: 0.92 }),
    winLit: std({ roughness: 0.24, metalness: 0.18, emissive: new THREE.Color('#ffb25a'), emissiveIntensity: 1 }),
    winDim: std({ roughness: 0.28, metalness: 0.18, emissive: new THREE.Color('#ff8f45'), emissiveIntensity: 0.5 }),
    winDark: std({ roughness: 0.16, metalness: 0.55, emissive: new THREE.Color('#43629a'), emissiveIntensity: 0.45 }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  };
  return mats;
}

/** Materials for dynamic vertex-coloured things (people, vehicles, riverboat). */
export function createDynamicMaterials() {
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  return {
    paint: std({ roughness: 0.55, metalness: 0.12 }),
    gloss: std({ roughness: 0.28, metalness: 0.35 }),
    fabric: std({ roughness: 0.92, metalness: 0.0 }),
    skin: std({ roughness: 0.72, metalness: 0.0 }),
    glass: std({ roughness: 0.12, metalness: 0.5, emissive: new THREE.Color('#ffb45e'), emissiveIntensity: 0.8 }),
    glow: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  };
}
