import * as THREE from 'three';
import {
  makeFacadeTextures, makeStoneTexture, makeRoofTileTexture, makeWoodTexture,
  makeAwningTexture, makeSoftDiscTexture, makePlaqueTexture, makeClockTexture,
} from './utils.js';

export function createMaterials(ctx) {
  const glowMats = [];
  const registerGlow = (mat, day = 0, night = 1) => {
    if (mat.emissive === undefined) return mat;
    mat.userData.glowDay = day;
    mat.userData.glowNight = night;
    glowMats.push(mat);
    return mat;
  };
  ctx.glowMats = glowMats;
  ctx.registerGlow = registerGlow;

  const std = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.04, ...opts });
  const basic = (color, opts = {}) => new THREE.MeshBasicMaterial({ color, ...opts });
  const emissive = (color, eColor, intensity = 1, opts = {}) => {
    const m = new THREE.MeshStandardMaterial({
      color, emissive: eColor, emissiveIntensity: intensity, roughness: 0.6, ...opts,
    });
    return m;
  };

  const stoneCliff = makeStoneTexture('cliff');
  const stoneWall = makeStoneTexture('wall');
  const roofTile = makeRoofTileTexture();
  const woodTex = makeWoodTexture();

  const M = {
    plinth: std('#26232a', { roughness: 0.55, metalness: 0.18 }),
    plinthEdge: std('#3a3336', { roughness: 0.6 }),
    brass: std('#c8a05c', { roughness: 0.32, metalness: 0.78 }),
    plaque: new THREE.MeshStandardMaterial({ map: makePlaqueTexture(), roughness: 0.35, metalness: 0.65 }),

    cliff: std('#bfae98', { map: stoneCliff, roughness: 0.96 }),
    cliffDark: std('#978877', { map: stoneCliff, roughness: 0.98 }),
    retaining: std('#d4c5ae', { map: stoneWall, roughness: 0.94 }),
    terrace: std('#b7aea0', { roughness: 0.95 }),
    terraceWarm: std('#c8baa4', { roughness: 0.93 }),
    steps: std('#c9beab', { roughness: 0.9 }),
    pavement: std('#9c9992', { roughness: 0.9 }),
    asphalt: std('#3b3f47', { roughness: 0.88 }),
    asphaltDark: std('#2f333b', { roughness: 0.9 }),
    roadLine: std('#e6d3a5', { roughness: 0.8 }),
    riverBed: std('#26323b', { roughness: 1 }),

    concrete: std('#c4c2ba', { roughness: 0.86 }),
    concreteDark: std('#8f918d', { roughness: 0.88 }),
    concreteLight: std('#d8d5cb', { roughness: 0.84 }),
    steel: std('#6c747c', { roughness: 0.42, metalness: 0.62 }),
    steelLight: std('#a6adb2', { roughness: 0.38, metalness: 0.55 }),
    iron: std('#3c4148', { roughness: 0.5, metalness: 0.65 }),
    darkMetal: std('#24282e', { roughness: 0.45, metalness: 0.55 }),
    glass: std('#25394b', { roughness: 0.18, metalness: 0.45 }),
    glassLight: std('#5e7c93', { roughness: 0.15, metalness: 0.35 }),

    timber: std('#b2825c', { map: woodTex, roughness: 0.85 }),
    timberDark: std('#5c3b2a', { map: woodTex, roughness: 0.88 }),
    timberRed: std('#9d3b2e', { roughness: 0.78 }),
    plaster: std('#efe2cb', { roughness: 0.92 }),
    plasterWarm: std('#e7caa0', { roughness: 0.9 }),
    chineseRed: std('#c4332b', { roughness: 0.7 }),
    roof: std('#485563', { map: roofTile, roughness: 0.68, metalness: 0.1 }),
    roofGold: std('#c99a4b', { roughness: 0.38, metalness: 0.55 }),
    roofDark: std('#2e3742', { map: roofTile, roughness: 0.7 }),

    awningRed: new THREE.MeshStandardMaterial({ map: makeAwningTexture('#c8382c', '#f7ead4'), roughness: 0.9, side: THREE.DoubleSide }),
    awningBlue: new THREE.MeshStandardMaterial({ map: makeAwningTexture('#315c82', '#eef1ea'), roughness: 0.9, side: THREE.DoubleSide }),
    awningGreen: new THREE.MeshStandardMaterial({ map: makeAwningTexture('#3d6e52', '#f3ead4'), roughness: 0.9, side: THREE.DoubleSide }),

    // Glowing elements (emissiveIntensity animated with time-of-day)
    lantern: registerGlow(emissive('#d83b2c', '#ff6a33', 1.2, { roughness: 0.55 }), 0.06, 2.15),
    lanternGold: registerGlow(emissive('#e59a3c', '#ffb347', 1.2, { roughness: 0.5 }), 0.06, 2.25),
    windowWarm: registerGlow(emissive('#ffd69b', '#ffbe6b', 1.4), 0.02, 2.45),
    windowCool: registerGlow(emissive('#a9cff0', '#8fc5ff', 1.2), 0.02, 2.1),
    windowAmber: registerGlow(emissive('#ffb866', '#ff9c42', 1.5), 0.03, 2.6),
    neonOrange: registerGlow(emissive('#ff8c3a', '#ff7a22', 2.0, { roughness: 0.3 }), 0.15, 2.9),
    neonRed: registerGlow(emissive('#ff3d3d', '#ff2a2a', 2.0, { roughness: 0.3 }), 0.15, 2.8),
    neonCyan: registerGlow(emissive('#48d8ff', '#2ecbff', 2.0, { roughness: 0.3 }), 0.15, 2.9),
    neonMagenta: registerGlow(emissive('#ff52b8', '#ff3ba8', 2.0, { roughness: 0.3 }), 0.15, 2.8),
    neonGold: registerGlow(emissive('#ffd479', '#ffc35c', 2.0, { roughness: 0.3 }), 0.12, 2.8),
    neonGreen: registerGlow(emissive('#7ce87a', '#5ce05a', 1.8, { roughness: 0.3 }), 0.12, 2.6),
    lampGlow: registerGlow(emissive('#fff0c4', '#ffd28a', 2.0), 0.02, 2.75),
    headlight: registerGlow(emissive('#fff8e0', '#fff0c0', 2.2), 0.5, 4.0),
    taillight: registerGlow(emissive('#ff3030', '#ff1e1e', 2.0), 0.4, 3.5),
    taxiSign: registerGlow(emissive('#ffe070', '#ffcf40', 2.0), 0.3, 3.2),

    // Foliage
    bark: std('#5b4a3c', { roughness: 0.95 }),
    leaf1: std('#3f6a3e', { roughness: 0.9 }),
    leaf2: std('#5b8446', { roughness: 0.9 }),
    leaf3: std('#2f583b', { roughness: 0.9 }),
    leaf4: std('#7b9a4e', { roughness: 0.9 }),
    bamboo: std('#7c9b51', { roughness: 0.8 }),
    flower: std('#e88fa2', { roughness: 0.85 }),

    // Vehicles
    taxiYellow: std('#f2b42b', { roughness: 0.38, metalness: 0.2 }),
    busOrange: std('#e76d36', { roughness: 0.42, metalness: 0.15 }),
    busGreen: std('#3c8e63', { roughness: 0.45, metalness: 0.15 }),
    carWhite: std('#e8e9e6', { roughness: 0.35, metalness: 0.25 }),
    carSilver: std('#b5bcc4', { roughness: 0.3, metalness: 0.5 }),
    carBlue: std('#3e6a9c', { roughness: 0.38, metalness: 0.3 }),
    carRed: std('#c33f3a', { roughness: 0.35, metalness: 0.3 }),
    carBlack: std('#2b3038', { roughness: 0.3, metalness: 0.4 }),
    monorailBody: std('#dfe3e6', { roughness: 0.32, metalness: 0.42 }),
    monorailStripe: std('#e85b2c', { roughness: 0.4, metalness: 0.2 }),
    boatHull: std('#7a3028', { roughness: 0.6 }),
    boatGold: registerGlow(emissive('#e7b55e', '#ffb040', 1.5), 0.05, 2.8),

    softDisc: new THREE.SpriteMaterial({
      map: makeSoftDiscTexture(), transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, opacity: 0.5,
    }),
    mist: new THREE.SpriteMaterial({
      map: makeSoftDiscTexture('rgba(200,220,245,0.5)', 'rgba(200,220,245,0)'),
      transparent: true, depthWrite: false, opacity: 0.18,
    }),
    steam: new THREE.SpriteMaterial({
      map: makeSoftDiscTexture('rgba(255,246,232,0.8)', 'rgba(255,246,232,0)'),
      transparent: true, depthWrite: false, opacity: 0.32,
    }),
    clock: new THREE.MeshStandardMaterial({ map: makeClockTexture(), emissive: '#ffdda0', emissiveIntensity: 0.25, roughness: 0.5 }),
  };

  M.facade = (variant = 0, repeatX = 1, repeatY = 1) => {
    const base = makeFacadeTextures(variant);
    const map = base.map.clone(); map.needsUpdate = true; map.repeat.set(repeatX, repeatY);
    const emap = base.emissiveMap.clone(); emap.needsUpdate = true; emap.repeat.set(repeatX, repeatY);
    return registerGlow(new THREE.MeshStandardMaterial({
      map, emissiveMap: emap, emissive: new THREE.Color('#ffffff'),
      emissiveIntensity: 1.0, roughness: 0.78, metalness: 0.08,
    }), 0.02, 1.38);
  };

  M.sign = (text, opts = {}) => {
    const tex = opts.texture || null;
    const mat = new THREE.MeshBasicMaterial({
      map: tex, transparent: !!opts.transparent, side: opts.side || THREE.DoubleSide,
      color: opts.tint || 0xffffff,
    });
    return mat;
  };

  return M;
}
