import * as THREE from "three";

const WOOD = 0x5c2e1a;
const LACQUER = 0x8b1e1e;
const TILE = 0x2a3a4a;
const TILE_EDGE = 0xc9a227;
const STONE = 0x9a9088;

function createRoofTier(width, depth, rise, color = TILE) {
  const group = new THREE.Group();
  const slope = 0.55;
  const overhang = 0.35;

  const shape = new THREE.Shape();
  const hw = width / 2 + overhang;
  const hd = depth / 2 + overhang;
  shape.moveTo(-hw, 0);
  shape.lineTo(0, rise);
  shape.lineTo(hw, 0);
  shape.lineTo(hw, -0.08);
  shape.lineTo(-hw, -0.08);
  shape.closePath();

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth: hd * 2,
    bevelEnabled: false,
    curveSegments: 1,
  });
  extrude.translate(0, 0, -hd);

  const roof = new THREE.Mesh(
    extrude,
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.65,
      metalness: 0.1,
      side: THREE.DoubleSide,
    })
  );
  roof.rotation.x = Math.PI / 2;
  roof.castShadow = true;
  group.add(roof);

  const edgeMat = new THREE.MeshStandardMaterial({
    color: TILE_EDGE,
    roughness: 0.4,
    metalness: 0.35,
  });
  const edgeGeo = new THREE.BoxGeometry(width + overhang * 2 + 0.1, 0.06, 0.08);
  [-hd - 0.04, hd + 0.04].forEach((z) => {
    const e = new THREE.Mesh(edgeGeo, edgeMat);
    e.position.set(0, rise * 0.95, z);
    group.add(e);
  });

  return group;
}

export function createPavilion(scale = 1, opts = {}) {
  const { tiers = 2, withBalcony = true } = opts;
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.4, 0.35, 8),
    new THREE.MeshStandardMaterial({ color: STONE, roughness: 0.85 })
  );
  platform.position.y = 0.15;
  platform.receiveShadow = true;
  root.add(platform);

  const pillarGeo = new THREE.CylinderGeometry(0.12, 0.14, 2.4, 8);
  const pillarMat = new THREE.MeshStandardMaterial({ color: LACQUER, roughness: 0.5 });
  const positions = [
    [-1.4, 1.35, -1.1],
    [1.4, 1.35, -1.1],
    [-1.4, 1.35, 1.1],
    [1.4, 1.35, 1.1],
    [0, 1.35, -1.5],
    [0, 1.35, 1.5],
  ];
  positions.forEach(([x, y, z]) => {
    const p = new THREE.Mesh(pillarGeo, pillarMat);
    p.position.set(x, y, z);
    p.castShadow = true;
    root.add(p);
  });

  const railMat = new THREE.MeshStandardMaterial({ color: WOOD, roughness: 0.7 });
  if (withBalcony) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 0.08), railMat);
    rail.position.set(0, 2.55, -1.5);
    root.add(rail);
    const rail2 = rail.clone();
    rail2.position.z = 1.5;
    root.add(rail2);
  }

  let y = 2.5;
  const tierWidths = [3.4, 2.6];
  const tierDepths = [2.8, 2.1];
  for (let i = 0; i < tiers; i++) {
    const tier = createRoofTier(tierWidths[i], tierDepths[i], 0.85 - i * 0.1);
    tier.position.y = y;
    tier.rotation.y = i % 2 === 1 ? Math.PI / 4 : 0;
    root.add(tier);
    y += 0.75 + i * 0.15;
  }

  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 8, 8),
    new THREE.MeshStandardMaterial({ color: TILE_EDGE, metalness: 0.6, roughness: 0.3 })
  );
  finial.position.y = y + 0.2;
  root.add(finial);

  const banner = new THREE.Mesh(
    new THREE.PlaneGeometry(0.35, 1.2),
    new THREE.MeshStandardMaterial({
      color: 0xc41e3a,
      side: THREE.DoubleSide,
      roughness: 0.6,
    })
  );
  banner.position.set(0, 2.8, 1.52);
  root.add(banner);

  return root;
}

export function createMoonBridge(length = 6, archHeight = 1.2) {
  const group = new THREE.Group();
  const steps = 32;
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = (t - 0.5) * length;
    const y = Math.sin(t * Math.PI) * archHeight;
    points.push(new THREE.Vector3(x, y, 0));
  }
  const curve = new THREE.CatmullRomCurve3(points);
  const geo = new THREE.TubeGeometry(curve, 64, 0.35, 8, false);
  const bridge = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ color: STONE, roughness: 0.9 })
  );
  bridge.castShadow = true;
  bridge.receiveShadow = true;
  group.add(bridge);

  const railGeo = new THREE.BoxGeometry(0.08, 0.45, length + 0.4);
  [-0.42, 0.42].forEach((z) => {
    const rail = new THREE.Mesh(railGeo, new THREE.MeshStandardMaterial({ color: WOOD }));
    rail.position.set(0, archHeight + 0.35, z);
    rail.rotation.x = -0.08;
    group.add(rail);
  });

  return group;
}