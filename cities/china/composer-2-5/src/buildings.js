import * as THREE from 'three';

const WALL = 0xd4c4a8;
const ROOF_RED = 0x8b3a34;
const ROOF_DARK = 0x3d3028;

export function createPagoda(floors = 7) {
  const g = new THREE.Group();
  const matWall = new THREE.MeshStandardMaterial({ color: 0xc9a86c, roughness: 0.8 });
  const matRoof = new THREE.MeshStandardMaterial({
    color: ROOF_RED,
    roughness: 0.65,
    emissive: new THREE.Color(0x331108),
    emissiveIntensity: 0.15,
  });
  let y = 0;
  let r = 2.4;
  for (let f = 0; f < floors; f++) {
    const h = 1.1 - f * 0.04;
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 0.55, r * 0.6, h, 8),
      matWall
    );
    body.position.y = y + h / 2;
    body.castShadow = true;
    g.add(body);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(r, 0.7, 8),
      matRoof
    );
    roof.position.y = y + h + 0.35;
    roof.castShadow = true;
    g.add(roof);

    const finial = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.6, roughness: 0.3 })
    );
    finial.position.y = y + h + 0.75;
    g.add(finial);

    y += h + 0.55;
    r *= 0.82;
  }
  return g;
}

export function createTownBuilding(w, d, h, style = 'guilin') {
  const g = new THREE.Group();
  const wallColor = style === 'teahouse' ? 0xe8dcc8 : WALL;
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({
      color: wallColor,
      roughness: 0.85,
    })
  );
  wall.position.y = h / 2;
  wall.castShadow = true;
  wall.receiveShadow = true;
  g.add(wall);

  const roofH = 0.55 + w * 0.08;
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(Math.max(w, d) * 0.75, roofH, 4),
    new THREE.MeshStandardMaterial({ color: ROOF_DARK, roughness: 0.9 })
  );
  roof.position.y = h + roofH * 0.35;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  g.add(roof);

  if (style === 'teahouse') {
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.6, 0.25, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0x2a1810,
        emissive: 0xffaa44,
        emissiveIntensity: 0.4,
      })
    );
    sign.position.set(0, h * 0.65, d / 2 + 0.05);
    g.add(sign);
  }

  const winMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a8,
    emissive: 0xff9933,
    emissiveIntensity: 0.35 + Math.random() * 0.4,
  });
  const nWin = Math.floor(w / 1.2);
  for (let i = 0; i < nWin; i++) {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.45), winMat.clone());
    win.position.set(-w / 2 + 0.6 + i * 1.1, h * 0.55, d / 2 + 0.02);
    g.add(win);
  }
  g.userData.windows = g.children.filter((c) => c.material?.emissive);
  return g;
}

export function createStreetLantern() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.08, 2.8, 6),
    new THREE.MeshStandardMaterial({ color: 0x2a2420 })
  );
  pole.position.y = 1.4;
  g.add(pole);
  const lamp = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 0.5, 0.35),
    new THREE.MeshStandardMaterial({
      color: 0xff6644,
      emissive: 0xff4422,
      emissiveIntensity: 1.2,
    })
  );
  lamp.position.y = 2.65;
  g.add(lamp);
  const glow = new THREE.PointLight(0xff8844, 0.8, 6);
  glow.position.y = 2.65;
  g.add(glow);
  return g;
}

export function createBambooGrove(count, spread) {
  const g = new THREE.Group();
  const stalkMat = new THREE.MeshStandardMaterial({ color: 0x3d6b3a, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x4a8f42, roughness: 0.95 });
  for (let i = 0; i < count; i++) {
    const cluster = new THREE.Group();
    const bx = (Math.random() - 0.5) * spread;
    const bz = (Math.random() - 0.5) * spread;
    const stalks = 4 + Math.floor(Math.random() * 5);
    for (let s = 0; s < stalks; s++) {
      const h = 2.5 + Math.random() * 3;
      const stalk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.06, h, 6),
        stalkMat
      );
      stalk.position.set(
        (Math.random() - 0.5) * 0.5,
        h / 2,
        (Math.random() - 0.5) * 0.5
      );
      stalk.userData.swayPhase = Math.random() * Math.PI * 2;
      stalk.userData.swayH = h;
      cluster.add(stalk);

      for (let l = 0; l < 3; l++) {
        const leaf = new THREE.Mesh(
          new THREE.ConeGeometry(0.15, 0.6, 4),
          leafMat
        );
        leaf.position.copy(stalk.position);
        leaf.position.y = h * (0.5 + l * 0.15);
        leaf.rotation.z = (Math.random() - 0.5) * 0.8;
        leaf.rotation.x = Math.random() * 0.5;
        cluster.add(leaf);
      }
    }
    cluster.position.set(bx, 0, bz);
    cluster.userData.swayables = cluster.children.filter((c) => c.userData.swayPhase !== undefined);
    g.add(cluster);
  }
  return g;
}