import * as THREE from 'three';
import { Rng, glowTexture, puffTexture, clamp, TAU } from '../core/utils.js';

/**
 * Living air around the diorama: lamp halos, warm point lights, fireflies, river mist and café steam.
 * Returns { update(dt, time, mood), halos, lights, group }.
 */
export function createAtmosphere(world) {
  const scene = world.scene;
  const rng = new Rng(31415);
  const group = new THREE.Group();
  group.name = 'atmosphere';
  scene.add(group);

  // ══════════════════════════ Lamp halos ══════════════════════════
  const glowTex = glowTexture();
  const halos = [];
  const haloGroup = new THREE.Group();
  haloGroup.name = 'lampHalos';
  group.add(haloGroup);
  for (const lamp of world.lamps) {
    const c = new THREE.Color(lamp.color || '#ffd9a0');
    const mat = new THREE.SpriteMaterial({
      map: glowTex, color: c, transparent: true, opacity: 0, depthWrite: false,
      blending: THREE.AdditiveBlending, toneMapped: true, fog: false,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(lamp.x, lamp.y, lamp.z);
    const s = (lamp.size ?? 0.06) * (lamp.halo ?? 1) * 8.6;
    sp.scale.setScalar(s);
    sp.userData.baseScale = s;
    sp.userData.ph = rng.range(0, TAU);
    sp.userData.speed = rng.range(2.2, 4.2);
    haloGroup.add(sp);
    halos.push({ sp, mat, color: c });
  }

  // ══════════════════════════ Point lights ══════════════════════════
  const lights = [];
  const lightGroup = new THREE.Group();
  lightGroup.name = 'cityLights';
  group.add(lightGroup);
  for (const l of world.lightSpots) {
    const light = new THREE.PointLight(new THREE.Color(l.color || '#ffd9a0'), 0, l.distance ?? 4.5, 2);
    light.position.set(l.x, l.y, l.z);
    light.userData.base = l.intensity;
    lightGroup.add(light);
    lights.push(light);
  }

  // ══════════════════════════ Fireflies ══════════════════════════
  const flyDefs = [];
  const addFlies = (x0, x1, z0, z1, n, y0 = 0.3, y1 = 0.95, color = '#e9ff8a') => {
    for (let i = 0; i < n; i++) {
      flyDefs.push({
        x: rng.range(x0, x1), y: rng.range(y0, y1), z: rng.range(z0, z1),
        ax: rng.range(0.12, 0.42), az: rng.range(0.12, 0.42), ay: rng.range(0.05, 0.2),
        sx: rng.range(0.25, 0.7), sz: rng.range(0.25, 0.7), sy: rng.range(0.5, 1.1),
        ph: rng.range(0, 100), color: new THREE.Color(color),
      });
    }
  };
  addFlies(-13.3, -11.0, -5.2, 2.6, 12, 0.25, 0.9, '#e9ff8a');           // left garden band
  addFlies(11.0, 13.4, -5.2, 2.6, 10, 0.25, 0.9, '#ecff96');            // right garden band
  addFlies(10.8, 13.5, -9.1, -6.0, 14, 0.2, 0.95, '#e4ff9a');           // chapel garden
  addFlies(-9.5, -6.6, -0.5, 2.1, 8, 0.28, 0.85, '#f2ff9c');            // courtyard L
  addFlies(6.6, 9.5, -0.5, 2.1, 8, 0.28, 0.85, '#f2ff9c');              // courtyard R
  addFlies(-13.5, -10.8, -9.1, -5.6, 16, 0.12, 0.85, '#d6ffb0');        // bayou
  addFlies(-2.3, -1.1, 0.85, 2.8, 5, 0.25, 0.6, '#f4ffa0');             // square lawn
  addFlies(1.1, 2.3, 0.85, 2.8, 5, 0.25, 0.6, '#f4ffa0');
  addFlies(-11.0, -3.2, 6.2, 8.6, 7, 0.1, 0.55, '#e6ff9a');             // quay edge
  addFlies(3.2, 10.6, 6.2, 8.8, 7, 0.1, 0.55, '#e6ff9a');
  addFlies(-5.0, 5.0, -9.2, -7.6, 8, 0.25, 0.8, '#e9ff8a');             // back gardens
  const FN = flyDefs.length;
  const fPos = new Float32Array(FN * 3), fCol = new Float32Array(FN * 3), fPh = new Float32Array(FN), fSize = new Float32Array(FN);
  flyDefs.forEach((f, i) => {
    fPos[i * 3] = f.x; fPos[i * 3 + 1] = f.y; fPos[i * 3 + 2] = f.z;
    fCol[i * 3] = f.color.r; fCol[i * 3 + 1] = f.color.g; fCol[i * 3 + 2] = f.color.b;
    fPh[i] = rng.f() * 10;
    fSize[i] = rng.range(0.075, 0.13);
  });
  const flyGeo = new THREE.BufferGeometry();
  flyGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3).setUsage(THREE.DynamicDrawUsage));
  flyGeo.setAttribute('aColor', new THREE.BufferAttribute(fCol, 3));
  flyGeo.setAttribute('aPhase', new THREE.BufferAttribute(fPh, 1));
  flyGeo.setAttribute('aSize', new THREE.BufferAttribute(fSize, 1));
  flyGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.5, 0), 30);
  const flyMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 }, uScale: { value: 420 }, uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }, uWarm: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aPhase;
      attribute float aSize;
      uniform float uTime, uOpacity, uScale, uPixelRatio, uWarm;
      varying vec3 vColor;
      varying float vA;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float speed = 1.1 + fract(aPhase * 0.37) * 1.3;
        float blink = pow(0.5 + 0.5 * sin(uTime * speed + aPhase * 3.7), 3.0);
        float vis = 0.18 + 0.82 * blink;
        vA = vis * uOpacity;
        vColor = mix(aColor, vec3(1.0, 0.82, 0.42), uWarm * fract(aPhase * 0.73));
        gl_PointSize = clamp(aSize * uPixelRatio * uScale / max(1.0, -mv.z), 1.0, 22.0 * uPixelRatio);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        float core = smoothstep(0.2, 0.0, d);
        if (vA * a < 0.005) discard;
        gl_FragColor = vec4(vColor * (a * 0.55 + core * 0.9) * vA * 2.1, 1.0);
      }
    `,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const flies = new THREE.Points(flyGeo, flyMat);
  flies.frustumCulled = false;
  flies.renderOrder = 8;
  flies.name = 'fireflies';
  group.add(flies);

  // ══════════════════════════ Drifting mist ══════════════════════════
  const puffTex = puffTexture();
  const mists = [];
  const mistDefs = [
    // x, y, z, scale, opacity, drift speed
    [-6.5, 0.55, 8.0, 5.4, 0.55, 0.12], [3.2, 0.5, 8.4, 6.2, 0.5, -0.1], [9.0, 0.6, 7.6, 4.6, 0.48, 0.09],
    [-1.8, 0.42, 10.6, 6.6, 0.38, 0.14], [-10.4, 0.3, 9.2, 4.2, 0.42, 0.08], [13.0, 0.45, 8.8, 4.4, 0.4, -0.11],
    [-12.22, 0.4, -7.42, 2.9, 0.6, 0.05], [-8.05, 0.5, 0.82, 2.6, 0.42, 0.05], [8.05, 0.5, 0.82, 2.6, 0.42, -0.05],
    [12.2, 0.55, -7.6, 2.7, 0.52, 0.04], [-7.4, 0.5, 5.3, 2.0, 0.3, 0.03], [6.0, 0.45, 5.2, 2.2, 0.3, -0.04],
    [0.0, 0.35, -6.4, 4.6, 0.36, 0.1], [0.0, 0.3, 1.8, 2.6, 0.22, 0.04],
  ];
  for (const [x, y, z, sc, op, sp] of mistDefs) {
    const mat = new THREE.SpriteMaterial({ map: puffTex, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false });
    const s = new THREE.Sprite(mat);
    s.position.set(x, y, z);
    s.scale.set(sc, sc * 0.52, 1);
    s.userData = { x0: x, y0: y, sc, op, sp, ph: rng.range(0, TAU), range: rng.range(1.1, 2.2) };
    s.renderOrder = 6;
    group.add(s);
    mists.push(s);
  }

  // ══════════════════════════ Café steam ══════════════════════════
  const steams = [];
  const steamPoints = world.cafe?.steam || [];
  const steamGroup = new THREE.Group();
  steamGroup.name = 'cafeSteam';
  group.add(steamGroup);
  for (const p of steamPoints) {
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.SpriteMaterial({ map: puffTex, color: 0xfff3df, transparent: true, opacity: 0, depthWrite: false });
      const s = new THREE.Sprite(mat);
      s.position.set(p.x, p.y, p.z);
      s.userData = { x: p.x, y: p.y, z: p.z, ph: i / 6, seed: rng.range(0, 10) };
      steamGroup.add(s);
      steams.push(s);
    }
  }
  // extra kettle puff at the market coffee stall
  if (world.market) {
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.SpriteMaterial({ map: puffTex, color: 0xfff0d6, transparent: true, opacity: 0, depthWrite: false });
      const s = new THREE.Sprite(mat);
      s.userData = { x: -6.9, y: 0.86, z: 5.15, ph: i / 4, seed: rng.range(0, 10) };
      steamGroup.add(s);
      steams.push(s);
    }
  }
  let steamBoost = 0; // extra burst when the café is clicked
  const mistColor = new THREE.Color();

  function update(dt, time, mood) {
    // halos
    const lampK = mood.lamp;
    for (const h of halos) {
      const tw = 0.9 + 0.1 * Math.sin(time * 3.1 + h.sp.userData.ph);
      const target = clamp(0.16 + 0.28 * lampK, 0, 1) * tw;
      h.mat.opacity += (target - h.mat.opacity) * Math.min(1, dt * 6);
      const sc = h.sp.userData.baseScale * (0.9 + 0.1 * lampK);
      h.sp.scale.setScalar(sc);
    }
    // point lights
    for (const l of lights) l.intensity = l.userData.base * mood.pointLights;

    // fireflies
    const fl = clamp(mood.fireflies, 0, 1.3);
    flyMat.uniforms.uTime.value = time;
    flyMat.uniforms.uOpacity.value = fl;
    flyMat.uniforms.uWarm.value = clamp(1 - mood.stars, 0, 1) * 0.75;
    flies.visible = fl > 0.02;
    if (flies.visible) {
      for (let i = 0; i < FN; i++) {
        const f = flyDefs[i];
        const t = time * 1.0 + f.ph;
        fPos[i * 3] = f.x + Math.sin(t * f.sx) * f.ax + Math.sin(t * f.sx * 2.3 + 1.1) * f.ax * 0.35;
        fPos[i * 3 + 1] = f.y + Math.sin(t * f.sy + f.ph) * f.ay;
        fPos[i * 3 + 2] = f.z + Math.cos(t * f.sz + f.ph * 0.7) * f.az;
      }
      flyGeo.attributes.position.needsUpdate = true;
    }

    // mist colour tracks the sky horizon; opacity tracks mood.mist
    mistColor.copy(mood.sky.horizon).lerp(new THREE.Color('#fff4e6'), 0.42);
    const mistBase = clamp(mood.mist, 0, 1.2);
    for (const s of mists) {
      const u = s.userData;
      const drift = Math.sin(time * 0.07 * (u.sp > 0 ? 1 : -1) + u.ph) * u.range;
      s.position.x = u.x0 + Math.sin(time * 0.035 + u.ph) * u.range;
      s.position.y = u.y0 + Math.sin(time * 0.22 + u.ph * 2.0) * 0.08;
      s.material.color.copy(mistColor);
      s.material.opacity = u.op * mistBase * (0.78 + 0.22 * Math.sin(time * 0.21 + u.ph + drift));
    }

    // café steam
    steamBoost = Math.max(0, steamBoost - dt * 0.45);
    const sK = 0.75 + steamBoost;
    for (const s of steams) {
      const u = s.userData;
      const cyc = (time * 0.34 * sK + u.ph) % 1;
      s.position.set(
        u.x + Math.sin(cyc * 5.2 + u.seed) * 0.1 * cyc + Math.sin(time * 1.3 + u.seed) * 0.025,
        u.y + cyc * 0.52,
        u.z + Math.cos(cyc * 4.1 + u.seed * 1.4) * 0.08 * cyc
      );
      const sc = 0.11 + cyc * 0.36;
      s.scale.set(sc, sc, 1);
      s.material.opacity = Math.sin(Math.min(1, cyc * 1.05) * Math.PI) * (0.3 + 0.22 * steamBoost);
    }
  }

  return {
    group, halos, lights, flies, mists,
    update,
    boostSteam() { steamBoost = 1.4; },
    setPixelRatio(pr) { flyMat.uniforms.uPixelRatio.value = pr; },
  };
}
