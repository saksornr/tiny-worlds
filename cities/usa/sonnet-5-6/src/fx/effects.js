import * as THREE from 'three';
import { Particles, Wakes } from './particles.js';
import { softDot, puffTexture } from '../core/textures.js';
import { shared } from '../core/materials.js';
import { heightAt } from '../world/layout.js';
import { makeRand, damp } from '../core/util.js';

const rand = makeRand(5150);

/**
 * Everything ephemeral: splashes, wakes, chimney smoke, coffee steam,
 * rain, puddles, clouds, mist, lamp light on the pavement and fireworks.
 */
export class Effects {
  constructor(ctx, mug) {
    this.group = new THREE.Group();
    this.spray = new Particles(1400);
    this.smoke = new Particles(700, { soft: -0.4 });
    this.sparks = new Particles(2400, { additive: true });
    this.wakes = new Wakes();
    this.group.add(this.spray.points, this.smoke.points, this.sparks.points, this.wakes.mesh);
    this.chimneys = ctx.chimneys;
    this.mug = mug;
    this.smokeT = 0;
    this.steamT = 0;
    this.fireworksLeft = 0;
    this.fireworkT = 0;

    this.buildRain();
    this.buildPuddles();
    this.buildSky();
    this.buildPools(ctx.pools);
  }

  /* --- emitters used by everything else --- */
  splash(x, y, z, power = 1, count = 20) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, r = Math.random() * power;
      this.spray.emit(x + Math.cos(a) * r * 0.5, y, z + Math.sin(a) * r * 0.5,
        Math.cos(a) * r * 1.7, (1.5 + Math.random() * 3.4) * Math.sqrt(power), Math.sin(a) * r * 1.7,
        { life: 0.5 + Math.random() * 0.45 * power, size: 0.18 + Math.random() * 0.22 * power, color: '#e8f4f6', gravity: 10 });
    }
  }
  spout(x, y, z) {
    for (let i = 0; i < 60; i++) {
      this.spray.emit(x + (Math.random() - 0.5) * 0.4, y + 0.3, z + (Math.random() - 0.5) * 0.4,
        (Math.random() - 0.5) * 1.6, 5 + Math.random() * 4.5, (Math.random() - 0.5) * 1.6,
        { life: 1.1 + Math.random() * 0.7, size: 0.45 + Math.random() * 0.6, color: '#eef7f8', gravity: 5.5, drag: 0.7, alpha: 0.75 });
    }
    for (let i = 0; i < 6; i++) this.wakes.add(x, z, 2.4);
  }
  wake(x, z, size, amount) {
    let n = Math.floor(amount);
    if (Math.random() < amount - n) n++;
    for (let i = 0; i < n; i++) this.wakes.add(x, z, size);
  }
  flash(x, y, z) {
    this.sparks.emit(x, y, z, 0, 0, 0, { life: 0.16, size: 2.4, color: '#ffffff', gravity: 0 });
  }
  celebrate(seconds = 14) {
    this.fireworksLeft = seconds;
  }
  firework() {
    const x = rand.range(-50, 60), y = rand.range(28, 52), z = rand.range(28, 68);
    const hue = rand();
    const color = new THREE.Color().setHSL(hue, 0.9, 0.62);
    const second = new THREE.Color().setHSL((hue + 0.3) % 1, 0.9, 0.7);
    for (let i = 0; i < 150; i++) {
      const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      const v = 12 + Math.random() * 4 - (i % 3 === 0 ? 6 : 0);
      this.sparks.emit(x, y, z, Math.cos(a) * s * v, u * v, Math.sin(a) * s * v,
        { life: 1.6 + Math.random() * 0.9, size: 1.5, color: i % 3 === 0 ? second : color, gravity: 4, drag: 1.3 });
    }
  }

  /* --- rain --- */
  buildRain() {
    const N = 11000;
    const pos = new Float32Array(N * 6), end = new Float32Array(N * 2);
    for (let i = 0; i < N; i++) {
      const x = rand.range(-112, 112), y = rand.range(0, 70), z = rand.range(-92, 96);
      pos.set([x, y, z, x, y, z], i * 6);
      end.set([0, 1], i * 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    this.rainUniforms = { uTime: shared.uTime, uColor: { value: new THREE.Color('#cfe0ea') }, uOpacity: { value: 0 } };
    this.rain = new THREE.LineSegments(geo, new THREE.ShaderMaterial({
      uniforms: this.rainUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        attribute float aEnd; uniform float uTime; varying float vA;
        void main(){
          vec3 p = position;
          float speed = 34.0 + fract(position.x * 7.13) * 12.0;
          p.y = mod(position.y - uTime * speed, 70.0);
          p.x += p.y * 0.12;
          p += aEnd * vec3(0.17, 1.4, 0.0);
          vA = 1.0 - aEnd * 0.7;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; uniform float uOpacity; varying float vA;
        void main(){ gl_FragColor = vec4(uColor, uOpacity * vA);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    this.rain.frustumCulled = false;
    this.rain.renderOrder = 7;
    this.group.add(this.rain);
  }

  buildPuddles() {
    const geo = new THREE.CircleGeometry(1, 24);
    geo.rotateX(-Math.PI / 2);
    this.puddleUniforms = { uTime: shared.uTime, uRain: shared.uRain, uWet: { value: 0 }, uSky: { value: new THREE.Color('#aabbc8') } };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.puddleUniforms,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      vertexShader: /* glsl */ `
        varying vec2 vL; varying vec2 vW;
        void main(){
          vL = position.xz;
          vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vW = wp.xz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime, uRain, uWet; uniform vec3 uSky;
        varying vec2 vL; varying vec2 vW;
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        void main(){
          float ang = atan(vL.y, vL.x);
          float edge = 0.78 + 0.13*sin(ang*3.0 + vW.x*0.02) + 0.08*sin(ang*5.0);
          float a = smoothstep(edge, edge - 0.14, length(vL)) * uWet;
          if (a < 0.01) discard;
          vec2 q = vW * 1.9;
          vec2 id = floor(q), f = fract(q) - 0.5;
          float age = fract(uTime*1.4 + hash(id));
          float ring = smoothstep(0.06, 0.0, abs(length(f) - age*0.45)) * (1.0-age) * step(0.02, uRain);
          vec3 col = uSky * 0.72 + ring * 0.35;
          gl_FragColor = vec4(col, a * 0.62 + ring * a * 0.3);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    const spots = [[-38, 14.5, 1.5], [-21, 12.4, 1.1], [-8, 15.2, 1.7], [3, 12.3, 1.2], [11.5, 14.8, 1.4], [-33, -2, 1.3],
      [-14, -4, 1.0], [-6, 5, 1.2], [-49.5, 6, 1.1], [14.5, 3, 1.3], [-27, 18.4, 0.9], [2, 17.7, 1.1], [50, 1.6, 1.4],
      [74, 0.2, 1.2], [93, 1.8, 1.5], [-72, 23, 1.6], [-90, 22, 1.2], [-78, 13, 1.1], [23, -6.5, 0.8], [58, 6, 1.3]];
    const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
    const m = new THREE.Matrix4();
    spots.forEach(([x, z, r], i) => {
      const y = z > 16.2 && x > -54 && x < 18 ? 2.17 : 2.135;
      m.makeScale(r * 1.3, 1, r * 0.75).setPosition(x, z < 10.5 && z > 8 ? 2.14 : y - (Math.abs(x + 72) < 30 && z > 10 ? 0.06 : 0), z);
      mesh.setMatrixAt(i, m);
    });
    mesh.renderOrder = 1;
    this.puddles = mesh;
    this.group.add(mesh);
  }

  /* --- clouds and the low mist that hangs on the mountains --- */
  buildSky() {
    const tex = [puffTexture(makeRand(1)), puffTexture(makeRand(2)), puffTexture(makeRand(3))];
    const sprite = (opacity, fog = true) => new THREE.Sprite(new THREE.SpriteMaterial({
      map: rand.pick(tex), transparent: true, depthWrite: false, opacity, fog,
    }));
    this.clouds = Array.from({ length: 22 }, (_, i) => {
      const s = sprite(0.8);
      const w = rand.range(30, 62);
      s.scale.set(w, w * 0.42, 1);
      s.position.set(rand.range(-130, 130), rand.range(50, 66), rand.range(-96, -52));
      s.renderOrder = 8;
      this.group.add(s);
      return { s, v: rand.range(0.5, 1.3), base: rand.range(0.55, 0.95), i };
    });
    const bands = [[-70, 17, -64], [-42, 13, -56], [-8, 19, -66], [24, 16, -68], [58, 14, -62], [88, 17, -66],
      [2, 27, -78], [-56, 24, -76], [42, 30, -82], [96, 9, -40], [-100, 9, -36], [66, 9, -48], [-22, 9, -50], [74, 23, -78]];
    this.mist = bands.map(([x, y, z], i) => {
      const s = sprite(0.5);
      const w = rand.range(30, 46);
      s.scale.set(w, w * 0.3, 1);
      s.position.set(x, y, z);
      s.renderOrder = 7;
      this.group.add(s);
      return { s, x, y, ph: i * 2.1 };
    });
  }

  buildPools(pools) {
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      map: softDot('rgba(255,196,110,0.85)', 'rgba(255,170,80,0)', 128),
      transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending,
      polygonOffset: true, polygonOffsetFactor: -3,
    });
    const mesh = new THREE.InstancedMesh(geo, mat, pools.length);
    const m = new THREE.Matrix4();
    pools.forEach(([x, y, z, r], i) => {
      m.makeScale(r * 2.4, 1, r * 2.4).setPosition(x, Math.max(y, heightAt(x, z) + 0.1), z);
      mesh.setMatrixAt(i, m);
    });
    mesh.renderOrder = 1;
    this.pools = mesh;
    this.group.add(mesh);
  }

  setViewport(h, fov) {
    const scale = h / (2 * Math.tan((fov * Math.PI) / 360));
    for (const p of [this.spray, this.smoke, this.sparks]) p.uniforms.uScale.value = scale;
  }

  /** Items that should not show up in the water's mirror. */
  get notReflected() {
    return [this.rain, this.wakes.mesh, this.puddles, this.pools];
  }

  update(t, dt, env) {
    const wind = 0.4 + env.wind;
    // chimneys
    this.smokeT -= dt;
    if (this.smokeT <= 0 && this.chimneys.length) {
      this.smokeT = 0.035;
      const c = this.chimneys[Math.floor(Math.random() * this.chimneys.length)];
      this.smoke.emit(c.x, c.y, c.z, (Math.random() - 0.5) * 0.3, 0.9 + Math.random() * 0.5, (Math.random() - 0.5) * 0.3,
        { life: 3.2, size: 0.55, color: '#c9cdd2', gravity: 0, grow: 0.75, alpha: 0.26 });
    }
    this.steamT -= dt;
    if (this.steamT <= 0 && this.mug) {
      this.steamT = 0.11;
      this.smoke.emit(this.mug.x + (Math.random() - 0.5) * 9, this.mug.y, this.mug.z + (Math.random() - 0.5) * 9,
        0, 4 + Math.random() * 2, 0, { life: 4, size: 5, color: '#f4efe8', gravity: 0, grow: 2.4, alpha: 0.13 });
    }
    if (this.fireworksLeft > 0) {
      this.fireworksLeft -= dt;
      this.fireworkT -= dt;
      if (this.fireworkT <= 0) {
        this.fireworkT = 0.35 + Math.random() * 0.55;
        this.firework();
      }
    }
    this.spray.update(dt);
    this.smoke.update(dt, wind);
    this.sparks.update(dt);
    this.wakes.update(dt);
    this.spray.uniforms.uLight.value = env.light;
    this.smoke.uniforms.uLight.value = env.light;
    this.wakes.uniforms.uLight.value = env.light;

    const rain = env.rain;
    this.rain.visible = rain > 0.01;
    this.rain.geometry.setDrawRange(0, Math.floor(11000 * Math.min(1, rain * rain * 0.7 + rain * 0.3)) * 2);
    this.rainUniforms.uOpacity.value = 0.18 + rain * 0.3;
    this.rainUniforms.uColor.value.set('#d6e6f0').multiplyScalar(0.35 + env.light * 0.65);
    this.puddleUniforms.uWet.value = damp(this.puddleUniforms.uWet.value, Math.min(1, rain * 2.2), rain > 0.05 ? 0.5 : 0.08, dt);
    this.puddleUniforms.uSky.value.copy(env.horizon);
    this.puddles.visible = this.puddleUniforms.uWet.value > 0.02;

    for (const c of this.clouds) {
      c.s.position.x += dt * c.v * wind;
      if (c.s.position.x > 140) c.s.position.x = -140;
      const edge = 1 - Math.max(0, Math.abs(c.s.position.x) - 110) / 30;
      c.s.material.color.copy(env.cloud);
      c.s.material.opacity = c.base * edge * (c.i < 9 ? 0.75 + env.overcast * 0.25 : env.overcast);
    }
    for (const m of this.mist) {
      m.s.position.x = m.x + Math.sin(t * 0.05 + m.ph) * 9;
      m.s.position.y = m.y + Math.sin(t * 0.11 + m.ph) * 1.2;
      m.s.material.color.copy(env.cloud);
      m.s.material.opacity = env.mist * (0.55 + 0.2 * Math.sin(t * 0.07 + m.ph * 2));
    }
    this.pools.material.opacity = env.glow * (0.6 + env.rain * 0.25);
    this.pools.visible = env.glow > 0.03;
  }
}
