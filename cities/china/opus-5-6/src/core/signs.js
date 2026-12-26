// Plaques and shop signs. Characters are brushed onto one canvas atlas at load time.
import * as THREE from 'three';
import { patch, U } from './materials.js';

const FONT = '"Yuji Boku","LXGW WenKai TC","Noto Serif SC","Songti SC","Microsoft YaHei",serif';
export const CJK = '潮州廣濟橋門狀元皇命三錫四進士七俊世尚書理學儒宗吳楚重鎮木天人瑞賜錦光十相留聲開鎮國禪寺韓文公祠鳳凰塔臺上水竹下牛肉丸蠔烙鴨母捻春卷腐乳餅功夫茶單叢行潮繡雕手拉壺涼粿條腸粉糖葱薄滷鵝火鍋砂鍋粥陶瓷剪紙局藥房理髮照相館甘草果老香黃戲班英歌北閣佛燈奇觀凌霄登瀛得月朝仙乘駟飛躍涉川右通左達雲衢冰壺小蓬萊麟洲摘星波虹灩浥翠澄鑒升仰一江樓食客棧布莊米酒年吉祥如意福壽出入平安興順豐泰和合鮮果汁豆花麵';

export async function loadFonts() {
  if (!document.fonts) return;
  const jobs = [document.fonts.load('64px "Yuji Boku"', CJK), document.fonts.load('700 64px "LXGW WenKai TC"', CJK), document.fonts.load('64px "LXGW WenKai TC"', CJK)];
  await Promise.race([Promise.allSettled(jobs), new Promise((r) => setTimeout(r, 6000))]);
}

export class Signs {
  constructor() {
    this.SW = 4096; this.SH = 2048;
    this.cv = document.createElement('canvas');
    this.cv.width = this.SW; this.cv.height = this.SH;
    this.g = this.cv.getContext('2d');
    this.g.fillStyle = '#777'; this.g.fillRect(0, 0, this.SW, this.SH);
    this.x = 4; this.y = 4; this.row = 0;
    this.cache = new Map();
    this.P = []; this.N = []; this.T = []; this.G = []; this.I = [];
  }
  cell(text, { vertical = false, fg = '#e8c06a', bg = '#1d1a18', border = null, px = 60 } = {}) {
    const key = [text, vertical, fg, bg, border, px].join('|');
    let c = this.cache.get(key);
    if (c) return c;
    const n = text.length, pad = px * 0.24, w = Math.ceil((vertical ? px : px * n) + pad * 2), h = Math.ceil((vertical ? px * 1.02 * n : px) + pad * 2);
    if (this.x + w + 4 > this.SW) { this.x = 4; this.y += this.row + 6; this.row = 0; }
    if (this.y + h > this.SH) { console.warn('sign atlas full', text); return { u0: 0, v0: 0, u1: 0.001, v1: 0.001, a: w / h }; }
    const g = this.g, { x, y } = this;
    g.fillStyle = bg; g.fillRect(x - 2, y - 2, w + 4, h + 4);
    if (border) { g.strokeStyle = border; g.lineWidth = px * 0.06; g.strokeRect(x + px * 0.07, y + px * 0.07, w - px * 0.14, h - px * 0.14); }
    g.fillStyle = fg; g.font = `${px}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    [...text].forEach((ch, i) => { const cx = vertical ? x + w / 2 : x + pad + px * (i + 0.5), cy = vertical ? y + pad + px * 1.02 * (i + 0.5) : y + h / 2; g.fillText(ch, cx, cy + px * 0.03); });
    this.x += w + 6; this.row = Math.max(this.row, h);
    c = { u0: x / this.SW, v0: 1 - (y + h) / this.SH, u1: (x + w) / this.SW, v1: 1 - y / this.SH, a: w / h };
    this.cache.set(key, c);
    return c;
  }
  // Places a sign using the current transform of builder b. h is the height in world units.
  put(b, text, { x = 0, y = 0, z = 0, ry = 0, h = 0.6, glow = 0.5, both = false, ...style } = {}) {
    const c = this.cell(text, style), w = h * c.a;
    b.at(x, y, z, ry);
    const v = new THREE.Vector3(), nrm = new THREE.Vector3();
    for (const s of both ? [1, -1] : [1]) {
      const o = this.P.length / 3, zo = both ? 0.05 : 0;
      for (const [px, py, u, t] of [[-w / 2, -h / 2, c.u0, c.v0], [w / 2, -h / 2, c.u1, c.v0], [w / 2, h / 2, c.u1, c.v1], [-w / 2, h / 2, c.u0, c.v1]]) {
        v.set(px * s, py, zo * s).applyMatrix4(b.m); nrm.set(0, 0, s).applyMatrix3(b.nm).normalize();
        this.P.push(v.x, v.y, v.z); this.N.push(nrm.x, nrm.y, nrm.z); this.T.push(u, t); this.G.push(glow);
      }
      this.I.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
    b.pop();
    return w;
  }
  mesh() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.T, 2));
    g.setAttribute('aGlow', new THREE.Float32BufferAttribute(this.G, 1));
    g.setIndex(this.I);
    const tex = new THREE.CanvasTexture(this.cv);
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = patch(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }), {
      key: 'sign', grow: true, vertPars: 'attribute float aGlow; varying float vGl;', vert: 'vGl=aGlow;', fragPars: 'varying float vGl;',
      emissive: 'totalEmissiveRadiance+=diffuseColor.rgb*uNight*vGl*2.2;',
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.receiveShadow = true;
    mesh.layers.enable(1);
    return mesh;
  }
}
