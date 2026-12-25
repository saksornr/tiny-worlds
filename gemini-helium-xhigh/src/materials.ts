import * as THREE from 'three';
import {
  createBrassNameplateTexture,
  createGoBoardTexture,
  createHuiwenBrassTexture,
  createInkScreenTexture,
  createLanternSilkTexture,
  createLintelPaintTexture,
  createLotusLeafTexture,
  createPetalTexture,
  createPlaqueTexture,
  createPlasterTexture,
  createRoofTileTextures,
  createRosewoodTexture,
  createSoftGlowTexture,
  createStoneBlockTexture,
  createWoodPlankTexture,
} from './textures';

export interface LanternLightHandle {
  light?: THREE.PointLight;
  baseIntensity: number;
  phase: number;
}

export interface WorldMaterials {
  // Roofs
  roofJade: THREE.MeshStandardMaterial;
  roofSlate: THREE.MeshStandardMaterial;
  roofRidgeGold: THREE.MeshStandardMaterial;
  roofRidgeSlate: THREE.MeshStandardMaterial;

  // Architecture
  vermilion: THREE.MeshStandardMaterial;
  darkWood: THREE.MeshStandardMaterial;
  warmWoodDeck: THREE.MeshStandardMaterial;
  plaster: THREE.MeshStandardMaterial;
  marble: THREE.MeshStandardMaterial;
  granite: THREE.MeshStandardMaterial;
  limestone: THREE.MeshStandardMaterial;
  lintelPaint: THREE.MeshStandardMaterial;
  gold: THREE.MeshStandardMaterial;
  bronze: THREE.MeshStandardMaterial;
  inkScreen: THREE.MeshStandardMaterial;
  goBoard: THREE.MeshStandardMaterial;
  plaqueNorth: THREE.MeshStandardMaterial;
  plaqueSouth: THREE.MeshStandardMaterial;
  porcelainCeladon: THREE.MeshStandardMaterial;
  porcelainWhite: THREE.MeshStandardMaterial;

  // Plinth
  rosewood: THREE.MeshStandardMaterial;
  huiwenBrass: THREE.MeshStandardMaterial;
  brassNameplate: THREE.MeshStandardMaterial;

  // Emissive mood-responsive
  lanternSilk: THREE.MeshStandardMaterial;
  lanternWarmPaper: THREE.MeshStandardMaterial;
  windowGlow: THREE.MeshStandardMaterial;
  stoneLanternCore: THREE.MeshStandardMaterial;
  skyLanternPaper: THREE.MeshStandardMaterial;
  lotusLanternCore: THREE.MeshStandardMaterial;

  // Flora & particles
  lotusLeaf: THREE.MeshStandardMaterial;
  bambooCulm: THREE.MeshStandardMaterial;
  barkDark: THREE.MeshStandardMaterial;
  glowSpriteTex: THREE.CanvasTexture;
  mistSpriteTex: THREE.CanvasTexture;
  petalTex: THREE.CanvasTexture;

  // Dynamic registries updated per frame by mood controller
  lanternHandles: LanternLightHandle[];
  flickerMeshes: Array<{ mat: THREE.MeshStandardMaterial; baseEmissive: number; phase: number }>;
  haloSprites: Array<{ sprite: THREE.Sprite; baseOpacity: number; phase: number }>;
  lanternPulseBoost: number;

  updateGlow(moodLanternGlow: number, moodWindowGlow: number, elapsed: number): void;
}

export function createWorldMaterials(): WorldMaterials {
  const jadeRoofMaps = createRoofTileTextures('#215d58', '#337d75', '#103431', 4, 3);
  const slateRoofMaps = createRoofTileTextures('#303d46', '#455561', '#1a2328', 4, 3);
  const rosewoodMaps = createRosewoodTexture();
  const plasterMaps = createPlasterTexture();
  const marbleMaps = createStoneBlockTexture('#d8d2c6', '#9a9386', 3, 2);
  const graniteMaps = createStoneBlockTexture('#9a968b', '#5e5b54', 3, 2);
  const plankTex = createWoodPlankTexture('#6e482e', 2, 2);
  const lanternSilkTex = createLanternSilkTexture();
  const huiwenTex = createHuiwenBrassTexture();
  const glowSpriteTex = createSoftGlowTexture('rgba(255,222,150,1)', 'rgba(255,140,45,0)');
  const mistSpriteTex = createSoftGlowTexture('rgba(244,247,246,0.9)', 'rgba(218,228,226,0)');
  const petalTex = createPetalTexture();

  const lanternSilk = new THREE.MeshStandardMaterial({
    map: lanternSilkTex,
    roughness: 0.55,
    metalness: 0.02,
    emissive: new THREE.Color('#ff6e2a'),
    emissiveMap: lanternSilkTex,
    emissiveIntensity: 1.5,
  });

  const lanternWarmPaper = new THREE.MeshStandardMaterial({
    color: '#ffe3a8',
    roughness: 0.65,
    metalness: 0.0,
    emissive: new THREE.Color('#ffb54a'),
    emissiveIntensity: 1.6,
  });

  const windowGlow = new THREE.MeshStandardMaterial({
    color: '#f7d89c',
    roughness: 0.45,
    metalness: 0.05,
    emissive: new THREE.Color('#ffad52'),
    emissiveIntensity: 1.3,
  });

  const stoneLanternCore = new THREE.MeshStandardMaterial({
    color: '#ffd98e',
    roughness: 0.5,
    metalness: 0.0,
    emissive: new THREE.Color('#ff9d3b'),
    emissiveIntensity: 1.5,
  });

  const skyLanternPaper = new THREE.MeshStandardMaterial({
    color: '#ffe6b3',
    roughness: 0.72,
    metalness: 0.0,
    emissive: new THREE.Color('#ff9e38'),
    emissiveIntensity: 2.0,
    side: THREE.DoubleSide,
  });

  const lotusLanternCore = new THREE.MeshStandardMaterial({
    color: '#fff1cc',
    roughness: 0.4,
    metalness: 0.0,
    emissive: new THREE.Color('#ffad55'),
    emissiveIntensity: 1.8,
  });

  const mats: WorldMaterials = {
    roofJade: new THREE.MeshStandardMaterial({
      map: jadeRoofMaps.map,
      bumpMap: jadeRoofMaps.bumpMap,
      bumpScale: 0.08,
      roughnessMap: jadeRoofMaps.roughnessMap,
      roughness: 0.58,
      metalness: 0.14,
      side: THREE.DoubleSide,
    }),
    roofSlate: new THREE.MeshStandardMaterial({
      map: slateRoofMaps.map,
      bumpMap: slateRoofMaps.bumpMap,
      bumpScale: 0.075,
      roughnessMap: slateRoofMaps.roughnessMap,
      roughness: 0.66,
      metalness: 0.08,
      side: THREE.DoubleSide,
    }),
    roofRidgeGold: new THREE.MeshStandardMaterial({
      color: '#cfa149',
      roughness: 0.34,
      metalness: 0.72,
    }),
    roofRidgeSlate: new THREE.MeshStandardMaterial({
      color: '#253038',
      roughness: 0.62,
      metalness: 0.12,
    }),
    vermilion: new THREE.MeshStandardMaterial({
      color: '#ad2c20',
      roughness: 0.38,
      metalness: 0.06,
    }),
    darkWood: new THREE.MeshStandardMaterial({
      color: '#462b1c',
      roughness: 0.68,
      metalness: 0.04,
    }),
    warmWoodDeck: new THREE.MeshStandardMaterial({
      map: plankTex,
      roughness: 0.74,
      metalness: 0.02,
    }),
    plaster: new THREE.MeshStandardMaterial({
      map: plasterMaps.map,
      bumpMap: plasterMaps.bumpMap,
      bumpScale: 0.035,
      roughness: 0.88,
      metalness: 0.0,
    }),
    marble: new THREE.MeshStandardMaterial({
      map: marbleMaps.map,
      bumpMap: marbleMaps.bumpMap,
      bumpScale: 0.045,
      roughness: 0.52,
      metalness: 0.04,
    }),
    granite: new THREE.MeshStandardMaterial({
      map: graniteMaps.map,
      bumpMap: graniteMaps.bumpMap,
      bumpScale: 0.07,
      roughness: 0.84,
      metalness: 0.02,
    }),
    limestone: new THREE.MeshStandardMaterial({
      color: '#7a8082',
      roughness: 0.88,
      metalness: 0.02,
      flatShading: false,
    }),
    lintelPaint: new THREE.MeshStandardMaterial({
      map: createLintelPaintTexture(),
      roughness: 0.52,
      metalness: 0.12,
    }),
    gold: new THREE.MeshStandardMaterial({
      color: '#deb25a',
      roughness: 0.26,
      metalness: 0.86,
    }),
    bronze: new THREE.MeshStandardMaterial({
      color: '#5a4932',
      roughness: 0.42,
      metalness: 0.74,
    }),
    inkScreen: new THREE.MeshStandardMaterial({
      map: createInkScreenTexture(),
      roughness: 0.78,
      metalness: 0.0,
      side: THREE.DoubleSide,
    }),
    goBoard: new THREE.MeshStandardMaterial({
      map: createGoBoardTexture(),
      roughness: 0.62,
      metalness: 0.02,
    }),
    plaqueNorth: new THREE.MeshStandardMaterial({
      map: createPlaqueTexture('北阁', '#162d2b'),
      roughness: 0.35,
      metalness: 0.2,
    }),
    plaqueSouth: new THREE.MeshStandardMaterial({
      map: createPlaqueTexture('南阁', '#25262f'),
      roughness: 0.35,
      metalness: 0.2,
    }),
    porcelainCeladon: new THREE.MeshStandardMaterial({
      color: '#9dbcae',
      roughness: 0.22,
      metalness: 0.06,
    }),
    porcelainWhite: new THREE.MeshStandardMaterial({
      color: '#ebe7de',
      roughness: 0.24,
      metalness: 0.05,
    }),
    rosewood: new THREE.MeshStandardMaterial({
      map: rosewoodMaps.map,
      bumpMap: rosewoodMaps.bumpMap,
      bumpScale: 0.04,
      roughness: 0.36,
      metalness: 0.08,
    }),
    huiwenBrass: new THREE.MeshStandardMaterial({
      map: huiwenTex,
      roughness: 0.36,
      metalness: 0.58,
    }),
    brassNameplate: new THREE.MeshStandardMaterial({
      map: createBrassNameplateTexture(),
      roughness: 0.3,
      metalness: 0.82,
    }),
    lanternSilk,
    lanternWarmPaper,
    windowGlow,
    stoneLanternCore,
    skyLanternPaper,
    lotusLanternCore,
    lotusLeaf: new THREE.MeshStandardMaterial({
      map: createLotusLeafTexture(),
      alphaTest: 0.35,
      roughness: 0.58,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
    bambooCulm: new THREE.MeshStandardMaterial({
      color: '#5a7f46',
      roughness: 0.42,
      metalness: 0.04,
    }),
    barkDark: new THREE.MeshStandardMaterial({
      color: '#433329',
      roughness: 0.92,
      metalness: 0.0,
    }),
    glowSpriteTex,
    mistSpriteTex,
    petalTex,
    lanternHandles: [],
    flickerMeshes: [],
    haloSprites: [],
    lanternPulseBoost: 0,

    updateGlow(moodLanternGlow: number, moodWindowGlow: number, elapsed: number): void {
      const pulse = 1 + mats.lanternPulseBoost;
      const flicker = 0.94 + Math.sin(elapsed * 4.3) * 0.04 + Math.sin(elapsed * 9.1 + 1.4) * 0.02;

      mats.lanternSilk.emissiveIntensity = moodLanternGlow * 1.15 * flicker * pulse;
      mats.lanternWarmPaper.emissiveIntensity = moodLanternGlow * 1.05 * flicker * pulse;
      mats.stoneLanternCore.emissiveIntensity = moodLanternGlow * 1.1 * flicker * pulse;
      mats.lotusLanternCore.emissiveIntensity = (0.35 + moodLanternGlow * 0.95) * flicker * pulse;
      mats.windowGlow.emissiveIntensity = moodWindowGlow * 1.05 * pulse;
      mats.skyLanternPaper.emissiveIntensity = Math.max(1.25, moodLanternGlow * 1.35) * pulse;

      for (let i = 0; i < mats.lanternHandles.length; i++) {
        const h = mats.lanternHandles[i];
        if (!h.light) continue;
        const f = 0.92 + Math.sin(elapsed * 3.8 + h.phase) * 0.05 + Math.sin(elapsed * 7.7 + h.phase * 1.7) * 0.03;
        h.light.intensity = h.baseIntensity * moodLanternGlow * f * pulse;
      }

      for (let i = 0; i < mats.haloSprites.length; i++) {
        const s = mats.haloSprites[i];
        const f = 0.9 + Math.sin(elapsed * 3.2 + s.phase) * 0.1;
        const op = Math.min(0.88, s.baseOpacity * (0.18 + moodLanternGlow * 0.42) * f * pulse);
        (s.sprite.material as THREE.SpriteMaterial).opacity = op;
        s.sprite.visible = op > 0.03;
      }
    },
  };

  return mats;
}

/** Helper to add a warm glowing halo sprite around any lantern */
export function attachLanternHalo(
  parent: THREE.Object3D,
  mats: WorldMaterials,
  scale = 0.72,
  baseOpacity = 0.55,
  phase = 0,
  colorHex = '#ffbb66'
): THREE.Sprite {
  const mat = new THREE.SpriteMaterial({
    map: mats.glowSpriteTex,
    color: new THREE.Color(colorHex),
    transparent: true,
    opacity: baseOpacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(scale, scale, 1);
  parent.add(sprite);
  mats.haloSprites.push({ sprite, baseOpacity, phase });
  return sprite;
}
