// The porcelain tray, its rosewood stand, and the scholar's table they rest on.
import * as THREE from 'three';
import { Builder, mix, col } from '../core/builder.js';
import { craft, U, NOISE } from '../core/materials.js';
import { TAU, lerp, rng } from '../core/util.js';
import { R, BED } from './layout.js';

export const TABLE_Y = -4.4;
const WOOD = { r: 0.38 };

export function buildTray() {
  // Porcelain body: painted in the shader with a key fret and breaking waves
  const y0 = -2.6, y1 = 0.42;
  const prof = [[0, BED - 0.02], [R - 1.2, BED - 0.02], [R - 0.25, BED + 0.35], [R, -0.35], [R + 0.02, y1 - 0.08], [R + 0.1, y1], [R + 0.42, y1 + 0.02], [R + 0.62, y1 - 0.1], [R + 0.6, y1 - 0.32], [R + 0.36, y1 - 0.5], [R + 0.18, -0.9], [R - 0.5, -1.9], [R - 1.6, y0 + 0.1], [R - 1.7, y0], [0, y0]];
  const pts = prof.reverse().map(([a, b]) => new THREE.Vector2(a, b)), g = new THREE.LatheGeometry(pts, 160); // outward normals need this direction
  const c = new Float32Array(g.attributes.position.count * 3).fill(0.86); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const m = craft({
    key: 'tray', plain: '.16,0.,0.,0.', noSnow: false, std: { side: THREE.DoubleSide },
    fragHead: `
      float fret(vec2 p){ // one cell of the key pattern, drawn on an 8 x 8 grid
        vec2 c = floor(fract(p)*8.); float x=c.x,y=c.y; float on=0.;
        on = max(on, step(y,.5)); on = max(on, step(x,.5)*step(y,6.5)); on = max(on, step(5.5,y)*step(y,6.5)*step(x,5.5));
        on = max(on, step(4.5,x)*step(x,5.5)*step(1.5,y)*step(y,6.5)); on = max(on, step(1.5,y)*step(y,2.5)*step(1.5,x)*step(x,5.5)); on = max(on, step(1.5,x)*step(x,2.5)*step(1.5,y)*step(y,4.5)); return on; }
      float waves(vec2 p){ // overlapping scales with concentric crests
        float v=0.; for(int k=0;k<2;k++){ float fk=float(k); vec2 q=p+vec2(.5*fk,.5*fk); vec2 f=vec2(fract(q.x)-.5, fract(q.y)); float d=length(f*vec2(1.,1.))*2.; if(d<1.) { v = smoothstep(.62,.95,sin(d*15.7)*.5+.5); v=max(v, smoothstep(.9,.97,d)); } } return v; }`,
    colour: `{ float ang = atan(vWP.z,vWP.x)/6.2831853+.5; float rr=length(vWP.xz); vec3 cob = mix(vec3(.012,.055,.30),vec3(.05,.18,.55), grain); float b=0.;
      diffuseColor.rgb = vec3(.80,.85,.86)*(.96+.05*grain);
      if(vWP.y>.1 && rr>${(R + 0.06).toFixed(2)}) { b = fret(vec2(ang*392., (vWP.y-.12)/.36))*step(vWP.y,.40)*step(.14,vWP.y)*step(${(R + 0.45).toFixed(2)},rr); b=max(b, smoothstep(.03,.0,abs(rr-${(R + 0.26).toFixed(2)}))); }
      else if(rr>${(R - 1.65).toFixed(2)} && vWP.y<.0 && vWN.y<.1) { float y=(vWP.y+2.5)/2.4; b = waves(vec2(ang*216., y*4.4))*smoothstep(.98,.9,y)*.9; b=max(b, smoothstep(.03,.01,abs(y-.96))); b=max(b, smoothstep(.02,.0,abs(y-.03))); }
      if(rr<${(R + 0.03).toFixed(2)} && vWP.y<.3) { float k=smoothstep(.3,.8,n3(vec3(ang*90.,vWP.y*3.,2.))); b=k*.25; }
      diffuseColor.rgb = mix(diffuseColor.rgb, cob, clamp(b,0.,1.)*.93);
      float gold = smoothstep(.05,.0,abs(rr-${(R + 0.6).toFixed(2)}))*step(.2,vWP.y)*step(vWP.y,.36); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.85,.52,.14), gold*.8); }`,
  });
  const tray = new THREE.Mesh(g, m); tray.receiveShadow = true; tray.castShadow = true;

  // Stand: an openwork ring on cabriole legs
  const b = new Builder(), wood = '#4b1f16', hi = '#6e3322';
  b.push(0, 0, 0);
  b.lathe([[R - 3.2, -2.6], [R - 1.3, -2.6], [R - 1.0, -2.75], [R - 1.0, -2.95], [R - 1.35, -3.1], [R - 3.2, -3.1]], 96, wood, WOOD);
  const n = 10; for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU, p = []; b.push(0, 0, 0, a);
    for (let k = 0; k <= 10; k++) { const t = k / 10; p.push(new THREE.Vector3(0, lerp(-2.95, TABLE_Y + 0.12, t), R - 1.35 + 0.7 * Math.sin(t * 5.4) * (0.4 + t * 0.7) + t * 0.5)); }
    b.tube(p, (t) => 0.5 - 0.22 * Math.sin(t * Math.PI) + (t > 0.85 ? 0.08 : 0), 9, (x, y, z, c) => c.copy(col(wood)).lerp(col(hi), 0.4), WOOD);
    b.pop();
    const m2 = 9; for (let k = 1; k < m2; k++) { const aa = a + (k / m2) * (TAU / n), h = 0.32 * Math.sin((k / m2) * Math.PI); b.push(0, 0, 0, aa); b.torus(0, -3.28 - 0.14 + h * 0.2, R - 1.25, 0.2, 0.05, hi, { ...WOOD, seg: 12 }); b.pop(); }
  }
  b.lathe([[R - 1.5, TABLE_Y + 0.02], [R - 0.2, TABLE_Y + 0.02], [R - 0.05, TABLE_Y + 0.18], [R - 0.3, TABLE_Y + 0.34], [R - 1.5, TABLE_Y + 0.34]], 96, wood, WOOD); b.pop();
  const stand = new THREE.Mesh(b.build(), craft({ noSnow: true, key: 'nosnow' })); stand.castShadow = stand.receiveShadow = true;
  return [tray, stand];
}

export function buildTable(mist) {
  // Rosewood, dissolving into painted mist at its edge
  const g = new THREE.CircleGeometry(150, 72).rotateX(-Math.PI / 2).translate(0, TABLE_Y, 0); const c = new Float32Array(g.attributes.position.count * 3).fill(1); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const m = craft({
    key: 'table', plain: '.34,0.,0.,0.', noSnow: true, uniforms: { uMist: mist }, fragHead: 'uniform vec3 uMist;', std: { transparent: false },
    colour: `{ vec2 q=vWP.xz; float plank=floor(q.y/11.); q.x+=plank*37.; float ring = n3(vec3(q.x*.05,q.y*.8,plank*3.))*8.+n3(vec3(q.x*.25,q.y*3.,plank))*1.6; float g1=.5+.5*sin(ring*6.); float fine=n3(vec3(q.x*.7,q.y*22.,1.));
      vec3 w = mix(vec3(.052,.018,.011),vec3(.20,.075,.036),g1*.55+fine*.38); float seam=smoothstep(.0,.09,abs(fract(q.y/11.)-.0)*11.)*smoothstep(.0,.09,(1.-fract(q.y/11.))*11.); diffuseColor.rgb = w*mix(.35,1.,seam); 
      float ao = smoothstep(${(R - 3).toFixed(1)},${(R + 9).toFixed(1)},length(vWP.xz)); diffuseColor.rgb *= .25+.75*ao; }`,
  });
  const base = m.onBeforeCompile; m.onBeforeCompile = (s) => { base(s); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `#include <opaque_fragment>\n gl_FragColor.rgb = mix(gl_FragColor.rgb, uMist, smoothstep(40.,88.,length(vWP.xz)));`); };
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; mesh.layers.set(2); mesh.name = 'table'; return mesh;
}

// Tools of the scholar's desk, giant beside the garden
export function buildDeskThings() {
  const b = new Builder(), Y = TABLE_Y, r = rng(9), CEL = { r: 0.14 };
  // Celadon teacup and saucer
  b.push(-36, Y, -20); b.lathe([[0, 0.02], [7.6, 0.25], [9.2, 1.1], [9.3, 1.3], [7.4, 0.75], [0, 0.55]], 56, '#a9cdb9', CEL);
  b.lathe([[2.9, 0.7], [3.0, 1.5], [5.0, 3.4], [6.1, 6.2], [6.45, 8.8], [6.3, 8.95], [6.1, 8.8], [5.6, 6.2], [4.4, 3.6], [0, 2.6]], 56, '#9cc7b1', CEL); b.cyl(0, 7.5, 0, 5.85, 5.75, 0.06, 40, '#8a5a1e', { r: 0.06 }); b.torus(0, 8.93, 0, 6.35, 0.1, '#d8a94a', { seg: 48, rx: Math.PI / 2, m: 0.8, r: 0.3 }); b.pop();
  // Brush on a porcelain mountain rest
  b.push(33, Y, -27, -0.5); for (const [x, h] of [[-4, 3.2], [-2, 4.6], [0, 6], [2, 4.4], [4, 3]]) b.ball(x, h * 0.35, 0, 1.6, h * 0.72, 1.35, mix('#dfe6e6', '#2a5b9a', 0.12), { ...CEL, seg: 16 }); b.pop();
  const p0 = new THREE.Vector3(18, Y + 1.0, -41), p1 = new THREE.Vector3(33.4, Y + 5.0, -27.4), dir = p1.clone().sub(p0).normalize(), at = (t) => p0.clone().addScaledVector(dir, t);
  b.tube([at(4), at(16), at(30), at(38)], 0.62, 12, '#6f4a24', { r: 0.35 }); b.tube([at(3.4), at(4.6)], 0.72, 12, '#1b1512', { r: 0.3 }); b.tube([at(-0.9), at(0.2), at(1.4), at(2.6), at(3.6)], (t) => 0.05 + 0.75 * Math.sin(Math.min(1, t * 1.25 + 0.02) * 1.75), 12, (x, y, z, c) => c.copy(col('#18130f')), { r: 0.8 }); b.tube([at(38), at(38.8)], 0.68, 12, '#d9a441', { r: 0.3, m: 0.8 });
  // Thread-bound books
  b.push(-29, Y, 27, 0.5); let y = 0; [['#23446b', 1.5, 0.05], ['#2d5a78', 1.2, -0.09], ['#7a2a1e', 1.3, 0.12]].forEach(([c, h, a]) => { b.push(0, y, 0, a); b.box(0, h / 2, 0, 15, h * 0.86, 10.5, '#e6d9bc', { r: 0.95 }); b.box(0, h * 0.04, 0, 15.3, h * 0.1, 10.8, c); b.box(0, h * 0.96, 0, 15.3, h * 0.1, 10.8, c); b.box(-7.2, h / 2, 0, 0.75, h, 10.8, c); for (let i = 0; i < 4; i++) b.box(-6.4, h * 1.01, -4 + i * 2.7, 1.9, 0.06, 0.1, '#efe6cf'); b.box(-3.2, h * 1.015, -2.8, 2, 0.05, 4.4, '#efe6cf'); b.pop(); y += h; }); b.pop();
  // Inkstone, ink stick, and a red jade seal
  b.push(37, Y, 5, 0.25); b.lathe([[0, 0], [6.4, 0], [6.8, 0.5], [6.8, 1.5], [6.4, 1.9], [5.6, 1.9], [5.3, 1.35], [0, 1.25]], 44, '#1f2123', { r: 0.5 }); b.cyl(0, 1.3, 1.2, 3.4, 3.4, 0.05, 32, '#050607', { r: 0.05 }); b.box(-7.8, 1.0, 5.6, 1.6, 1.0, 5.6, '#141214', { r: 0.35 }); b.box(-7.8, 1.53, 5.6, 0.7, 0.05, 3.2, '#d9a441', { r: 0.35, m: 0.8 }); b.pop();
  b.push(24, Y, 31, 0.6); b.box(0, 2.0, 0, 3.4, 4, 3.4, '#a5281c', { r: 0.16 }); b.ball(0, 4.5, 0.2, 1.4, 1.1, 1.5, '#b43324', { r: 0.16, seg: 16 }); b.ball(0, 5.5, 1.1, 0.7, 0.7, 0.8, '#b43324', { r: 0.16, seg: 12 }); b.pop();
  const m = new THREE.Mesh(b.build(), craft({ noSnow: true, key: 'nosnow' })); m.castShadow = m.receiveShadow = true; m.name = 'desk'; m.layers.set(2); m.layers.enable(3); return m;
}
