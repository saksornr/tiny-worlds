// Time of day. A paper sun and a porcelain moon ride a brass arch over the tray; they are the actual light source.
import * as THREE from 'three';
import { Builder, K, cityMesh, U } from './deps.js';
import { TABLE_Y } from './table.js';
import { lerp, smooth, clamp, TAU } from '../core/util.js';

const C = (h) => new THREE.Color(h);
// hour, sun colour, sun power, sky, ground bounce, ambient power, backdrop top, backdrop low, mist colour, mist, exposure, night
const KEYS = [
  [0, '#9fb4e4', 1.0, '#3a4a78', '#3a3036', 0.72, '#0a0e1c', '#1c1a30', '#27365c', 0.1, 1.2, 1],
  [4.6, '#9fb4e4', 0.9, '#3a4c7c', '#383038', 0.72, '#0a0f20', '#1d1d34', '#3a4a70', 0.3, 1.2, 1],
  [5.7, '#ffb08a', 0.7, '#7f8fb8', '#4a3a3a', 0.7, '#3a4468', '#c08a7c', '#c9b3b8', 0.46, 1.1, 0.5],
  [6.8, '#ffc08a', 3.4, '#a9bcd4', '#6e5a48', 0.85, '#7f97b4', '#f0c8a0', '#f3dcc2', 0.32, 1.0, 0.03],
  [9, '#ffe9c8', 4.4, '#b9d2e4', '#80705a', 0.95, '#93b4c4', '#e6dcc4', '#e8e8dc', 0.12, 0.96, 0],
  [12.5, '#fff4e0', 4.6, '#bcd6e8', '#8a7a62', 1.0, '#92b8c8', '#e2dfcc', '#e6ece6', 0.05, 0.93, 0],
  [15.5, '#ffe0b0', 4.6, '#b8cede', '#8a7458', 0.95, '#94b0ba', '#ecd9b6', '#eee2c8', 0.04, 0.96, 0],
  [17.2, '#ffb468', 5.0, '#a8b4c8', '#8a6444', 0.85, '#8a92a8', '#f3be84', '#f6cf9c', 0.09, 1.02, 0.04],
  [18.2, '#ff8344', 3.0, '#8a8cb4', '#6e4a42', 0.8, '#59608c', '#e88e62', '#e9a888', 0.2, 1.1, 0.42],
  [19.0, '#c89ab8', 0.8, '#5e6ca4', '#4a3c4c', 0.85, '#232c56', '#80567a', '#6a5a88', 0.18, 1.2, 0.88],
  [20.2, '#9fb4e4', 1.0, '#3d4f82', '#3c323a', 0.74, '#0c1228', '#2a2544', '#2f4068', 0.12, 1.2, 1],
  [24, '#9fb4e4', 1.0, '#3a4a78', '#3a3036', 0.72, '#0a0e1c', '#1c1a30', '#27365c', 0.1, 1.2, 1],
].map((k) => ({ t: k[0], sun: C(k[1]), sp: k[2], sky: C(k[3]), gr: C(k[4]), ap: k[5], top: C(k[6]), low: C(k[7]), mc: C(k[8]), mist: k[9], ex: k[10], n: k[11] }));

export const ARC_R = 146;
const AZ = 0.42; // the arch is turned so the evening sun rakes in from the south-west
const E1 = new THREE.Vector3(Math.cos(AZ), 0, -Math.sin(AZ)), TILT = 0.5;
const E2 = new THREE.Vector3(Math.sin(AZ) * Math.sin(TILT), Math.cos(TILT), Math.cos(AZ) * Math.sin(TILT));
export const DAWN = 5.6, DUSK = 18.6;
export function arcPoint(k, out = new THREE.Vector3(), R = ARC_R) { const a = k * Math.PI; return out.copy(E1).multiplyScalar(Math.cos(a) * R).addScaledVector(E2, Math.sin(a) * R); }
// Position along the arch (0 = east foot, 1 = west foot)
export const sunK = (h) => (h - DAWN) / (DUSK - DAWN);
export const moonK = (h) => ((h < DAWN ? h + 24 : h) - DUSK) / (24 - DUSK + DAWN);

export class Sky {
  constructor(renderer, scene) {
    this.scene = scene; this.renderer = renderer;
    this.cur = { sun: C('#fff'), sky: C('#fff'), gr: C('#fff'), top: C('#fff'), low: C('#fff'), mc: C('#fff'), sp: 1, ap: 1, mist: 0, ex: 1, n: 0 };
    this.sun = new THREE.DirectionalLight('#fff', 3);
    this.sun.castShadow = true;
    const s = this.sun.shadow; s.mapSize.set(4096, 4096); s.camera.left = -128; s.camera.right = 128; s.camera.top = 104; s.camera.bottom = -104; s.camera.near = 20; s.camera.far = 420; s.bias = -0.0009; s.normalBias = 0.17; s.radius = 2.2;
    this.sun.layers.enable(1);
    scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight('#fff', '#888', 1); this.hemi.layers.enable(1); scene.add(this.hemi);
    // backdrop
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(620, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { top: { value: C('#fff') }, low: { value: C('#fff') }, n: U.uNight, uTime: U.uTime, uStars: { value: 1 }, sd: { value: new THREE.Vector3() }, sc: { value: C('#fff') } },
      vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 d;uniform vec3 top,low,sd,sc;uniform float n,uTime,uStars;
        float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
        void main(){vec3 v=normalize(d);float y=v.y;vec3 c=mix(low,top,smoothstep(-.05,.62,y));c+=sc*pow(max(dot(v,sd),0.),6.)*.16;
          vec2 q=vec2(atan(v.z,v.x)*42.,asin(v.y)*46.);vec2 id=floor(q);vec2 f=fract(q)-.5;float r=h(id);vec2 o=(vec2(h(id+3.1),h(id+7.7))-.5)*.7;
          float st=step(.86,r)*smoothstep(.11,.0,length(f-o))*(.5+.5*sin(uTime*(1.+r*3.)+r*40.));c+=vec3(1.,.93,.8)*st*n*uStars*smoothstep(-.02,.3,y)*.9;
          
          // the tea room beyond the table: a round moon-gate window, far out of focus
          vec3 mg=normalize(vec3(-.42,.2,-1.)),mr=normalize(cross(vec3(0.,1.,0.),mg)),mu=cross(mg,mr);vec2 w=vec2(dot(v,mr),dot(v,mu))/max(dot(v,mg),.05);float R=length(w);
          float win=step(0.,dot(v,mg))*smoothstep(.345,.3,R);vec2 lt=abs(fract(w*5.+.5)-.5);float bars=mix(1.,smoothstep(.02,.12,min(lt.x,lt.y))*smoothstep(.0,.05,abs(R-.2)),uStars);
          vec3 wc=mix(low*1.5+vec3(.1,.08,.04),vec3(.1,.14,.3)+top,n);c=mix(c,mix(c*.55,wc,bars),win*.8);c=mix(c,c*.62,step(0.,dot(v,mg))*smoothstep(.05,.0,abs(R-.335))*.8);
          gl_FragColor=vec4(c*(1.35-.35*n),1.);}` }));
    this.dome.layers.enable(1); this.dome.renderOrder = -10; this.dome.frustumCulled = false; scene.add(this.dome);
    this.fog = new THREE.Fog('#fff', 260, 560); // only the table uses it
    // brass arch
    const b = new Builder(6000), pts = [], yf = TABLE_Y;
    const kEdge = Math.asin(-yf / (ARC_R * Math.cos(TILT))) / Math.PI;
    for (let i = 0; i <= 90; i++) { const p = arcPoint(lerp(-kEdge, 1 + kEdge, i / 90)); pts.push([p.x, p.y, p.z]); }
    b.s('#b98a3e', K.GOLD); b.tube(pts, 0.5, 8);
    for (const p of [pts[0], pts[90]]) { b.cyl(5, 4.2, 1, 24, p[0], yf, p[2]); b.cyl(2.2, 1.0, 2.6, 16, p[0], yf + 1, p[2]); }
    for (let i = 0; i <= 12; i++) { const p = arcPoint(i / 12); b.sphere(i % 3 ? 0.85 : 1.25, 10, p.x, p.y, p.z); }
    this.arch = cityMesh(b, { moving: true }); this.arch.castShadow = false; scene.add(this.arch);
    // paper sun
    const orb = (r, inner) => { const g = new THREE.Group(); g.add(inner); const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: '#fff' })); halo.scale.setScalar(r * 7); g.add(halo); g.userData.halo = halo; scene.add(g); return g; };
    this.sunMat = new THREE.MeshBasicMaterial({ color: '#ffd28a' });
    const sg = new THREE.SphereGeometry(6.2, 32, 24); this.sunOrb = orb(6.2, new THREE.Mesh(sg, this.sunMat));
    const rb = new Builder(3000); rb.s('#8a5a24', K.PLAIN); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI; rb.tube(Array.from({ length: 25 }, (_, k) => { const t = (k / 24) * TAU; return [Math.sin(t) * Math.cos(a) * 6.24, Math.cos(t) * 6.24, Math.sin(t) * Math.sin(a) * 6.24]; }), 0.07, 3, false); }
    this.sunOrb.add(cityMesh(rb, { moving: true, cast: false, receive: false }));
    this.moonMat = new THREE.ShaderMaterial({ uniforms: { k: U.uNight }, vertexShader: 'varying vec3 p;varying vec3 n;void main(){p=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 p;varying vec3 n;uniform float k;float h(vec3 q){return fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);}float ns(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);float r=0.;for(int a=0;a<8;a++){vec3 o=vec3(a&1,(a>>1)&1,(a>>2)&1);r+=h(i+o)*mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)*mix(1.-f.z,f.z,o.z);}return r;}
        void main(){float m=ns(p*.42)*.6+ns(p*1.1)*.4;float cr=smoothstep(.42,.62,m);vec3 c=mix(vec3(.62,.68,.78),vec3(1.,.97,.88),cr);c*=.55+.6*pow(max(n.z,0.),.5);gl_FragColor=vec4(c*(.5+1.2*k),1.);}` });
    this.moonOrb = orb(4.6, new THREE.Mesh(new THREE.SphereGeometry(4.6, 32, 24), this.moonMat));
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene();
    this.envDome = new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { sky: { value: C('#fff') }, gr: { value: C('#fff') }, low: { value: C('#fff') }, sd: { value: new THREE.Vector3() }, sc: { value: C('#fff') }, sp: { value: 1 } },
      vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 d;uniform vec3 sky,gr,low,sd,sc;uniform float sp;void main(){vec3 v=normalize(d);vec3 c=mix(low*.9,sky,smoothstep(0.,.5,v.y));c=mix(gr*.55,c,smoothstep(-.12,.06,v.y));float s=max(dot(v,sd),0.);c+=sc*sp*(pow(s,90.)*2.2+pow(s,8.)*.12);float w=smoothstep(.9,.97,dot(v,normalize(vec3(-.5,.6,.65))));c+=sky*w*1.6;gl_FragColor=vec4(c,1.);}' }));
    this.envScene.add(this.envDome);
    this.lastEnv = -99;
    this.dir = new THREE.Vector3(0, 1, 0);
    this.rain = 0;
  }
  sample(h) {
    h = ((h % 24) + 24) % 24;
    let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1].t <= h) i++;
    const a = KEYS[i], b = KEYS[i + 1], t = smooth(0, 1, (h - a.t) / (b.t - a.t)), c = this.cur;
    for (const k of ['sun', 'sky', 'gr', 'top', 'low', 'mc']) c[k].copy(a[k]).lerp(b[k], t);
    for (const k of ['sp', 'ap', 'mist', 'ex', 'n']) c[k] = lerp(a[k], b[k], t);
    return c;
  }
  update(h, post, river) {
    const c = this.sample(h), R = this.rain;
    if (R > 0) { const g = (col, k) => { const l = col.r * 0.3 + col.g * 0.55 + col.b * 0.15; col.lerp(new THREE.Color(l * 0.86, l * 0.95, l * 1.06), k); }; for (const k of ['sun', 'sky', 'top', 'low', 'mc']) g(c[k], R * 0.72); c.sp *= 1 - R * 0.72; c.top.multiplyScalar(1 - R * 0.35); c.low.multiplyScalar(1 - R * 0.35); c.mist = Math.max(c.mist, R * 0.22); c.n = Math.max(c.n, R * 0.4); }
    const day = h > DAWN - 0.3 && h < DUSK + 0.25, k = day ? clamp(sunK(h), 0.035, 0.965) : clamp(moonK(h), 0.05, 0.95);
    arcPoint(k, this.dir, 1).normalize();
    if (this.dir.y < 0.13) { this.dir.y = 0.13; this.dir.normalize(); }
    this.sun.position.copy(this.dir).multiplyScalar(210); this.sun.color.copy(c.sun);
    // fade the light through the hand-over between sun and moon
    const gap = Math.min(Math.abs(h - (DAWN - 0.3)), Math.abs(h - (DUSK + 0.25)));
    this.sun.intensity = c.sp * smooth(0, 0.28, gap);
    this.sun.shadow.camera.updateProjectionMatrix();
    this.hemi.color.copy(c.sky); this.hemi.groundColor.copy(c.gr); this.hemi.intensity = c.ap * 0.72;
    this.scene.environmentIntensity = 0.42 * c.ap + 0.05;
    arcPoint(clamp(sunK(h), -0.09, 1.09), this.sunOrb.position); arcPoint(clamp(moonK(h), -0.09, 1.09), this.moonOrb.position);
    this.sunOrb.visible = h > DAWN - 0.9 && h < DUSK + 0.9; this.moonOrb.visible = moonK(h) > -0.08 && moonK(h) < 1.08;
    const sk = clamp((c.sp - 0.4) / 2.5); this.sunMat.color.copy(c.sun).multiplyScalar(1.3 + sk * 2.4);
    this.sunOrb.userData.halo.material.color.copy(c.sun).multiplyScalar(0.16 + 0.24 * sk); this.moonOrb.userData.halo.material.color.set('#9db4e8').multiplyScalar(0.3 * c.n);
    const d = this.dome.material.uniforms; d.top.value.copy(c.top); d.low.value.copy(c.low); d.sd.value.copy(this.dir); d.sc.value.copy(c.sun).multiplyScalar(clamp(c.sp / 3));
    U.uNight.value = c.n; U.uMist.value = c.mist + this.extraMist; U.uMistCol.value.copy(c.mc);
    post.mFinal.uniforms.uExp.value = c.ex * lerp(1.95, 2.15, c.n); post.mFinal.uniforms.uBloom.value = lerp(0.07, 0.17, c.n);
    if (river) { const w = river.mat.uniforms; w.uSunDir.value.copy(this.dir); w.uSunCol.value.copy(c.sun).multiplyScalar(this.sun.intensity); w.uAmb.value.copy(c.sky).multiplyScalar(c.ap * 0.85); w.uSky.value.copy(c.low); }
    this.back?.value.copy(c.low);
    if (Math.abs(h - this.lastEnv) > 0.14 || Math.abs(R - (this.lastR || 0)) > 0.15) {
      this.lastEnv = h; this.lastR = R; const e = this.envDome.material.uniforms; e.sky.value.copy(c.sky); e.gr.value.copy(c.gr); e.low.value.copy(c.low).lerp(c.sky, 0.4); e.sd.value.copy(this.dir); e.sc.value.copy(c.sun); e.sp.value = c.sp;
      const old = this.env; this.env = this.pmrem.fromScene(this.envScene, 0.02); this.scene.environment = this.env.texture; old?.dispose();
    }
    return c;
  }
  extraMist = 0;
}

let _glow;
export function glowTex() {
  if (_glow) return _glow;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(255,255,255,.55)'); gr.addColorStop(0.45, 'rgba(255,255,255,.14)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); _glow = new THREE.CanvasTexture(c); return _glow;
}
