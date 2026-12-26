import * as THREE from 'three';
import {
  createFacadeTextures,
  createRoofTileTexture,
  createSignTexture,
} from '../proceduralTextures';

export interface HongyadongHandle {
  group: THREE.Group;
  clickableRoots: THREE.Object3D[];
  update: (time: number, nightFactor: number) => void;
  pulseLanterns: () => void;
}

/**
 * Helper to create an authentic Chinese curved-eave tiered roof (飞檐青瓦顶)
 */
function createCurvedChineseRoof(
  width: number,
  depth: number,
  height: number,
  roofMat: THREE.Material,
  eaveGlowMat: THREE.Material
): THREE.Group {
  const roofGroup = new THREE.Group();

  // Main hipped roof body with subtle upward eave flare via vertex displacement
  const segX = 12;
  const segZ = 10;
  const geo = new THREE.BoxGeometry(width, height, depth, segX, 4, segZ);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const ny = (y + height * 0.5) / height; // 0 at eaves, 1 at ridge
    // Taper inward toward the top ridge
    const taperX = 1 - ny * 0.28;
    const taperZ = 1 - ny * 0.72;
    x *= taperX;
    z *= taperZ;

    // Concave sweeping Chinese roof curve + upturned flying corner eaves (飞檐)!
    const edgeX = Math.abs(x) / (width * 0.5);
    const edgeZ = Math.abs(z) / (depth * 0.5);
    const cornerFlare = Math.pow(edgeX, 2.2) * Math.pow(edgeZ, 1.8) * (1 - ny) * height * 0.65;
    const slopeConcave = -Math.sin(ny * Math.PI) * height * 0.14;
    y += cornerFlare + slopeConcave;

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();

  const roofMesh = new THREE.Mesh(geo, roofMat);
  roofMesh.position.y = height * 0.5;
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  roofGroup.add(roofMesh);

  // Crown ridge beam
  const ridge = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.74, 0.06, 0.09),
    eaveGlowMat
  );
  ridge.position.y = height + 0.025;
  roofGroup.add(ridge);

  // Iconic sleek golden LED eave trim strips on front (-Z), left, and right
  const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(width + 0.06, 0.048, 0.048), eaveGlowMat);
  frontTrim.position.set(0, 0.055, -(depth * 0.5 + 0.02));
  roofGroup.add(frontTrim);

  const sideTrimL = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.048, depth + 0.04), eaveGlowMat);
  sideTrimL.position.set(-(width * 0.5 + 0.02), 0.055, 0);
  const sideTrimR = sideTrimL.clone();
  sideTrimR.position.x = width * 0.5 + 0.02;
  roofGroup.add(sideTrimL, sideTrimR);

  return roofGroup;
}

/**
 * Builds Hongyadong (洪崖洞) — the iconic 11-story stilted Bayu Diaojiaolou cliffside complex
 * cascading from Y = 9.0 (Cangbai Road Upper Street) down to Y = 1.05 (Jialing Riverside Road).
 */
export function buildHongyadong(): HongyadongHandle {
  const group = new THREE.Group();
  group.name = 'Hongyadong';
  group.position.set(2.4, 0, -3.2);
  group.userData.landmarkId = 'hongyadong';

  const roofTex = createRoofTileTexture();
  const roofMat = new THREE.MeshStandardMaterial({
    map: roofTex,
    color: '#2d333d',
    roughness: 0.72,
    metalness: 0.12,
  });

  const bayuFacade = createFacadeTextures({
    seed: 8801,
    baseColor: '#4e2f20',
    trimColor: '#2a170e',
    windowBg: '#261710',
    litColors: ['#ffb85c', '#ff9b3d', '#ffd68a', '#ff7d38'],
    cols: 8,
    rows: 4,
    litRatio: 0.78,
    style: 'bayu',
  });

  const bayuMat = new THREE.MeshStandardMaterial({
    map: bayuFacade.map,
    emissiveMap: bayuFacade.emissiveMap,
    emissive: new THREE.Color('#ff9d3b'),
    emissiveIntensity: 0.9,
    roughness: 0.78,
  });

  const timberMat = new THREE.MeshStandardMaterial({
    color: '#341e13',
    roughness: 0.85,
    metalness: 0.04,
  });

  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#4e504c',
    roughness: 0.92,
  });

  const eaveGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffd584',
    emissive: new THREE.Color('#ff9c2a'),
    emissiveIntensity: 1.4,
    roughness: 0.3,
  });

  const lanternMat = new THREE.MeshStandardMaterial({
    color: '#e63322',
    emissive: new THREE.Color('#ff3d1f'),
    emissiveIntensity: 1.7,
    roughness: 0.4,
  });

  const lanternObjects: { mesh: THREE.Object3D; phase: number; baseRotZ: number }[] = [];

  // 1. Massive lower cliff stone arches & riverside commercial plinth (Y = 0.95..2.65)
  const lowerPlinth = new THREE.Mesh(new THREE.BoxGeometry(6.4, 1.85, 2.6), stoneMat);
  lowerPlinth.position.set(0, 1.85, -0.75);
  lowerPlinth.castShadow = true;
  lowerPlinth.receiveShadow = true;
  group.add(lowerPlinth);

  // Recessed glowing stone archway entrance on riverside (-Z)
  const archBackdrop = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.25, 0.3),
    new THREE.MeshStandardMaterial({
      color: '#ff9c38',
      emissive: '#ff8a24',
      emissiveIntensity: 0.9,
    })
  );
  archBackdrop.position.set(-0.3, 1.65, -2.0);
  group.add(archBackdrop);

  // Iconic "洪崖洞" illuminated riverside plaque
  const signTex = createSignTexture({
    text: '洪 崖 洞',
    subtext: 'HONGYADONG · BAYU FOLK',
    bg: '#52110c',
    border: '#f4c566',
    textColor: '#ffe39c',
  });
  const signMat = new THREE.MeshStandardMaterial({
    map: signTex,
    emissiveMap: signTex,
    emissive: new THREE.Color('#ffaa44'),
    emissiveIntensity: 0.95,
    roughness: 0.35,
  });
  const mainSign = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.68, 0.1), signMat);
  mainSign.position.set(-0.3, 2.75, -2.28);
  group.add(mainSign);

  // Vertical glowing side banner
  const vSignTex = createSignTexture({
    text: '巴渝吊脚楼',
    bg: '#4b110d',
    border: '#f4c261',
    textColor: '#ffdf94',
    vertical: true,
  });
  const vSignMat = new THREE.MeshStandardMaterial({
    map: vSignTex,
    emissiveMap: vSignTex,
    emissive: new THREE.Color('#ff9d3b'),
    emissiveIntensity: 0.85,
  });
  const vSign = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.45, 0.08), vSignMat);
  vSign.position.set(-2.9, 4.1, -2.05);
  group.add(vSign);

  // 2. Sculpted Multi-Tiered Stilted Diaojiaolou Wings cascading up the cliff (Y = 2.6 .. 9.0)
  // Designed in staggered architectural clusters so it reads immediately as Hongyadong!
  interface TierSpec {
    x: number;
    y: number;
    z: number;
    w: number;
    h: number;
    d: number;
    roofH: number;
    stilts: boolean;
    lanternCount: number;
  }

  const tiers: TierSpec[] = [
    // Lower cantilevered tiers above riverside road
    { x: -1.8, y: 2.75, z: -1.35, w: 2.5, h: 1.3, d: 1.65, roofH: 0.55, stilts: true, lanternCount: 4 },
    { x: 0.55, y: 2.75, z: -1.5, w: 2.6, h: 1.45, d: 1.75, roofH: 0.6, stilts: true, lanternCount: 4 },
    { x: 2.55, y: 2.95, z: -1.1, w: 1.6, h: 1.25, d: 1.5, roofH: 0.5, stilts: true, lanternCount: 3 },

    // Mid-cliff grand golden balconies
    { x: -1.55, y: 4.15, z: -0.95, w: 2.7, h: 1.35, d: 1.85, roofH: 0.6, stilts: true, lanternCount: 5 },
    { x: 0.75, y: 4.3, z: -1.15, w: 2.85, h: 1.5, d: 1.9, roofH: 0.65, stilts: true, lanternCount: 5 },
    { x: 2.45, y: 4.3, z: -0.65, w: 1.75, h: 1.35, d: 1.65, roofH: 0.55, stilts: false, lanternCount: 3 },

    // Upper-mid grand ceremonial pavilion hall
    { x: -1.2, y: 5.65, z: -0.45, w: 2.8, h: 1.45, d: 1.95, roofH: 0.65, stilts: false, lanternCount: 5 },
    { x: 1.1, y: 5.85, z: -0.65, w: 3.1, h: 1.55, d: 2.05, roofH: 0.72, stilts: true, lanternCount: 6 },

    // Top crown tiers flush with 11F Cangbai Upper Road (Y = 9.0)
    { x: -1.45, y: 7.25, z: 0.15, w: 2.7, h: 1.65, d: 2.1, roofH: 0.72, stilts: false, lanternCount: 5 },
    { x: 0.95, y: 7.35, z: 0.0, w: 3.15, h: 1.65, d: 2.25, roofH: 0.8, stilts: false, lanternCount: 6 },
    // Crown bell-tower accent pavilion rising slightly above upper promenade
    { x: 0.15, y: 9.0, z: 0.45, w: 2.05, h: 1.05, d: 1.6, roofH: 0.75, stilts: false, lanternCount: 4 },
  ];

  const stiltGeo = new THREE.CylinderGeometry(0.045, 0.055, 1, 6);
  const lanternGeo = new THREE.SphereGeometry(0.085, 8, 8);
  lanternGeo.scale(0.9, 1.25, 0.9);

  for (const t of tiers) {
    const tierGroup = new THREE.Group();
    tierGroup.position.set(t.x, t.y, t.z);

    // Main timber-framed Bayu block
    const body = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), bayuMat);
    body.position.y = t.h * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    tierGroup.add(body);

    // Wooden cantilevered balcony deck & railing on north river-facing side (-Z)
    const balcony = new THREE.Mesh(
      new THREE.BoxGeometry(t.w + 0.24, 0.1, 0.34),
      timberMat
    );
    balcony.position.set(0, 0.06, -(t.d * 0.5 + 0.15));
    tierGroup.add(balcony);

    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(t.w + 0.22, 0.22, 0.04),
      timberMat
    );
    rail.position.set(0, 0.22, -(t.d * 0.5 + 0.3));
    tierGroup.add(rail);

    // Diagonal Diaojiaolou wooden stilts (吊脚) bracing the cantilevered balcony down into the cliff
    if (t.stilts) {
      const cols = Math.max(3, Math.round(t.w / 0.75));
      for (let c = 0; c < cols; c++) {
        const sx = -t.w * 0.44 + (c / Math.max(1, cols - 1)) * t.w * 0.88;
        const postH = 1.65;
        const post = new THREE.Mesh(stiltGeo, timberMat);
        post.scale.set(1, postH, 1);
        post.position.set(sx, -postH * 0.5 + 0.05, -(t.d * 0.5 + 0.12));
        tierGroup.add(post);

        // Angled strut back into the cliff
        const brace = new THREE.Mesh(stiltGeo, timberMat);
        brace.scale.set(0.8, 1.3, 0.8);
        brace.position.set(sx, -0.45, -(t.d * 0.5 - 0.18));
        brace.rotation.x = 0.55;
        tierGroup.add(brace);
      }
    }

    // Sweeping upturned Chinese roof with golden LED eave trim
    const roof = createCurvedChineseRoof(
      t.w + 0.56,
      t.d + 0.52,
      t.roofH,
      roofMat,
      eaveGlowMat
    );
    roof.position.y = t.h;
    tierGroup.add(roof);

    // Hanging glowing red lanterns along the front eave
    for (let l = 0; l < t.lanternCount; l++) {
      const lx = -t.w * 0.42 + (l / Math.max(1, t.lanternCount - 1)) * t.w * 0.84;
      const pivot = new THREE.Group();
      pivot.position.set(lx, t.h + 0.02, -(t.d * 0.5 + 0.24));

      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.18, 4), timberMat);
      cord.position.y = -0.09;
      pivot.add(cord);

      const orb = new THREE.Mesh(lanternGeo, lanternMat);
      orb.position.y = -0.24;
      pivot.add(orb);

      tierGroup.add(pivot);
      lanternObjects.push({
        mesh: pivot,
        phase: lx * 1.7 + t.y * 0.9,
        baseRotZ: 0,
      });
    }

    group.add(tierGroup);
  }

  // 3. Upper 11F Cangbai Road Overlook Balcony Deck flush with Y = 9.0
  const upperDeck = new THREE.Mesh(
    new THREE.BoxGeometry(6.6, 0.25, 1.4),
    new THREE.MeshStandardMaterial({ color: '#8e8a81', roughness: 0.84 })
  );
  upperDeck.position.set(0.2, 8.92, 1.25);
  upperDeck.receiveShadow = true;
  group.add(upperDeck);

  // 4. Illuminated Cliffside Waterfall cascading on the east side of Hongyadong (X = +2.85)
  const waterfallUniforms = {
    uTime: { value: 0 },
    uNight: { value: 0.5 },
  };
  const waterfallMat = new THREE.ShaderMaterial({
    uniforms: waterfallUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uNight;
      varying vec2 vUv;
      void main() {
        float streak1 = sin(vUv.x * 26.0 + sin(vUv.y * 10.0 + uTime * 3.8) * 1.5);
        float streak2 = sin(vUv.x * 48.0 - vUv.y * 18.0 - uTime * 7.5);
        float foam = smoothstep(-0.2, 0.85, streak1 * 0.55 + streak2 * 0.45);
        float edgeMask = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);
        float splashBottom = smoothstep(0.22, 0.0, vUv.y);
        vec3 dayCol = vec3(0.75, 0.92, 0.96);
        vec3 nightCol = vec3(1.0, 0.74, 0.42);
        vec3 col = mix(dayCol, nightCol, uNight * 0.72) * (0.75 + 0.35 * foam);
        float alpha = clamp((0.35 + foam * 0.45 + splashBottom * 0.4) * edgeMask, 0.0, 0.85);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
  const waterfall = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 4.6), waterfallMat);
  waterfall.position.set(2.95, 3.4, -1.78);
  waterfall.rotation.x = 0.18;
  group.add(waterfall);

  // 5. Warm local point lights giving Hongyadong its unforgettable amber cliff radiance at dusk/night
  const warmGlowMain = new THREE.PointLight('#ff9430', 0, 18, 1.6);
  warmGlowMain.position.set(0.3, 5.2, -3.4);
  group.add(warmGlowMain);

  const warmGlowLow = new THREE.PointLight('#ff6e26', 0, 12, 1.6);
  warmGlowLow.position.set(-0.3, 2.5, -3.2);
  group.add(warmGlowLow);

  let pulseEnergy = 0;

  return {
    group,
    clickableRoots: [group],
    pulseLanterns() {
      pulseEnergy = 1.0;
    },
    update(time, nightFactor) {
      waterfallUniforms.uTime.value = time;
      waterfallUniforms.uNight.value = nightFactor;

      if (pulseEnergy > 0.001) {
        pulseEnergy = Math.max(0, pulseEnergy - 0.016);
      }

      const glowScale = 0.14 + nightFactor * 0.92 + pulseEnergy * 0.9;
      eaveGlowMat.emissiveIntensity = glowScale * 1.05;
      bayuMat.emissiveIntensity = 0.12 + nightFactor * 0.85 + pulseEnergy * 0.4;
      lanternMat.emissiveIntensity = 0.4 + nightFactor * 1.45 + pulseEnergy * 1.1;
      signMat.emissiveIntensity = 0.25 + nightFactor * 0.95;
      vSignMat.emissiveIntensity = 0.2 + nightFactor * 0.88;

      warmGlowMain.intensity = nightFactor * 7.8 + pulseEnergy * 6.5;
      warmGlowLow.intensity = nightFactor * 4.2 + pulseEnergy * 3.8;

      // Gentle river breeze swaying the hanging red lanterns
      for (const l of lanternObjects) {
        l.mesh.rotation.z = Math.sin(time * 2.1 + l.phase) * 0.09;
        l.mesh.rotation.x = Math.cos(time * 1.6 + l.phase) * 0.05;
      }
    },
  };
}
