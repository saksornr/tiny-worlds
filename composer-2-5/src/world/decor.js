import * as THREE from "three";

export function createPaperLantern() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.22, 0.38, 12, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0xff4433,
      emissive: 0xff6622,
      emissiveIntensity: 0.8,
      roughness: 0.6,
      side: THREE.DoubleSide,
    })
  );
  body.castShadow = true;
  g.add(body);
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, 0.06, 8),
    new THREE.MeshStandardMaterial({ color: 0xdaa520, metalness: 0.4 })
  );
  cap.position.y = 0.22;
  g.add(cap);
  const cap2 = cap.clone();
  cap2.position.y = -0.22;
  g.add(cap2);
  g.userData.lantern = true;
  return g;
}

export function createStoneLantern() {
  const g = new THREE.Group();
  const stone = new THREE.MeshStandardMaterial({ color: 0x8a8580, roughness: 0.9 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 0.5), stone);
  base.position.y = 0.125;
  g.add(base);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.6, 0.2), stone);
  post.position.y = 0.5;
  g.add(post);
  const lightBox = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, 0.35), stone);
  lightBox.position.y = 0.95;
  g.add(lightBox);
  const glow = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.22, 0.22),
    new THREE.MeshStandardMaterial({
      color: 0xfff0cc,
      emissive: 0xffaa44,
      emissiveIntensity: 0.5,
    })
  );
  glow.position.y = 0.95;
  g.add(glow);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.25, 4), stone);
  roof.position.y = 1.25;
  roof.rotation.y = Math.PI / 4;
  g.add(roof);
  g.userData.lantern = true;
  return g;
}

export function createStonePath(points, width = 0.5) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: 0xaba49c, roughness: 0.95 });
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    const len = a.distanceTo(b);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(width, 0.06, len + 0.05), mat);
    slab.position.copy(mid);
    slab.position.y = 0.05;
    slab.lookAt(b);
    slab.receiveShadow = true;
    group.add(slab);
  }
  return group;
}

export function createTorii(scale = 1) {
  const g = new THREE.Group();
  g.scale.setScalar(scale);
  const red = new THREE.MeshStandardMaterial({ color: 0xb01818, roughness: 0.55 });
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.8, 0.25), red);
  left.position.set(-1.2, 1.4, 0);
  g.add(left);
  const right = left.clone();
  right.position.x = 1.2;
  g.add(right);
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.28, 0.35), red);
  lintel.position.y = 2.1;
  g.add(lintel);
  const kasagi = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.15, 0.4), red);
  kasagi.position.y = 2.35;
  g.add(kasagi);
  return g;
}

export function animateLanterns(scene, time, nightBlend) {
  scene.traverse((obj) => {
    if (!obj.userData.lantern) return;
    obj.traverse((child) => {
      if (child.material?.emissiveIntensity !== undefined) {
        const flicker =
          0.7 + Math.sin(time * 8 + child.id) * 0.15 + Math.sin(time * 13.7) * 0.1;
        child.material.emissiveIntensity = flicker * (0.35 + nightBlend * 0.9);
      }
    });
  });
}