import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Merge all static, single-material meshes sharing a material into one draw call.
// Animated objects (marked userData.dynamic or descendants of dynamic roots) stay intact.
export function optimizeStatic(scene) {
  scene.updateMatrixWorld(true);
  const isDynamic = (obj) => {
    let o = obj;
    while (o) {
      if (o.userData?.dynamic) return true;
      o = o.parent;
    }
    return false;
  };

  const buckets = new Map();
  const removable = [];
  const candidates = [];
  scene.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh || !obj.visible) return;
    if (isDynamic(obj)) return;
    if (Array.isArray(obj.material)) return;
    if (!obj.material || obj.material.isShaderMaterial) return;
    const g = obj.geometry;
    if (!g || !g.attributes.position || !g.attributes.normal || !g.attributes.uv) return;
    if (g.attributes.color) return;
    candidates.push(obj);
  });

  let skipped = 0;
  for (const mesh of candidates) {
    const key = mesh.material.uuid;
    if (!buckets.has(key)) buckets.set(key, { material: mesh.material, geos: [] });
    const geo = mesh.geometry.clone();
    geo.applyMatrix4(mesh.matrixWorld);
    const pos = geo.attributes.position.array;
    let bad = false;
    for (let i = 0; i < pos.length; i++) if (!Number.isFinite(pos[i])) { bad = true; break; }
    if (bad) {
      skipped++;
      console.warn('[optimize] bad geometry', mesh.geometry.type, mesh.material.color?.getHexString?.(), mesh.position.toArray());
      geo.dispose();
      continue;
    }
    // Normalize index state: mergeGeometries requires all indexed or all non-indexed
    const g = geo.index ? geo.toNonIndexed() : geo;
    buckets.get(key).geos.push(g);
    removable.push(mesh);
  }
  if (skipped) console.warn(`[optimize] skipped ${skipped} invalid geometries`);

  for (const { material, geos } of buckets.values()) {
    if (geos.length < 2) {
      for (const g of geos) g.dispose();
      continue;
    }
    const merged = mergeGeometries(geos, false);
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    for (const g of geos) g.dispose();
  }

  for (const mesh of removable) {
    mesh.parent?.remove(mesh);
    mesh.geometry.dispose();
  }
  return { merged: buckets.size, removed: removable.length };
}
