import * as THREE from 'three';
import { UpdateContext } from '../types';

interface CloudObj {
  group: THREE.Group;
  baseY: number;
  speed: number;
  baseScale: number;
}

interface BirdObj {
  group: THREE.Group;
  leftWing: THREE.Mesh;
  rightWing: THREE.Mesh;
  centerX: number;
  centerZ: number;
  radiusX: number;
  radiusZ: number;
  baseY: number;
  speed: number;
  phase: number;
  flapSpeed: number;
}

export class EnvironmentSetup {
  readonly group = new THREE.Group();
  private skyMat: THREE.ShaderMaterial;
  private clouds: CloudObj[] = [];
  private cloudMat: THREE.MeshStandardMaterial;
  private birds: BirdObj[] = [];
  private shadowPlatterMat: THREE.ShaderMaterial;

  constructor(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
    // 1. Procedural Sky Dome with smooth mood transitions, sun glow & night stars
    const skyGeo = new THREE.SphereGeometry(220, 40, 24);
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTopColor: { value: new THREE.Color('#2d4d7c') },
        uMidColor: { value: new THREE.Color('#d9845b') },
        uHorizonColor: { value: new THREE.Color('#f7c37c') },
        uSunDir: { value: new THREE.Vector3(-0.6, 0.25, -0.5).normalize() },
        uSunColor: { value: new THREE.Color('#ffe09e') },
        uNightFactor: { value: 0.3 },
        uRainFactor: { value: 0.0 },
        uTime: { value: 0 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uNightFactor;
        uniform float uRainFactor;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, -0.2, 1.0);

          vec3 col;
          if (h >= 0.0) {
            float t1 = smoothstep(0.0, 0.28, h);
            float t2 = smoothstep(0.18, 0.85, h);
            col = mix(uHorizonColor, uMidColor, t1);
            col = mix(col, uTopColor, t2);
          } else {
            col = mix(uHorizonColor, uHorizonColor * 0.45, clamp(-h * 5.0, 0.0, 1.0));
          }

          // Subtle rain overcast mute
          vec3 overcast = mix(vec3(0.45, 0.50, 0.56), vec3(0.08, 0.10, 0.16), uNightFactor);
          col = mix(col, overcast, uRainFactor * 0.48);

          // Sun or moon halo
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float halo = pow(sunDot, 10.0) * 0.38 + pow(sunDot, 90.0) * 0.72;
          float disc = smoothstep(0.9965, 0.9985, sunDot);
          col += uSunColor * (halo + disc * 1.1) * (1.0 - uRainFactor * 0.6);

          // Subtle twinkling stars at night
          if (uNightFactor > 0.35 && h > 0.04) {
            vec3 starCell = floor(dir * 160.0);
            float rnd = hash(starCell);
            if (rnd > 0.992) {
              float twinkle = 0.65 + 0.35 * sin(uTime * 2.5 + rnd * 120.0);
              float starVis = smoothstep(0.35, 0.88, uNightFactor) * smoothstep(0.04, 0.25, h) * (1.0 - uRainFactor * 0.85);
              col += vec3(0.95, 0.96, 1.0) * twinkle * starVis * 0.95;
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    const skyDome = new THREE.Mesh(skyGeo, this.skyMat);
    this.group.add(skyDome);

    // 2. Procedural PMREM environment map for crisp metallic & wet reflections (zero external files)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#3b4252');
    const envLight1 = new THREE.Mesh(
      new THREE.SphereGeometry(4, 12, 12),
      new THREE.MeshBasicMaterial({ color: '#ffdfaa' })
    );
    envLight1.position.set(-14, 12, 10);
    envScene.add(envLight1);

    const envLight2 = new THREE.Mesh(
      new THREE.SphereGeometry(5, 12, 12),
      new THREE.MeshBasicMaterial({ color: '#8ab4e6' })
    );
    envLight2.position.set(16, 15, -12);
    envScene.add(envLight2);

    const envLight3 = new THREE.Mesh(
      new THREE.BoxGeometry(30, 1, 30),
      new THREE.MeshBasicMaterial({ color: '#4c3e32' })
    );
    envLight3.position.set(0, -10, 0);
    envScene.add(envLight3);

    const rt = pmrem.fromScene(envScene, 0.04);
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.45;
    pmrem.dispose();

    // 3. Soft radial studio contact-shadow platter directly beneath the walnut plinth (keeps horizon sky 100% visible!)
    this.shadowPlatterMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uColor: { value: new THREE.Color('#130f14') },
        uOpacity: { value: 0.58 },
      },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          // Soft rounded-rectangle shadow matching the 64x54 walnut diorama base
          vec2 d = abs(p) - vec2(0.54, 0.45);
          float dist = length(max(d, 0.0));
          float alpha = smoothstep(0.46, 0.0, dist) * uOpacity;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });
    const shadowPlatter = new THREE.Mesh(new THREE.PlaneGeometry(108, 96), this.shadowPlatterMat);
    shadowPlatter.rotation.x = -Math.PI / 2;
    shadowPlatter.position.set(0, -3.46, 0.8);
    this.group.add(shadowPlatter);

    // 4. Fluffy sculpted diorama clouds drifting lazily above
    this.cloudMat = new THREE.MeshStandardMaterial({
      color: '#fff4e6',
      roughness: 0.95,
      metalness: 0.0,
      transparent: true,
      opacity: 0.84,
    });
    this.createClouds();

    // 5. Circling white river gulls / Louisiana egrets
    this.createBirds();

    scene.add(this.group);
  }

  private createClouds(): void {
    const cloudSpecs = [
      { x: -38, y: 19, z: -42, scale: 1.55, speed: 0.35 },
      { x: -12, y: 22, z: -48, scale: 1.95, speed: 0.28 },
      { x: 20, y: 20, z: -44, scale: 1.65, speed: 0.32 },
      { x: 44, y: 24, z: -26, scale: 1.45, speed: 0.25 },
      { x: -30, y: 26, z: 6, scale: 1.5, speed: 0.29 },
      { x: 10, y: 27, z: -18, scale: 1.35, speed: 0.31 },
    ];

    const puffGeo = new THREE.IcosahedronGeometry(1.7, 2);

    for (const spec of cloudSpecs) {
      const g = new THREE.Group();
      const offsets: [number, number, number, number][] = [
        [0, 0, 0, 1.0],
        [-1.7, -0.25, 0.3, 0.82],
        [1.75, -0.2, -0.2, 0.85],
        [-0.8, 0.45, -0.45, 0.72],
        [0.9, 0.4, 0.35, 0.76],
        [2.9, -0.45, 0.1, 0.56],
        [-2.8, -0.45, -0.1, 0.55],
      ];
      for (const [ox, oy, oz, s] of offsets) {
        const m = new THREE.Mesh(puffGeo, this.cloudMat);
        m.position.set(ox, oy, oz);
        m.scale.set(s * 1.15, s * 0.72, s * 0.9);
        g.add(m);
      }
      g.position.set(spec.x, spec.y, spec.z);
      g.scale.setScalar(spec.scale);
      this.group.add(g);
      this.clouds.push({
        group: g,
        baseY: spec.y,
        speed: spec.speed,
        baseScale: spec.scale,
      });
    }
  }

  private createBirds(): void {
    const bodyMat = new THREE.MeshStandardMaterial({
      color: '#fdfbf6',
      roughness: 0.6,
      emissive: '#3a3832',
      emissiveIntensity: 0.14,
    });
    const bodyGeo = new THREE.ConeGeometry(0.045, 0.28, 5);
    bodyGeo.rotateX(Math.PI / 2);

    // Sleek tapered gull wing silhouette
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0.05);
    wingShape.quadraticCurveTo(0.18, 0.07, 0.36, -0.02);
    wingShape.quadraticCurveTo(0.16, -0.04, 0, -0.05);
    wingShape.closePath();
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.015, bevelEnabled: false });
    wingGeo.rotateX(Math.PI / 2);

    const specs = [
      { cx: -3, cz: 19, rx: 12, rz: 4.5, y: 12.8, speed: 0.36, phase: 0.0 },
      { cx: 5, cz: 21, rx: 14, rz: 5.0, y: 14.5, speed: 0.31, phase: 1.7 },
      { cx: 1, cz: 14, rx: 10, rz: 6.5, y: 16.0, speed: 0.28, phase: 3.1 },
      { cx: -6, cz: -4, rx: 9, rz: 5.5, y: 16.8, speed: 0.26, phase: 4.6 },
      { cx: 8, cz: 18, rx: 11, rz: 4.0, y: 11.8, speed: 0.39, phase: 5.5 },
    ];

    for (const s of specs) {
      const g = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      g.add(body);

      const leftWing = new THREE.Mesh(wingGeo, bodyMat);
      leftWing.scale.x = -1;
      g.add(leftWing);

      const rightWing = new THREE.Mesh(wingGeo, bodyMat);
      g.add(rightWing);

      this.group.add(g);
      this.birds.push({
        group: g,
        leftWing,
        rightWing,
        centerX: s.cx,
        centerZ: s.cz,
        radiusX: s.rx,
        radiusZ: s.rz,
        baseY: s.y,
        speed: s.speed,
        phase: s.phase,
        flapSpeed: 5.8 + (s.phase % 2.1),
      });
    }
  }

  private tmpTop = new THREE.Color();
  private tmpMid = new THREE.Color();
  private tmpHor = new THREE.Color();
  private tmpSun = new THREE.Color();

  update(ctx: UpdateContext): void {
    // Smoothly blend sky colors by mood weights
    const mTop = new THREE.Color('#4d89c4');
    const mMid = new THREE.Color('#a6cce6');
    const mHor = new THREE.Color('#f8dec8');
    const mSun = new THREE.Color('#fff1cc');

    const gTop = new THREE.Color('#2a4878');
    const gMid = new THREE.Color('#cc7754');
    const gHor = new THREE.Color('#f9be74');
    const gSun = new THREE.Color('#ffda88');

    const nTop = new THREE.Color('#070b1a');
    const nMid = new THREE.Color('#141c38');
    const nHor = new THREE.Color('#2b2342');
    const nSun = new THREE.Color('#bfd6ff');

    const mixTriplet = (out: THREE.Color, a: THREE.Color, b: THREE.Color, c: THREE.Color) => {
      out.r = a.r * ctx.morningFactor + b.r * ctx.goldenFactor + c.r * ctx.nightFactor;
      out.g = a.g * ctx.morningFactor + b.g * ctx.goldenFactor + c.g * ctx.nightFactor;
      out.b = a.b * ctx.morningFactor + b.b * ctx.goldenFactor + c.b * ctx.nightFactor;
    };

    mixTriplet(this.tmpTop, mTop, gTop, nTop);
    mixTriplet(this.tmpMid, mMid, gMid, nMid);
    mixTriplet(this.tmpHor, mHor, gHor, nHor);
    mixTriplet(this.tmpSun, mSun, gSun, nSun);

    this.skyMat.uniforms.uTopColor.value.copy(this.tmpTop);
    this.skyMat.uniforms.uMidColor.value.copy(this.tmpMid);
    this.skyMat.uniforms.uHorizonColor.value.copy(this.tmpHor);
    this.skyMat.uniforms.uSunColor.value.copy(this.tmpSun);
    this.skyMat.uniforms.uSunDir.value.copy(ctx.sunDirection);
    this.skyMat.uniforms.uNightFactor.value = ctx.nightFactor;
    this.skyMat.uniforms.uRainFactor.value = ctx.rainFactor;
    this.skyMat.uniforms.uTime.value = ctx.time;

    // Tint clouds by lighting & weather
    const cloudMorning = new THREE.Color('#fffaf3');
    const cloudGolden = new THREE.Color('#ffdfb8');
    const cloudNight = new THREE.Color('#2c3554');
    const cloudRain = new THREE.Color('#6f7985');
    mixTriplet(this.cloudMat.color, cloudMorning, cloudGolden, cloudNight);
    this.cloudMat.color.lerp(cloudRain, ctx.rainFactor * 0.55);
    this.cloudMat.opacity = 0.72 + ctx.rainFactor * 0.18 - ctx.nightFactor * 0.25;

    for (const c of this.clouds) {
      c.group.position.x += c.speed * (1 + ctx.rainFactor * 0.7) * ctx.dt;
      if (c.group.position.x > 52) c.group.position.x = -52;
      c.group.position.y = c.baseY - ctx.rainFactor * 2.5 + Math.sin(ctx.time * 0.35 + c.baseY) * 0.25;
      const s = c.baseScale * (1 + ctx.rainFactor * 0.22);
      c.group.scale.setScalar(s);
    }

    // Update soft studio shadow opacity subtly by mood
    this.shadowPlatterMat.uniforms.uOpacity.value = 0.48 * ctx.morningFactor + 0.56 * ctx.goldenFactor + 0.72 * ctx.nightFactor;

    // Update circling birds (tuck away slightly higher/fewer in deep night)
    const birdVis = 1 - Math.max(0, ctx.nightFactor - 0.65) * 1.4;
    for (const b of this.birds) {
      b.group.visible = birdVis > 0.15;
      const a = ctx.time * b.speed + b.phase;
      const x = b.centerX + Math.cos(a) * b.radiusX;
      const z = b.centerZ + Math.sin(a) * b.radiusZ;
      const dx = -Math.sin(a) * b.radiusX;
      const dz = Math.cos(a) * b.radiusZ;

      b.group.position.set(x, b.baseY + Math.sin(a * 2.0) * 0.6, z);
      b.group.rotation.y = Math.atan2(dx, dz);
      b.group.rotation.z = -0.18; // gentle banking into turn

      const flap = Math.sin(ctx.time * b.flapSpeed + b.phase * 3.0);
      const glide = Math.sin(ctx.time * 0.7 + b.phase) > 0.35 ? 0.12 : 0.52;
      b.leftWing.rotation.z = -flap * glide;
      b.rightWing.rotation.z = flap * glide;
    }
  }
}
