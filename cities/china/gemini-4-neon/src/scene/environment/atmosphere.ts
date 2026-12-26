import * as THREE from 'three';
import { WeatherId } from '../config';

export interface AtmosphereHandle {
  group: THREE.Group;
  update: (dt: number, time: number, nightFactor: number, weather: WeatherId) => void;
  launchSkyLanterns: (count?: number) => void;
  burstHotpotSteam: () => void;
}

function createSoftCloudTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  g.addColorStop(0, 'rgba(255,255,255,0.68)');
  g.addColorStop(0.45, 'rgba(242,246,252,0.28)');
  g.addColorStop(1, 'rgba(230,238,248,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface MistRibbon {
  sprite: THREE.Sprite;
  baseX: number;
  baseY: number;
  baseZ: number;
  speed: number;
  phase: number;
  baseOpacity: number;
}

interface SteamPuff {
  sprite: THREE.Sprite;
  origin: THREE.Vector3;
  age: number;
  life: number;
  vx: number;
  vy: number;
  vz: number;
}

interface SkyLantern {
  group: THREE.Group;
  velY: number;
  swayPhase: number;
  age: number;
  maxAge: number;
}

/**
 * Builds Chongqing's living atmospheric magic:
 * 1. Signature Chongqing Mountain Mist Wisps (雾都山雾) drifting between cliffs & over the rivers
 * 2. High-altitude drifting diorama clouds
 * 3. Aromatic curling steam rising from the Nine-Grid Hotpot pots & Xiaomian noodle stall!
 * 4. Interactive glowing Kongming Sky Lanterns (孔明灯) floating into the misty night sky!
 * 5. Soft Evening Mountain Rain streaks when Rain mode is active!
 */
export function buildAtmosphere(
  hotpotPositions: THREE.Vector3[],
  noodlePosition: THREE.Vector3
): AtmosphereHandle {
  const group = new THREE.Group();
  group.name = 'ChongqingAtmosphere';

  const softTex = createSoftCloudTexture();

  // --- 1. Drifting Chongqing Mountain Mist Wisps (雾都薄雾) ---
  const mistRibbons: MistRibbon[] = [];
  const mistZones: [number, number, number, number, number][] = [
    [-16, 4.2, -5.5, 11.5, 4.2],
    [-6, 6.4, -3.8, 10.5, 3.8],
    [4, 4.8, -6.8, 12.0, 4.2],
    [16.5, 3.2, -4.5, 13.0, 4.4],
    [19.5, 2.8, 4.8, 13.5, 4.5],
    [12.5, 7.6, 1.5, 11.0, 3.6],
    [-11, 5.2, 8.2, 11.0, 4.0],
    [3.5, 3.4, 12.6, 12.5, 4.2],
    [13.5, 5.4, 14.5, 11.0, 3.8],
    [-18, 8.2, 2.2, 12.0, 4.0],
    [2.0, 11.5, -0.5, 13.0, 4.2],
    [21.0, 5.2, -1.2, 12.5, 4.5],
  ];

  for (let i = 0; i < mistZones.length; i++) {
    const [mx, my, mz, sw, sh] = mistZones[i];
    const mat = new THREE.SpriteMaterial({
      map: softTex,
      color: '#dce6f0',
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(mx, my, mz);
    sp.scale.set(sw, sh, 1);
    group.add(sp);
    mistRibbons.push({
      sprite: sp,
      baseX: mx,
      baseY: my,
      baseZ: mz,
      speed: 0.32 + (i % 4) * 0.12,
      phase: i * 1.15,
      baseOpacity: 0.11 + (i % 3) * 0.04,
    });
  }

  // --- 2. High-Altitude Stylized Miniature Diorama Clouds ---
  const highClouds: { mesh: THREE.Group; speed: number }[] = [];
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#f4f2ee',
    roughness: 0.95,
    transparent: true,
    opacity: 0.72,
  });
  const puffGeo = new THREE.IcosahedronGeometry(1, 1);

  const cloudSeeds: [number, number, number, number][] = [
    [-22, 26.5, -14, 1.35],
    [4, 28.0, -18, 1.5],
    [20, 25.5, 12, 1.2],
    [-14, 27.5, 16, 1.25],
    [12, 29.5, -3, 1.15],
  ];
  for (const [cx, cy, cz, sc] of cloudSeeds) {
    const cGroup = new THREE.Group();
    cGroup.position.set(cx, cy, cz);
    const offsets: [number, number, number, number][] = [
      [0, 0, 0, 1.4],
      [-1.3, -0.15, 0.2, 1.05],
      [1.35, -0.1, -0.15, 1.1],
      [0.4, 0.45, 0.1, 0.95],
    ];
    for (const [ox, oy, oz, r] of offsets) {
      const m = new THREE.Mesh(puffGeo, cloudMat);
      m.position.set(ox * sc, oy * sc, oz * sc);
      m.scale.set(r * sc * 1.25, r * sc * 0.52, r * sc * 0.85);
      cGroup.add(m);
    }
    group.add(cGroup);
    highClouds.push({ mesh: cGroup, speed: 0.45 + Math.random() * 0.35 });
  }

  // --- 3. Aromatic Rising Hotpot & Xiaomian Steam Puffs ---
  const steamEmitters = [...hotpotPositions, noodlePosition];
  const steamPuffs: SteamPuff[] = [];
  const puffsPerEmitter = 5;

  for (const origin of steamEmitters) {
    for (let i = 0; i < puffsPerEmitter; i++) {
      const mat = new THREE.SpriteMaterial({
        map: softTex,
        color: '#fff4e6',
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      group.add(sp);
      steamPuffs.push({
        sprite: sp,
        origin: origin.clone(),
        age: (i / puffsPerEmitter) * 2.2,
        life: 2.0 + Math.random() * 0.8,
        vx: (Math.random() - 0.5) * 0.12,
        vy: 0.48 + Math.random() * 0.18,
        vz: (Math.random() - 0.5) * 0.12,
      });
    }
  }
  let steamBoost = 0;

  // --- 4. Interactive Floating Kongming Sky Lanterns (孔明灯) ---
  const skyLanterns: SkyLantern[] = [];
  const lanternBodyGeo = new THREE.CylinderGeometry(0.18, 0.12, 0.3, 8, 1, true);
  const lanternTopGeo = new THREE.CircleGeometry(0.18, 8);
  lanternTopGeo.rotateX(-Math.PI / 2);
  const lanternPaperMat = new THREE.MeshBasicMaterial({
    color: '#ffba52',
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
  });
  const lanternCoreMat = new THREE.MeshBasicMaterial({
    color: '#fff6d6',
  });

  const launchSkyLanterns = (count = 10) => {
    const launchSpots: [number, number, number][] = [
      [17.2, 2.2, 0.0], // Chaotianmen prow
      [2.5, 9.4, -2.2], // Hongyadong upper deck
      [3.0, 9.6, 1.5], // Jiefangbei plaza
      [0.4, 5.4, 7.2], // Old Alley hotpot terrace
      [-14.0, 1.8, -5.5], // Liziba deck
    ];

    for (let i = 0; i < count; i++) {
      const [sx, sy, sz] = launchSpots[i % launchSpots.length];
      const lg = new THREE.Group();
      lg.position.set(
        sx + (Math.random() - 0.5) * 4.5,
        sy + Math.random() * 1.4,
        sz + (Math.random() - 0.5) * 4.5
      );

      const shell = new THREE.Mesh(lanternBodyGeo, lanternPaperMat);
      lg.add(shell);

      const cap = new THREE.Mesh(lanternTopGeo, lanternPaperMat);
      cap.position.y = 0.15;
      lg.add(cap);

      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), lanternCoreMat);
      flame.position.y = -0.1;
      lg.add(flame);

      group.add(lg);
      skyLanterns.push({
        group: lg,
        velY: 0.85 + Math.random() * 0.55,
        swayPhase: Math.random() * Math.PI * 2,
        age: 0,
        maxAge: 18 + Math.random() * 10,
      });
    }
  };

  // Start with 5 poetic sky lanterns already drifting above dusk Chongqing!
  launchSkyLanterns(5);

  // --- 5. Soft Evening Mountain Rain Streaks (active in 'rain' mode) ---
  const rainCount = 650;
  const rainPositions = new Float32Array(rainCount * 6); // line segments (2 vertices per drop)
  const rainSpeeds = new Float32Array(rainCount);

  for (let i = 0; i < rainCount; i++) {
    const rx = (Math.random() - 0.5) * 56;
    const ry = Math.random() * 28;
    const rz = (Math.random() - 0.5) * 44;
    rainSpeeds[i] = 18 + Math.random() * 9;
    rainPositions[i * 6] = rx;
    rainPositions[i * 6 + 1] = ry;
    rainPositions[i * 6 + 2] = rz;
    rainPositions[i * 6 + 3] = rx + 0.16;
    rainPositions[i * 6 + 4] = ry - 0.95;
    rainPositions[i * 6 + 5] = rz + 0.06;
  }

  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: '#c2dbf2',
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  group.add(rainLines);

  const mistTintDay = new THREE.Color('#e2eaf2');
  const mistTintDusk = new THREE.Color('#e0a882');
  const mistTintNight = new THREE.Color('#4a5b7a');
  const tmpMistColor = new THREE.Color();

  return {
    group,
    launchSkyLanterns,
    burstHotpotSteam() {
      steamBoost = 1.0;
    },
    update(dt, time, nightFactor, weather) {
      // 1. Update drifting Chongqing mountain mist ribbons
      const mistWeatherMult = weather === 'mist' ? 2.15 : weather === 'rain' ? 1.35 : 0.85;
      tmpMistColor
        .copy(mistTintDay)
        .lerp(mistTintDusk, Math.sin(nightFactor * Math.PI) * 0.65)
        .lerp(mistTintNight, nightFactor * 0.72);

      for (const m of mistRibbons) {
        m.sprite.position.x = m.baseX + Math.sin(time * 0.16 * m.speed + m.phase) * 3.8;
        m.sprite.position.y = m.baseY + Math.cos(time * 0.25 + m.phase) * 0.45;
        m.sprite.position.z = m.baseZ + Math.cos(time * 0.14 * m.speed + m.phase) * 1.4;
        const mat = m.sprite.material as THREE.SpriteMaterial;
        mat.color.copy(tmpMistColor);
        mat.opacity = Math.min(0.45, m.baseOpacity * mistWeatherMult);
      }

      // 2. High drifting clouds
      cloudMat.color.copy(tmpMistColor).lerp(new THREE.Color('#ffffff'), 0.4 * (1 - nightFactor));
      cloudMat.opacity = weather === 'clear' ? 0.55 : 0.78;
      for (const c of highClouds) {
        c.mesh.position.x += c.speed * dt;
        if (c.mesh.position.x > 34) c.mesh.position.x = -34;
      }

      // 3. Hotpot & Xiaomian rising steam puffs
      if (steamBoost > 0.001) steamBoost = Math.max(0, steamBoost - dt * 0.6);
      for (const s of steamPuffs) {
        s.age += dt * (1 + steamBoost * 0.9);
        if (s.age > s.life) {
          s.age = 0;
        }
        const t = s.age / s.life;
        s.sprite.position.set(
          s.origin.x + s.vx * s.age + Math.sin(time * 2.5 + s.origin.x) * 0.08 * t,
          s.origin.y + s.vy * s.age * (1 + steamBoost * 0.5),
          s.origin.z + s.vz * s.age
        );
        const sc = 0.24 + t * (0.68 + steamBoost * 0.45);
        s.sprite.scale.set(sc, sc, 1);
        const mat = s.sprite.material as THREE.SpriteMaterial;
        mat.opacity = Math.sin(t * Math.PI) * (0.34 + steamBoost * 0.28);
      }

      // 4. Floating Kongming Sky Lanterns
      for (let i = skyLanterns.length - 1; i >= 0; i--) {
        const l = skyLanterns[i];
        l.age += dt;
        l.group.position.y += l.velY * dt;
        l.group.position.x += Math.sin(time * 0.9 + l.swayPhase) * 0.35 * dt + 0.15 * dt;
        l.group.position.z += Math.cos(time * 0.75 + l.swayPhase) * 0.25 * dt;
        l.group.rotation.z = Math.sin(time * 1.4 + l.swayPhase) * 0.08;

        const fadeOut = l.age > l.maxAge - 3 ? Math.max(0, (l.maxAge - l.age) / 3) : 1;
        l.group.scale.setScalar(0.85 + 0.15 * fadeOut);
        if (l.age >= l.maxAge || l.group.position.y > 32) {
          group.remove(l.group);
          skyLanterns.splice(i, 1);
        }
      }

      // 5. Evening Rain Streaks
      const targetRainOp = weather === 'rain' ? 0.38 : 0.0;
      rainMat.opacity += (targetRainOp - rainMat.opacity) * Math.min(1, dt * 4);
      rainLines.visible = rainMat.opacity > 0.01;
      if (rainLines.visible) {
        const arr = rainGeo.attributes.position.array as Float32Array;
        for (let i = 0; i < rainCount; i++) {
          const drop = rainSpeeds[i] * dt;
          arr[i * 6 + 1] -= drop;
          arr[i * 6 + 4] -= drop;
          if (arr[i * 6 + 1] < 0.0) {
            const rx = (Math.random() - 0.5) * 56;
            const ry = 24 + Math.random() * 6;
            const rz = (Math.random() - 0.5) * 44;
            arr[i * 6] = rx;
            arr[i * 6 + 1] = ry;
            arr[i * 6 + 2] = rz;
            arr[i * 6 + 3] = rx + 0.16;
            arr[i * 6 + 4] = ry - 0.95;
            arr[i * 6 + 5] = rz + 0.06;
          }
        }
        rainGeo.attributes.position.needsUpdate = true;
      }
    },
  };
}
