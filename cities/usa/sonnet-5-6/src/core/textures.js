import * as THREE from 'three';

/*
 * Everything "textured" is painted here with the 2D canvas API at start-up —
 * there are no image files in this project.
 */
export function canvasTexture(w, h, draw, { srgb = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function softDot(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)', size = 64) {
  return canvasTexture(size, size, (g) => {
    const r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    r.addColorStop(0, inner);
    r.addColorStop(1, outer);
    g.fillStyle = r;
    g.fillRect(0, 0, size, size);
  });
}

export function puffTexture(rand) {
  return canvasTexture(256, 128, (g) => {
    for (let i = 0; i < 70; i++) {
      const x = 128 + (rand() - 0.5) * 170;
      const y = 66 + (rand() - 0.5) * 40;
      const r = 14 + rand() * 30;
      const grd = g.createRadialGradient(x, y, 0, x, y, r);
      grd.addColorStop(0, 'rgba(255,255,255,0.22)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
  });
}

export const SERIF = '"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "DejaVu Serif", serif';
export const SANS = '"Avenir Next", "Segoe UI", "Helvetica Neue", "DejaVu Sans", Arial, sans-serif';

/*
 * SignAtlas packs every painted sign into one canvas and one mesh.
 */
export class SignAtlas {
  constructor(size = 2048) {
    this.size = size;
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.canvas.height = size;
    this.g = this.canvas.getContext('2d');
    this.x = 2;
    this.y = 2;
    this.row = 0;
    this.pos = [];
    this.nor = [];
    this.uv = [];
    this.cache = new Map();
  }

  region(key, w, h, draw) {
    let r = this.cache.get(key);
    if (r) return r;
    if (this.x + w + 2 > this.size) {
      this.x = 2;
      this.y += this.row + 4;
      this.row = 0;
    }
    if (this.y + h > this.size) {
      console.warn('sign atlas full', key);
      return { u0: 0, v0: 0, u1: 0.01, v1: 0.01 };
    }
    const g = this.g;
    g.save();
    g.translate(this.x, this.y);
    g.beginPath();
    g.rect(0, 0, w, h);
    g.clip();
    draw(g, w, h);
    g.restore();
    const s = this.size;
    r = {
      u0: this.x / s, u1: (this.x + w) / s,
      v0: 1 - (this.y + h) / s, v1: 1 - this.y / s,
    };
    this.cache.set(key, r);
    this.x += w + 4;
    this.row = Math.max(this.row, h);
    return r;
  }

  /** Add a quad (world size w×h, centred at x,y,z, facing +z rotated by ry). */
  quad(region, x, y, z, w, h, ry = 0, matrix = null) {
    const c = Math.cos(ry), s = Math.sin(ry);
    const corner = (lx, ly) => {
      const v = new THREE.Vector3(x + lx * c, y + ly, z - lx * s);
      if (matrix) v.applyMatrix4(matrix);
      return v;
    };
    const a = corner(-w / 2, -h / 2), b = corner(w / 2, -h / 2);
    const d = corner(-w / 2, h / 2), e = corner(w / 2, h / 2);
    const n = new THREE.Vector3(s, 0, c);
    if (matrix) n.applyMatrix3(new THREE.Matrix3().getNormalMatrix(matrix)).normalize();
    const { u0, v0, u1, v1 } = region;
    for (const [p, u, v] of [[a, u0, v0], [b, u1, v0], [e, u1, v1], [a, u0, v0], [e, u1, v1], [d, u0, v1]]) {
      this.pos.push(p.x, p.y, p.z);
      this.nor.push(n.x, n.y, n.z);
      this.uv.push(u, v);
    }
  }

  /** A painted wooden sign board with one or more lines of text. */
  board(lines, { bg = '#f4ead2', fg = '#27343b', border = fg, w = 320, h = 80, font = SERIF, weight = '700' } = {}) {
    const list = Array.isArray(lines) ? lines : [lines];
    const key = `${list.join('|')}-${bg}-${fg}-${w}x${h}`;
    return this.region(key, w, h, (g) => {
      g.fillStyle = bg;
      g.fillRect(0, 0, w, h);
      g.strokeStyle = border;
      g.lineWidth = Math.max(3, h * 0.05);
      g.strokeRect(g.lineWidth, g.lineWidth, w - g.lineWidth * 2, h - g.lineWidth * 2);
      g.fillStyle = fg;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      const lh = (h * 0.84) / list.length;
      list.forEach((t, i) => {
        let px = lh * 0.86;
        g.font = `${weight} ${px}px ${font}`;
        const max = w * 0.88;
        const tw = g.measureText(t).width;
        if (tw > max) px *= max / tw;
        g.font = `${weight} ${px}px ${font}`;
        g.fillText(t, w / 2, h * 0.08 + lh * (i + 0.53));
      });
    });
  }

  build() {
    const tex = new THREE.CanvasTexture(this.canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    const mat = new THREE.MeshStandardMaterial({
      map: tex, roughness: 0.7, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0,
      alphaTest: 0.5,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    return mesh;
  }
}
