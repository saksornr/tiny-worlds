// Steam, incense, kiln smoke, fireflies, drifting petals, rain, the north waterfall and the spill from the tray.
import * as THREE from 'three';
import { U, GLSL_COMMON } from '../core/materials.js';
import { A, B, ISLET, height, CITY, ellipseZ } from '../world/layout.js';
import { TABLE_Y, SPOUT } from '../world/table.js';
import { mulberry, TAU, lerp } from '../core/util.js';

const quad = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };

export function buildFx(W) {
  const r = mulberry(555), fx = { group: new THREE.Group(), lit: { value: new THREE.Color(1, 1, 1) } };
  W.scene.add(fx.group);
  // --- smoke and steam ----------------------------------------------------------------
  const E = [], t = W.table, KD = { incense: [7, 5.5, 0.34, 0.3, [0.86, 0.84, 0.82]], kiln: [12, 9, 1.0, 0.4, [0.5, 0.47, 0.45]], tea: [3, 0.9, 0.17, 0.3, [1, 1, 1]], steam: [6, 1.9, 0.38, 0.38, [1, 1, 1]], big: [16, 30, 5.5, 0.17, [1, 0.99, 0.97]], cup: [9, 15, 3.6, 0.16, [1, 0.99, 0.97]], mist: [16, 3.4, 2.6, 0.24, [0.96, 0.98, 1]] };
  for (const s of W.smoke) E.push(s);
  E.push({ x: t.kettleSpout.x, y: t.kettleSpout.y, z: t.kettleSpout.z, kind: 'big' }); for (const c of t.cups) E.push({ x: c.x, y: c.tea.position.y, z: c.z, kind: 'cup' });
  E.push({ x: 5.5, y: 0.6, z: -73.5, kind: 'mist' }); E.push({ x: SPOUT.x, y: TABLE_Y + 6, z: ellipseZ(SPOUT.x) + 12, kind: 'mist' });
  const pos = [], par = [], colr = []; for (const e of E) { const k = KD[e.kind]; for (let i = 0; i < k[0]; i++) { pos.push(e.x, e.y, e.z, r()); par.push(k[1], k[2], k[3], e.kind === 'cup' ? 5 : e.kind === 'mist' ? 2.2 : 0.06); colr.push(...k[4]); } }
  const sg = quad(); sg.setAttribute('aP', new THREE.InstancedBufferAttribute(new Float32Array(pos), 4)); sg.setAttribute('aQ', new THREE.InstancedBufferAttribute(new Float32Array(par), 4)); sg.setAttribute('aC', new THREE.InstancedBufferAttribute(new Float32Array(colr), 3)); sg.instanceCount = pos.length / 4;
  const sm = new THREE.Mesh(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, uLit: fx.lit }, vertexShader: `attribute vec4 aP,aQ;attribute vec3 aC;varying vec2 u;varying float a;varying vec3 c;varying float sd;uniform float uTime,uGrow;
      void main(){u=uv0();float per=3.2+aQ.x*.22;float k=fract(uTime/per+aP.w);sd=aP.w;vec3 p=aP.xyz;float an=aP.w*40.;p.xz+=vec2(cos(an),sin(an))*aQ.w*(.4+k);p.y+=k*aQ.x;p.x+=(sin(uTime*.5+k*5.+aP.w*9.)*.16+k*.42)*aQ.x*.35;p.z+=cos(uTime*.4+k*4.)*.05*aQ.x;float s=aQ.y*(.35+1.5*k);a=aQ.z*smoothstep(0.,.14,k)*pow(1.-k,1.5)*uGrow;c=aC;
        vec4 mv=viewMatrix*vec4(p,1.);mv.xy+=position.xy*s*2.;gl_Position=projectionMatrix*mv;}`.replace('uv0()', 'position.xy+.5'),
    fragmentShader: `varying vec2 u;varying float a;varying vec3 c;varying float sd;uniform vec3 uLit;uniform float uTime;${GLSL_COMMON}void main(){vec2 q=u-.5;float d=length(q)*2.;float n=fbm2(u*3.+sd*30.+vec2(0.,-uTime*.25));float f=smoothstep(1.,.1,d+(n-.5)*.9);gl_FragColor=vec4(c*uLit,a*f);}` }));
  sm.frustumCulled = false; sm.renderOrder = 6; fx.group.add(sm);
  // --- fireflies, motes, petals --------------------------------------------------------
  const pp = [], pq = []; const put = (x, y, z, kind, s) => { pp.push(x, y, z, r()); pq.push(kind, s); };
  for (let i = 0; i < 130; i++) { const a = r() * TAU, d = Math.sqrt(r()); const isl = i < 60, x = isl ? ISLET.x + Math.cos(a) * 8 * d : 88 + Math.cos(a) * 15 * d, z = isl ? ISLET.z + Math.sin(a) * 15 * d : -18 + Math.sin(a) * 26 * d; put(x, Math.max(0.4, height(x, z)) + 0.5 + r() * 2.2, z, 0, 0.16); }
  for (let i = 0; i < 260; i++) put((r() - 0.5) * 300, 2 + r() * 70, (r() - 0.5) * 240, 1, 0.1 + r() * 0.16);
  for (let i = 0; i < 170; i++) { const src = [[-31.5, 34.5], [-31.6, -23], [84.5, -20], [84.5, -5], [69.5, 34], [-31.6, 6], [-31.6, -6]][i % 7]; put(src[0] + (r() - 0.5) * 5, 7 + r() * 2, src[1] + (r() - 0.5) * 5, 2, 0.085); }
  const pg = quad(); pg.setAttribute('aP', new THREE.InstancedBufferAttribute(new Float32Array(pp), 4)); pg.setAttribute('aQ', new THREE.InstancedBufferAttribute(new Float32Array(pq), 2)); pg.instanceCount = pp.length / 4;
  const pm = new THREE.Mesh(pg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, uLit: fx.lit }, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: `attribute vec4 aP;attribute vec2 aQ;varying vec2 u;varying vec4 c;varying float kd;uniform float uTime,uNight,uWet;uniform vec3 uLit;
      void main(){u=position.xy+.5;kd=aQ.x;vec3 p=aP.xyz;float s=aQ.y,w=aP.w;c=vec4(0.);float rot=0.;
        if(kd<.5){p+=vec3(sin(uTime*.6+w*50.),sin(uTime*.9+w*31.)*.6,cos(uTime*.5+w*77.))*1.1;float b=smoothstep(.2,1.,sin(uTime*(1.2+w)+w*90.))*smoothstep(.6,1.,uNight);c=vec4(vec3(1.4,1.5,.35)*b*2.2,0.);s*=1.6;}
        else if(kd<1.5){p.x+=mod(uTime*(.5+w)+w*300.,40.)-20.;p.y+=sin(uTime*.3+w*40.)*2.;float b=.5+.5*sin(uTime*.8+w*60.);c=vec4(uLit*b*.2*(1.-uNight*.7),0.);}
        else{float k=fract(uTime*(.05+w*.03)+w);p.y=mix(p.y,2.2,k);p.x+=k*7.+sin(k*14.+w*30.)*1.1;p.z+=cos(k*11.+w*20.)*1.1;rot=uTime*2.+w*30.;c=vec4(mix(vec3(.72,.1,.05),vec3(.8,.35,.5),step(.6,w))*uLit*.8,1.)*smoothstep(0.,.05,k)*smoothstep(1.,.95,k);}
        float cs=cos(rot),sn=sin(rot);vec2 q=mat2(cs,sn,-sn,cs)*(position.xy*vec2(1.,kd>1.5?.6:1.));vec4 mv=viewMatrix*vec4(p,1.);mv.xy+=q*s*2.;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying vec2 u;varying vec4 c;varying float kd;void main(){float d=length(u-.5)*2.;float f=kd>1.5?step(d,.95):exp(-d*d*5.)*smoothstep(1.,.7,d);gl_FragColor=c*f;}` }));
  pm.frustumCulled = false; pm.renderOrder = 7; fx.group.add(pm);
  // --- rain ---------------------------------------------------------------------------------
  const rp = []; for (let i = 0; i < 9000; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 1.02; rp.push(Math.cos(a) * d * A, r() * 60, Math.sin(a) * d * B, r()); }
  const rg = quad(); rg.setAttribute('aP', new THREE.InstancedBufferAttribute(new Float32Array(rp), 4)); rg.instanceCount = rp.length / 4;
  fx.rain = { value: 0 };
  const rm = new THREE.Mesh(rg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...U, uLit: fx.lit, uRain: fx.rain }, vertexShader: `attribute vec4 aP;varying vec2 u;varying float a;uniform float uTime,uRain;void main(){u=position.xy+.5;vec3 p=aP.xyz;float v=34.+aP.w*12.;p.y=mod(p.y-uTime*v,58.);p.x-=(58.-p.y)*.07;a=step(aP.w,uRain)*smoothstep(420.,60.,length(cameraPosition-p))*smoothstep(58.,48.,p.y);vec4 m0=viewMatrix*vec4(p,1.),m1=viewMatrix*vec4(p+vec3(-.2,2.7,0.)*(-1.),1.);vec2 dir=normalize(m0.xy-m1.xy+1e-5);vec4 mv=mix(m1,m0,position.y+.5);mv.xy+=vec2(dir.y,-dir.x)*position.x*.075;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying vec2 u;varying float a;uniform vec3 uLit;void main(){gl_FragColor=vec4(uLit*1.9+.2,a*.8*clamp(1.-abs(u.x-.5)*2.,0.,1.)*clamp(u.y,0.,1.));}` }));
  rm.frustumCulled = false; rm.renderOrder = 8; rm.visible = false; fx.group.add(rm); fx.rainMesh = rm;
  // --- falling water -------------------------------------------------------------------------
  const fall = (pts, w0, w1) => { // ribbon along pts
    const n = pts.length, P = [], UVs = [], I = []; const cv = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), m = 28, seg = 10; for (let i = 0; i <= m; i++) { const c = cv.getPoint(i / m), w = lerp(w0, w1, i / m); for (let k = 0; k <= seg; k++) { const u = k / seg - 0.5; P.push(c.x + u * 2 * w, c.y + (0.25 - u * u) * 0.5, c.z + (0.25 - u * u) * 1.0); UVs.push(k / seg, i / m); } } for (let i = 0; i < m; i++) for (let k = 0; k < seg; k++) { const a = i * (seg + 1) + k; I.push(a, a + seg + 1, a + 1, a + 1, a + seg + 1, a + seg + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UVs, 2)); g.setIndex(I);
    const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { ...U, uLit: fx.lit, len: { value: cv.getLength() } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform vec3 uLit;uniform float uTime,len,uNight;${GLSL_COMMON}void main(){float y=u.y*len*.35;float n=fbm2(vec2(u.x*9.,y-uTime*2.4))*.6+vn(vec2(u.x*26.,y*2.4-uTime*5.))*.4;float e=smoothstep(0.,.12+.1*n,min(u.x,1.-u.x));vec3 c=mix(vec3(.24,.48,.43),vec3(.95,.99,1.),smoothstep(.3,.68,n));gl_FragColor=vec4(c*(uLit*.95+.03),e*(.55+.45*n));}` }));
    mesh.renderOrder = 2; mesh.layers.enable(1); fx.group.add(mesh); return mesh; };
  fall([[5.5, 13.6, -80.5], [5.5, 13.5, -77.6], [5.5, 12.4, -76.2], [5.5, 7, -75.2], [5.5, 0, -74.6]], 2.1, 2.9);
  const z0 = ellipseZ(SPOUT.x); fall([[SPOUT.x, 0.02, z0 - 1.2], [SPOUT.x, -0.25, z0 + 2], [SPOUT.x, -0.6, z0 + 6], [SPOUT.x, -1.1, z0 + 9.6], [SPOUT.x, -2.4, z0 + 11.6], [SPOUT.x, TABLE_Y + 5.8, z0 + 12.6]], 3.8, 1.9);
  W.river.stampFoam(5.5, -73, 5, 1); W.river.stampFoam(5.5, -69, 6, 0.6); W.river.stampFoam(SPOUT.x, z0 - 2, 5, 0.7);
  return fx;
}
