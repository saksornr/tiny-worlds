// Light through the day. Every colour in the scene is read off this one table,
// and the backdrop is an ink-wash mountain scroll painted in a shader.
import * as THREE from 'three';
import { U, NOISE } from './materials.js';
import { lerp, smooth, clamp } from './util.js';

const h = (s) => new THREE.Color(s);
// hour, sun colour, strength, sky fill, ground fill, fill strength, zenith, horizon, mist, ridge, deep water, shallows, lamps, exposure, stars, env
const K = [
  [0.0, '#8fb2ff', 1.05, '#41579a', '#2a2438', 0.62, '#0b1230', '#22305c', '#2b3a66', '#131b3a', '#0a2038', '#1d4a60', 1.0, 1.34, 1.0, 0.2],
  [4.6, '#8fb2ff', 0.75, '#4a5a9a', '#2d2638', 0.62, '#111a3e', '#3a4676', '#4c5684', '#1c2547', '#0c263d', '#22566a', 0.85, 1.28, 0.8, 0.2],
  [5.7, '#ffb59a', 0.55, '#8d8fc2', '#5a4248', 0.9, '#5a6ba6', '#f0b3a6', '#e8b9b4', '#6f6c98', '#1d4a5c', '#4f8f90', 0.45, 1.08, 0.2, 0.32],
  [7.2, '#ffd9ae', 2.4, '#bcd0e6', '#7d6a58', 1.05, '#8db7d6', '#f6dcc2', '#f3e1cf', '#7f9db2', '#1c5c68', '#5fae9f', 0.0, 1.12, 0, 0.55],
  [11.0, '#fff1d8', 3.3, '#cfe2ee', '#8a7a60', 1.15, '#6fb2dc', '#d3ebf0', '#e6f1ec', '#7ea6b4', '#14606c', '#63b8a4', 0.0, 1.1, 0, 0.62],
  [15.0, '#ffe8c0', 3.2, '#cfe0ea', '#8d775a', 1.1, '#78b2d8', '#e6ecdf', '#eeeee0', '#87a6b0', '#165f6a', '#66b49f', 0.0, 1.1, 0, 0.6],
  [17.2, '#ffc07a', 3.3, '#c4bfd2', '#96694c', 1.0, '#8aa3c4', '#fbd3a0', '#f7d7b0', '#a3929c', '#1c5661', '#6faa93', 0.05, 1.12, 0, 0.5],
  [18.3, '#ff8f4e', 2.7, '#a596c2', '#84504a', 0.92, '#6573a8', '#fba36e', '#f3ad86', '#8b6c8a', '#1e4659', '#6a8f8a', 0.55, 1.14, 0.02, 0.4],
  [19.2, '#e2686a', 0.8, '#7672b2', '#4c3448', 0.82, '#35427f', '#c97a86', '#a9729a', '#47406f', '#14344e', '#3a6a7a', 0.95, 1.24, 0.35, 0.28],
  [20.4, '#8fb2ff', 0.85, '#485ea2', '#2c2538', 0.68, '#121b42', '#36437a', '#3f4c80', '#1b2448', '#0a2239', '#1f5064', 1.0, 1.32, 0.9, 0.2],
  [24.0, '#8fb2ff', 1.05, '#41579a', '#2a2438', 0.62, '#0b1230', '#22305c', '#2b3a66', '#131b3a', '#0a2038', '#1d4a60', 1.0, 1.34, 1.0, 0.2],
].map((r) => r.map((v) => (typeof v === 'string' ? h(v) : v)));

export const SEASONS = {
  spring: { snow: 0, tint: '#fff6f4' }, summer: { snow: 0, tint: '#f6fff2' }, autumn: { snow: 0, tint: '#fff3e2' }, winter: { snow: 1, tint: '#eef4ff' },
};
//           pine                blossom               green                 maple                bamboo                grass                flower               lotus
const LEAF = {
  spring: [['#2f6a45', '#6a9a4c'], ['#f29bb4', '#ffe3e6'], ['#6f9c3c', '#a9c65a'], ['#c4552f', '#e98a4a'], ['#5f9a3f', '#b4cf5a'], ['#6f9a3c', '#b5cc5c'], ['#f7f0e0', '#f2a0bd'], ['#4a8f55', '#7cb765'], ['#f48aa8', '#ffe4ea']],
  summer: [['#25603f', '#4f8c46'], ['#4b8f3c', '#8cc04e'], ['#4f9236', '#93bf4a'], ['#3f8a3a', '#86b647'], ['#4f9140', '#9cc452'], ['#4d8a35', '#8fb84a'], ['#ffd25e', '#ff8f5a'], ['#2f8550', '#6db562'], ['#f0709a', '#ffdfe6']],
  autumn: [['#2f5f45', '#5f8a4e'], ['#c9702c', '#eab04a'], ['#d9a22a', '#f3d35a'], ['#b5281c', '#f0702c'], ['#7a9a3f', '#c4bf52'], ['#a89a48', '#d6bd63'], ['#f5b942', '#fff0c4'], ['#8a8a44', '#b49a4c'], ['#d9a06a', '#e9c79a']],
  winter: [['#2b5648', '#4d7a5c'], ['#d6204a', '#ff7b8c'], ['#8a7a4a', '#a89a68'], ['#7a3326', '#a4543a'], ['#4f8250', '#93b27a'], ['#a39a78', '#c9c4ac'], ['#ffffff', '#ffe6a0'], ['#6a7a58', '#8a8a68'], ['#c9b08a', '#e0d2b4']],
};
const FULL = { spring: [1, 1, 1, 1, 1, 1, 1, 0.55, 0.25], summer: [1, 0.95, 1, 1, 1, 1, 0.75, 1, 1], autumn: [1, 0.55, 0.85, 1, 1, 0.9, 0.5, 0.5, 0], winter: [1, 0.62, 0.1, 0.09, 0.85, 0.5, 0.05, 0.08, 0] };
for (const k in LEAF) LEAF[k] = LEAF[k].map((p) => p.map(h));
U.uLeafA.value = LEAF.spring.map((p) => p[0].clone()); U.uLeafB.value = LEAF.spring.map((p) => p[1].clone()); U.uLeafN.value = [...FULL.spring];

export class Sky {
  constructor(scene, opts = {}) {
    this.hour = 17.2; this.season = 'spring'; this.mood = {}; this.flash = 0;
    this.sun = new THREE.DirectionalLight(0xffffff, 3); const s = this.sun; s.castShadow = true; s.shadow.mapSize.set(opts.shadow || 2048, opts.shadow || 2048);
    const c = s.shadow.camera; c.left = c.bottom = -25; c.right = c.top = 25; c.near = 10; c.far = 130; s.shadow.normalBias = 0.035; s.shadow.bias = -0.0004; s.shadow.radius = 2.2; s.target.position.set(0, 0, 0);
    this.fill = new THREE.HemisphereLight(0xffffff, 0x888888, 1); scene.add(s, s.target, this.fill);
    this.mist = { value: new THREE.Color() };
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(300, 48, 32), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false,
      uniforms: { uTime: U.uTime, uZen: { value: h('#fff') }, uHor: { value: h('#fff') }, uMist: this.mist, uRidge: { value: h('#fff') }, uSun: { value: new THREE.Vector3() }, uMoon: { value: new THREE.Vector3(-0.52, 0.34, -0.78).normalize() }, uSunCol: { value: h('#fff') }, uStars: { value: 0 }, uBase: { value: -0.2 } },
      vertexShader: 'varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
      fragmentShader: `varying vec3 vD; uniform float uTime,uStars,uBase; uniform vec3 uZen,uHor,uMist,uRidge,uSun,uMoon,uSunCol; ${NOISE}
        float ridge(vec2 c,float s,float f){ return n3(vec3(c*f,s))*.6+n3(vec3(c*f*2.7,s+4.))*.28+n3(vec3(c*f*7.,s+9.))*.12; }
        void main(){ vec3 d=normalize(vD); float y=d.y, yb=d.y-uBase; vec2 c=normalize(d.xz+1e-5);
          vec3 col = mix(uHor,uZen,pow(clamp(y*1.35+.02,0.,1.),.62));
          float sd=max(dot(d,uSun),0.); col += uSunCol*(pow(sd,900.)*5.+pow(sd,60.)*.3+pow(sd,7.)*.13)*smoothstep(-.12,.05,uSun.y);
          float md=dot(d,uMoon); float disc=smoothstep(.99885,.99905,md); float mare=n3(d*38.)*.35+.72; col += uStars*(vec3(1.,.94,.8)*disc*mare*3.2 + vec3(.5,.6,.95)*pow(max(md,0.),220.)*.45+ vec3(.35,.45,.8)*pow(max(md,0.),18.)*.16);
          vec3 q=floor(d*150.); float st=h31(q); vec3 f=fract(d*150.)-.5; col += uStars*step(.9935,st)*smoothstep(.32,.0,length(f))*(.5+.5*sin(uTime*(1.+st*3.)+st*900.))*vec3(.9,.95,1.15)*smoothstep(.02,.3,y)*(1.-disc);
          // drifting silk clouds
          float cl = n3(vec3(d.xz/(abs(y)+.22)*1.6+uTime*.006, 2.))*.6+n3(vec3(d.xz/(abs(y)+.22)*4.+uTime*.01, 6.))*.4; col = mix(col, uMist*1.06, smoothstep(.52,.8,cl)*.5*smoothstep(.02,.25,y));
          // five ranges of ink-wash mountains, each paler than the one before it
          for(int i=0;i<5;i++){ float k=float(i)/4.; float top=mix(.27,.085,k)*(.3+1.15*ridge(c,float(i)*7.3+1.,mix(2.6,4.2,k)))+mix(.03,-.012,k);
            float a=smoothstep(.0045,-.003,yb-top); vec3 ink=mix(uMist,uRidge,mix(.24,.86,k)); float fade=smoothstep(top-.17,top+.01,yb); ink=mix(uMist,ink,fade*.92+.02); ink*= .94+.1*n3(vec3(c*22.,yb*60.)); col=mix(col,ink,a); }
          col = mix(col,uMist,smoothstep(.075,-.02,yb)); gl_FragColor=vec4(col,1.); }`,
    }));
    this.dome.frustumCulled = false; this.dome.renderOrder = -10; this.dome.layers.set(2); scene.add(this.dome);
    this._leaf = 1; this.snow = 0; this.sunDir = new THREE.Vector3(); this.update(0, true);
  }
  set(season) { this.season = season; }
  update(dt, snap) {
    const H = ((this.hour % 24) + 24) % 24; let i = 0; while (K[i + 1][0] < H) i++; const a = K[i], b = K[i + 1], t = (H - a[0]) / (b[0] - a[0]), m = this.mood, C = (j) => (m['c' + j] = (m['c' + j] || new THREE.Color()).copy(a[j]).lerp(b[j], t)), N = (j) => lerp(a[j], b[j], t);
    // The sun crosses the south; the moon stands in the north-west and lights the water towards us
    const day = H > 5 && H < 19.35, f = clamp((H - 5.4) / 13.6), az = lerp(-0.35, Math.PI + 0.12, f), el = 0.17 + 0.86 * Math.pow(Math.sin(f * Math.PI), 1.25);
    if (day) this.sunDir.set(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el) * 0.9 + 0.12).normalize(); else this.sunDir.set(-0.56, 0.66, -0.36).normalize();
    // fade light through the handover between sun and moon
    const gap = Math.min(smooth(0, 0.35, Math.abs(H - 19.35)), smooth(0, 0.35, Math.abs(H - 5)));
    this.sun.color.copy(C(1)); this.sun.intensity = N(2) * gap; this.sun.position.copy(this.sunDir).multiplyScalar(62);
    this.fill.color.copy(C(3)); this.fill.groundColor.copy(C(4)); this.fill.intensity = N(5) * 1.35 + this.flash;
    m.zenith = C(6); m.horizon = C(7); this.mist.value.copy(C(8)); m.ridge = C(9); m.deep = C(10); m.shallow = C(11); m.lamp = N(12); m.exposure = N(13); m.stars = N(14); m.env = N(15); m.night = smooth(18.4, 20.2, H) + 1 - smooth(4.4, 6, H); if (H > 6 && H < 18.4) m.night = 0; m.night = Math.min(1, m.night);
    const d = this.dome.material.uniforms; d.uZen.value.copy(m.zenith); d.uHor.value.copy(m.horizon); d.uRidge.value.copy(m.ridge); d.uSunCol.value.copy(this.sun.color); d.uStars.value = m.stars; d.uSun.value.copy(day ? this.sunDir : d.uSun.value.set(0, -1, 0));
    U.uSunDir.value.copy(this.sunDir); U.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity * 0.5); U.uLamp.value = m.lamp;
    // Seasons ease in leaf by leaf
    const k = snap ? 1 : 1 - Math.exp(-dt * 1.1), L = LEAF[this.season], F = FULL[this.season], S = SEASONS[this.season];
    for (let j = 0; j < 9; j++) { U.uLeafA.value[j].lerp(L[j][0], k); U.uLeafB.value[j].lerp(L[j][1], k); U.uLeafN.value[j] = lerp(U.uLeafN.value[j], F[j] * 1.08, k); }
    this.snow = lerp(this.snow, S.snow, snap ? 1 : 1 - Math.exp(-dt * 0.55)); U.uSnow.value = this.snow; U.uShade.value = 0.34 * (1 - m.night);
    return m;
  }
}

// A soft studio of light panels, used once to give glaze and gold something to reflect
export function studio(renderer) {
  const s = new THREE.Scene(), g = new THREE.SphereGeometry(20, 24, 16), c = [], p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 20, t = new THREE.Color('#6b5a4c').lerp(new THREE.Color('#cfe0f2'), smooth(-0.25, 0.7, y)); c.push(t.r, t.g, t.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  for (const [x, y, z, w, hh, k] of [[-12, 8, 6, 7, 5, 7], [11, 10, 8, 5, 6, 4], [2, 14, -10, 8, 3, 5]]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k * 0.94, k * 0.84), side: THREE.DoubleSide })); q.position.set(x, y, z); q.lookAt(0, 0, 0); s.add(q); }
  const gen = new THREE.PMREMGenerator(renderer), t = gen.fromScene(s, 0.03).texture; gen.dispose(); return t;
}
