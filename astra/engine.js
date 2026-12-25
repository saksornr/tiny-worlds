"use strict";
const TAU = Math.PI * 2,
  sin = Math.sin,
  cos = Math.cos;
const add = (a, b) => a.map((v, i) => v + b[i]),
  sub = (a, b) => a.map((v, i) => v - b[i]),
  mul = (a, s) => a.map((v) => v * s);
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0),
  cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
const unit = (a) => mul(a, 1 / (Math.hypot(...a) || 1)),
  mix = (a, b, t) => a + (b - a) * t;
let seed = 21743;
function rand() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const colors = new Map();
function color(hex) {
  if (typeof hex !== "string") return hex;
  if (!colors.has(hex))
    colors.set(
      hex,
      [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255),
    );
  return colors.get(hex);
}
function shade(c, s) {
  return mul(color(c), s);
}
let mesh = [],
  state = [0, 0, 0, 1, 0],
  material = 0;
function place(p) {
  const [x, y, z, c, s] = state;
  return [x + c * p[0] + s * p[2], y + p[1], z - s * p[0] + c * p[2]];
}
function at(x, y, z, a, f) {
  const old = state,
    p = place([x, y, z]),
    c = cos(a),
    s = sin(a);
  state = [...p, old[3] * c - old[4] * s, old[4] * c + old[3] * s];
  f();
  state = old;
}
function tri(a, b, c, col) {
  const p = place(a),
    q = place(b),
    r = place(c),
    n = unit(cross(sub(q, p), sub(r, p))),
    k = color(col);
  for (const v of [p, q, r]) mesh.push(...v, ...n, ...k, material);
}
function quad(a, b, c, d, col) {
  tri(a, b, c, col);
  tri(a, c, d, col);
}
function block(x, y, z, w, h, d, col) {
  const a = x - w / 2,
    b = x + w / 2,
    c = z - d / 2,
    e = z + d / 2,
    f = y + h;
  quad([a, y, c], [b, y, c], [b, f, c], [a, f, c], col);
  quad([b, y, e], [a, y, e], [a, f, e], [b, f, e], col);
  quad([a, y, e], [a, y, c], [a, f, c], [a, f, e], col);
  quad([b, y, c], [b, y, e], [b, f, e], [b, f, c], col);
  quad([a, f, c], [a, f, e], [b, f, e], [b, f, c], col);
}
function beam(a, b, r, s, col, sides = 8) {
  const axis = unit(sub(b, a)),
    u = unit(cross(axis, Math.abs(axis[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])),
    v = cross(axis, u);
  let prev = add(mul(u, cos(0)), mul(v, sin(0)));
  for (let i = 1; i <= sides; i++) {
    const angle = (TAU * i) / sides,
      next = add(mul(u, cos(angle)), mul(v, sin(angle)));
    const p = add(a, mul(prev, r)),
      q = add(a, mul(next, r)),
      t = add(b, mul(next, s)),
      l = add(b, mul(prev, s));
    quad(p, q, t, l, col);
    tri(b, l, t, col);
    prev = next;
  }
}
function ball(x, y, z, rx, ry, rz, col, sides = 8, rings = 4) {
  function p(i, j) {
    const u = (TAU * i) / sides,
      v = Math.PI * (j / rings - 0.5);
    return [
      x + rx * cos(v) * cos(u),
      y + ry * sin(v),
      z + rz * cos(v) * sin(u),
    ];
  }
  for (let j = 0; j < rings; j++)
    for (let i = 0; i < sides; i++) {
      const a = p(i, j),
        b = p(i + 1, j),
        c = p(i + 1, j + 1),
        d = p(i, j + 1);
      if (j > 0) tri(a, c, b, col);
      if (j < rings - 1) tri(a, d, c, col);
    }
}
function ring(x, y, z, r, thick, col, segments = 24, aspect = 1) {
  for (let i = 0; i < segments; i++) {
    const a = (TAU * i) / segments,
      b = (TAU * (i + 1)) / segments;
    quad(
      [x + r * cos(a), y, z + r * aspect * sin(a)],
      [x + (r + thick) * cos(a), y, z + (r + thick) * aspect * sin(a)],
      [x + (r + thick) * cos(b), y, z + (r + thick) * aspect * sin(b)],
      [x + r * cos(b), y, z + r * aspect * sin(b)],
      col,
    );
  }
}
function look(eye, target) {
  const z = unit(sub(eye, target)),
    x = unit(cross([0, 1, 0], z)),
    y = cross(z, x);
  return [
    x[0],
    y[0],
    z[0],
    0,
    x[1],
    y[1],
    z[1],
    0,
    x[2],
    y[2],
    z[2],
    0,
    -dot(x, eye),
    -dot(y, eye),
    -dot(z, eye),
    1,
  ];
}
function ortho(w, h, n, f) {
  return [
    1 / w,
    0,
    0,
    0,
    0,
    1 / h,
    0,
    0,
    0,
    0,
    -2 / (f - n),
    0,
    0,
    0,
    -(f + n) / (f - n),
    1,
  ];
}
function matmul(a, b) {
  return Array.from({ length: 16 }, (_, i) =>
    [0, 1, 2, 3].reduce(
      (v, k) => v + a[(i % 4) + k * 4] * b[k + Math.floor(i / 4) * 4],
      0,
    ),
  );
}
function renderer(canvas) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: true });
  if (!gl)
    throw Error(
      "This garden needs WebGL. Enable hardware acceleration in your browser to enter.",
    );
  const vs =
    "attribute vec3 pos,normal,tint;attribute float kind; uniform mat4 vp, lightVP; varying vec3 p,n,c;varying float k; varying vec4 sc; void main(){p=pos;n=normal;c=tint;k=kind;sc=lightVP*vec4(p,1.);gl_Position=vp*vec4(p,1.);}";
  const fs = `precision highp float;uniform sampler2D depth;uniform float time,night,dusk;varying vec3 p,n,c;varying float k;varying vec4 sc;
float shadow(vec2 uv,float z){vec4 d=texture2D(depth,uv);return step(z,d.r+d.g/255.);}
void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 L=normalize(vec3(-22.,38.,17.));float diffuse=max(0.,dot(N,L));vec3 q=sc.xyz*.5+.5;float v=1.;
if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float b=.0009+.0018*(1.-abs(dot(N,L)));vec2 h=vec2(.00065,0.);v=.25*(shadow(q.xy+h.xy,q.z-b)+shadow(q.xy-h.xy,q.z-b)+shadow(q.xy+h.yx,q.z-b)+shadow(q.xy-h.yx,q.z-b));}
vec3 sun=mix(vec3(1.,.976,.89),vec3(1.12,.81,.61),dusk);vec3 C=c*(vec3(.64,.71,.70)+sun*(.28+.32*diffuse)*(.23+.77*v));
if(k>.5&&k<1.5){float wave=sin(p.z*12.+1.7*sin(p.x*3.+time*.8)+time*2.)+.58*sin(p.z*21.-p.x*1.9+time);float spec=smoothstep(1.39,1.56,wave);C=mix(C,vec3(.77,.91,.79),spec*.34);}
C=mix(C,C*vec3(.38,.46,.61)+vec3(.032,.05,.09),night);
float glow=0.;
vec3 h1=p-vec3(-5.15,2.6,-3.25),h2=p-vec3(6.8,2.1,4.6);
glow+=1.15*exp(-dot(h1,h1)*.19)+.80*exp(-dot(h2,h2)*.31);
vec3 h3=p-vec3(-2.43,2.05,1.87),h4=p-vec3(4.95,2.05,.96),h5=p-vec3(-5.60,2.05,2.69),h6=p-vec3(8.16,2.05,-2.59);
glow+=.9*(exp(-dot(h3,h3)*.72)+exp(-dot(h4,h4)*.72)+exp(-dot(h5,h5)*.72)+exp(-dot(h6,h6)*.72));
C+=glow*night*c*vec3(.84,.44,.13);
if(k>3.5) C=mix(C,vec3(.99,.70,.34),night*.68);

if(k>1.5&&k<2.5){C=mix(C,vec3(1.,.63,.24),night*.90+dusk*.10);}
if(k>2.5&&k<3.5){float edge=clamp(length(p.xz)/37.,0.,1.);C=mix(C,mix(vec3(.88,.87,.78),vec3(.15,.22,.29),night),edge*.65);}
gl_FragColor=vec4(C,1.);}`;
  const lightFS =
    "precision highp float;void main(){float z=gl_FragCoord.z;vec2 d=fract(z*vec2(1.,255.));d.x-=d.y/255.;gl_FragColor=vec4(d,0.,1.);}";
  function program(v, f) {
    const pg = gl.createProgram();
    for (const [ty, src] of [
      [gl.VERTEX_SHADER, v],
      [gl.FRAGMENT_SHADER, f],
    ]) {
      const s = gl.createShader(ty);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(pg, s);
    }
    gl.bindAttribLocation(pg, 0, "pos");
    gl.bindAttribLocation(pg, 1, "normal");
    gl.bindAttribLocation(pg, 2, "tint");
    gl.bindAttribLocation(pg, 3, "kind");
    gl.linkProgram(pg);
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(pg));
    return pg;
  }
  const scene = program(vs, fs),
    shadowPg = program(
      "attribute vec3 pos;uniform mat4 vp;void main(){gl_Position=vp*vec4(pos,1.);}",
      lightFS,
    );
  const lightVP = matmul(ortho(22, 22, 2, 90), look([-22, 38, 17], [0, 0, 0]));
  gl.enable(gl.DEPTH_TEST);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA,
    1024,
    1024,
    0,
    gl.RGBA,
    gl.UNSIGNED_BYTE,
    null,
  );
  for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST);
  const fb = gl.createFramebuffer(),
    rb = gl.createRenderbuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D,
    tex,
    0,
  );
  gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
  gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, 1024, 1024);
  gl.framebufferRenderbuffer(
    gl.FRAMEBUFFER,
    gl.DEPTH_ATTACHMENT,
    gl.RENDERBUFFER,
    rb,
  );
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
    throw Error("Unable to initialize the garden lighting.");
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  function upload(data, buffer = gl.createBuffer(), dynamic = false) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array(data),
      dynamic ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW,
    );
    return { buffer, count: data.length / 10 };
  }
  function draw(m, shadow) {
    gl.bindBuffer(gl.ARRAY_BUFFER, m.buffer);
    for (let i = 0; i < (shadow ? 1 : 4); i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, i === 3 ? 1 : 3, gl.FLOAT, false, 40, i * 12);
    }
    gl.drawArrays(gl.TRIANGLES, 0, m.count);
  }
  function matrix(pg, name, m) {
    gl.uniformMatrix4fv(gl.getUniformLocation(pg, name), false, m);
  }
  function bake(m) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.viewport(0, 0, 1024, 1024);
    gl.clearColor(1, 1, 1, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(shadowPg);
    matrix(shadowPg, "vp", lightVP);
    draw(m, true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  function render(vp, objects, t, night, dusk) {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(
      mix(0.87, 0.15, night),
      mix(0.87, 0.22, night),
      mix(0.78, 0.29, night),
      1,
    );
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(scene);
    matrix(scene, "vp", vp);
    matrix(scene, "lightVP", lightVP);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    for (const [k, v] of [
      ["time", t],
      ["night", night],
      ["dusk", dusk],
    ])
      gl.uniform1f(gl.getUniformLocation(scene, k), v);
    for (const o of objects) draw(o, false);
  }
  return { upload, bake, render };
}
