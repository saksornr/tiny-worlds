import {
  T,
  world,
  lights,
  vec,
  box,
  stone,
  ball,
  cyl,
  rod,
  beam,
  shade,
  glow,
  bulb,
  quad,
  slab,
  rounded,
  footprint,
  rnd,
  pick,
  tint,
  sin,
  cos,
  max,
  pi,
  metal,
  ink,
  gold,
  sign,
} from './kit.js'

export const street = (x) =>
  4.48 - 0.004 * (x + 3) ** 2 - 0.044 * max(0, x - 5) ** 2 - 0.028 * max(0, -x - 15) ** 2
export const slope = (x) => Math.atan((street(x + 0.05) - street(x - 0.05)) * 10)
export const quay = 1.32,
  road = 1.255,
  hill = 5.5
const paving = 0xdac8aa,
  limestone = 0xa89579,
  wall = 0x8b806b
export const leaves = [
  0x3f7655, 0x417958, 0x527e42, 0x82a448, 0x97b43d, 0x617e3c, 0x72a14b, 0x267264, 0x368269,
]
const autumn = [0xec9e28, 0xffb936, 0xf47b24, 0xd64f21, 0xffcb43]
export function tree(x, y, z, h = 2, color = pick(rnd() < 0.18 ? autumn : leaves), slim = false) {
  const w = h * (slim ? 0.3 : rnd(0.51, 0.77)),
    dx = rnd(-0.08, 0.08) * w
  cyl(0x644636, x, y + h * 0.28, z, h * 0.072, h * 0.56)
  shade(x, y, z, w * 1.65, w * 1.35)
  if (slim) {
    ball(color, x, y + h * 0.6, z, w, h * 0.88, w)
    ball(tint(color, 1.1), x + dx, y + h * 0.81, z, w * 0.72, h * 0.64, w * 0.72)
  } else {
    for (let i = 0; i < 4; i++) {
      const a = i * 2.1,
        r = (i === 3 ? 0.05 : 0.27) * w,
        b = (i === 3 ? 0.86 : rnd(0.54, 0.72)) * h
      const x1 = x + r * cos(a),
        z1 = z + r * sin(a)
      if (i < 2) rod(0x684a32, [x, y + 0.3 * h, z], [x1, y + b, z1], h * 0.04)
      const d = w * rnd(0.64, 0.9)
      ball(tint(color, i === 3 ? 1.15 : rnd(0.7, 1.07)), x1, y + b, z1, d, d * rnd(0.87, 1.21), d, i * 0.67)
    }
  }
}
export function shrub(x, y, z, d = 0.68, c = pick(leaves)) {
  stone(c, x, y + 0.25 * d, z, d, d * 0.82, d * 0.97, rnd(0, 6))
}
export function lantern(x, y, z, w = 0.23) {
  cyl(0x95291b, x, y, z, w * 0.46, w * 1.35)
  bulb(pick([0xf3390c, 0xf54c12, 0xf1210a]), x, y, z, w, w * 1.1, w)
  cyl(gold, x, y - w * 0.63, z, w * 0.39, w * 0.17)
  cyl(0xe97c22, x, y - w * 0.92, z, w * 0.09, w * 0.48)
}
export function lamp(x, y, z, dir = -1) {
  cyl(metal, x, y + 0.68, z, 0.052, 1.36)
  cyl(ink, x, y + 0.16, z, 0.12, 0.32)
  beam(metal, [x, y + 1.27, z], [x, y + 1.55, z + 0.31 * dir], 0.052)
  box(ink, x, y + 1.55, z + 0.39 * dir, 0.18, 0.07, 0.35)
  glow(0xffce73, x, y + 1.5, z + 0.39 * dir, 0.15, 0.055, 0.29)
  shade(x, y, z, 0.47, 0.36)
}
export function railing(p, q, spacing = 0.62, h = 0.38, col = metal) {
  const v = vec(...p),
    u = vec(...q),
    n = Math.ceil(v.distanceTo(u) / spacing)
  for (let i = 0; i <= n; i++) {
    const { x, y, z } = v.clone().lerp(u, i / n)
    box(col, x, y + h * 0.5, z, 0.052, h, 0.052)
  }
  for (const dy of [h, h * 0.48]) beam(col, [p[0], p[1] + dy, p[2]], [q[0], q[1] + dy, q[2]], 0.043)
}
function river() {
  // A hand-cut outline, with a deeper blue enamel band exposed at the edges.
  slab(0x31515a, 0, -1.27, 0, 45.86, 0.69, 31.86, 4.1, 0x263f45)
  slab(0xeca455, 0, -1.17, 0, 46, 0.125, 32, 4.2, 0xffb958)
  slab(0x378b90, 0, -0.96, 0, 46, 0.215, 32, 4.2, 0x236471)
  slab(0x5fada1, 0, -0.041, 0, 46, 0.93, 32, 4.2, 0x309598)
  const line = rounded(0, 0, 46, 32, 4.2)
  const outline = new T.Shape(line.map(([x, z]) => new T.Vector2(x, -z)))
  const geometry = new T.ShapeGeometry(outline)
  geometry.rotateX(-pi / 2)
  const waterMat = new T.MeshLambertMaterial({ color: 0xffffff })
  const sample = { value: null },
    transform = { value: new T.Matrix4() }
  waterMat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, lights, { riverTexture: sample, transform })
    shader.vertexShader =
      'varying vec3 positionW;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n positionW = position;',
      )
    shader.fragmentShader =
      `
      uniform sampler2D riverTexture;
      uniform mat4 transform;
      uniform float time,night,heat;
      varying vec3 positionW;
      float hash(vec2 p) {
        vec3 p3=fract(p.xyx*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float noise(vec2 p) {
        vec2 i=floor(p), u=fract(p);
        u=u*u*(3.-2.*u);
        return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
      }
    ` +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      vec2 p=positionW.xz;
      float t=time*.62;
      float n=noise(p*vec2(1.15,7.)+vec2(t,-.4*t));
      float m=noise(p*vec2(.65,6.)-vec2(t,.5*t));
      float large=noise(p*vec2(.21,.55)-t*.09);
      vec3 sea=mix(vec3(.016,.265,.315),vec3(.094,.61,.53), .27+.5*large+.12*m+.1*n);
      sea=mix(sea,vec3(.05,.31,.32),heat*.48);
      vec2 coord=(transform*vec4(positionW,1.)).xy*.5+.5;
      vec3 refl=texture2D(riverTexture,coord+vec2((m-.5)*.010,(n+m-1.)*.017)).rgb;
      vec3 color=mix(sea*outgoingLight,refl,.29+night*.3+heat*.1);
      float glint=smoothstep(1.58,1.79,n+m);
      outgoingLight=color + (glint*(.65+heat*.3)+.032*smoothstep(.84,.92,n))*mix(vec3(.86,1.,1.),vec3(1.,.69,.35),heat)*(1.-night*.73);
      #include <opaque_fragment>
    `,
      )
  }
  const water = new T.Mesh(geometry, waterMat)
  water.layers.set(1)
  water.receiveShadow = true
  world.add(water)
  const rt = new T.WebGLRenderTarget(768, 512, { type: T.UnsignedByteType })
  sample.value = rt.texture
  const mirror = new T.OrthographicCamera()
  const clip = new T.Plane(vec(0, 1, 0), -0.025)
  const clear = new T.Color()
  return (renderer, camera) => {
    // The mirror only needs to be refreshed when the viewer or sky moves.
    mirror.copy(camera)
    mirror.position.y *= -1
    mirror.up.set(0, -1, 0)
    const v = camera.getWorldDirection(vec())
    v.y *= -1
    mirror.lookAt(mirror.position.clone().add(v))
    mirror.updateMatrixWorld()
    transform.value.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse)
    water.visible = false
    renderer.setRenderTarget(rt)
    clip.constant = -0.025
    renderer.clippingPlanes = [clip]
    renderer.getClearColor(clear)
    renderer.setClearColor(
      new T.Color(0xb6e5da)
        .lerp(new T.Color(0xfcbb81), lights.heat.value)
        .lerp(new T.Color(0x144469), lights.night.value),
      1,
    )
    renderer.render(world, mirror)
    renderer.setRenderTarget(null)
    renderer.setClearColor(clear, 0)
    clip.constant = 500
    water.visible = true
  }
}
function embankment() {
  const bank = []
  for (let x = -23; x <= 13; x += 0.5) bank.push([x, street(x) + 2])
  bank.push(
    [14.3, 1.7],
    [16, -0.3],
    [19, -1.3],
    [21, -3],
    [22.8, -6],
    [22.8, -12],
    [22, -14],
    [20, -15.7],
    [-19.4, -15.7],
    [-21.6, -14.6],
    [-23, -12],
  )
  footprint(paving, bank, quay, -0.02, wall)
  for (let x = -22.75; x < 13; x += 0.5) {
    const a = slope(x),
      z = street(x)
    // Curving lane, painted center dashes, kerbs, cap stones and brick revetments.
    const X = (t) => x + t,
      Z = (t) => street(x + t)
    const strip = (c, y, z1, z2) =>
      quad(
        c,
        [X(-0.25), y, Z(-0.25) + z1],
        [X(0.25), y, Z(0.25) + z1],
        [X(0.25), y, Z(0.25) + z2],
        [X(-0.25), y, Z(-0.25) + z2],
      )
    strip(0x526065, quay + 0.007, -1.08, 1.08)
    for (const s of [-1, 1]) {
      strip(0xf3e1b9, quay + 0.012, s * 0.965, s * 0.998)
      box(0xe9dbc2, x, quay + 0.04, z + s * 1.1, 0.508 / cos(a), 0.08, 0.114, -a)
    }
    if ((x + 0.75) % 1 === 0) box(0xffdd8f, x, quay + 0.019, z, 0.47, 0.017, 0.048, -a)
    box(0xd3c5aa, x, 1.265, z + 1.97, 0.508 / cos(a), 0.12, 0.19, -a)
    for (let i = 0; i < 3; i++)
      box(
        pick([0x998a74, 0xa89882, 0x8c7b60, 0xb5a48c]),
        x,
        0.36 * i + 0.63,
        z + 1.99,
        0.489 / cos(a),
        0.338,
        0.1,
        -a,
      )
    if ((x + 0.75) % 2 === 0) {
      box(0x8b8173, x, 0.74, z + 2.04, 0.24, 1.25, 0.23, -a)
      box(0xcab696, x, 1.28, z + 2.04, 0.3, 0.15, 0.28, -a)
      if (x < -13 || x > 6) shrub(x, 1.17, z + 2.12, 0.43)
    }
    if (x < 12.6 && (x + 0.75) % 1 === 0 && (x < -14.65 || x > -11.25))
      railing([x, quay, z + 1.91], [x + 1, quay, street(x + 1) + 1.91], 0.7, 0.31)
  }
  for (const x of [-18.2, -8.7, 1.5, 9.2]) {
    for (let i = -4; i <= 4; i++)
      box(0xf7f0cf, x, quay + 0.02, street(x) + i * 0.206, 0.54, 0.013, 0.107, -slope(x))
  }
  for (let x = -21; x < 13; x += 2.5) {
    lamp(x, quay, street(x) + 1.19)
    if (x > 10 || x < -8 || x === -6 || x === 4) {
      tree(x + 0.55, quay, street(x + 0.55) + 1.32, rnd(1.1, 1.84))
    } else {
      box(0x975833, x + 0.68, quay + 0.165, street(x + 0.68) + 1.72, 0.71, 0.084, 0.21, -slope(x))
      for (const dx of [0.43, 0.9]) box(metal, x + dx, quay + 0.09, street(x + dx) + 1.73, 0.056, 0.18, 0.18)
    }
  }
  for (let x = -22.6; x < 12.3; x += rnd(0.35, 0.82)) {
    if (x > -16 && x < 7) continue
    const z = street(x) + 2.12
    stone(
      pick([0x807865, 0x78806f, 0x58594a]),
      x,
      0.15,
      z,
      rnd(0.5, 1.22),
      rnd(0.45, 0.93),
      rnd(0.54, 1.1),
      rnd(0, pi),
      0.61,
    )
    if (rnd() < 0.55) shrub(x, 0.28, z, 0.6)
  }
}
function hills() {
  const crest = [
    [-22.8, -3.3],
    [-14, -3.7],
    [-10, -2.9],
    [-7, -1.5],
    [3, -1.4],
    [12, -3.5],
    [16, -4.6],
    [22.6, -6],
    [22.6, -11.9],
    [21.5, -14.2],
    [19, -15.5],
    [-18.9, -15.5],
    [-21.4, -14.2],
    [-22.8, -12.4],
  ]
  footprint(0xbeb298, crest, hill, 1.31, 0x746f58)
  for (let x = -22.4; x < 22.5; x += rnd(0.55, 1.25)) {
    let z = x < -10 ? -3.42 : x < 12 ? -2.24 : -3.8 - (x - 12) * 0.23
    if (x < -8 || x > 8) {
      const h = rnd(2.8, 4.52)
      stone(
        pick([0x73664e, 0x8a805c, 0x68735b, 0x9e8e69]),
        x,
        1.45 + h * 0.41,
        z,
        2.6,
        h,
        2.37,
        rnd(-0.3, 0.3),
        -0.12,
      )
      for (let j = 0; j < 4; j++) shrub(x + rnd(-0.5, 0.5), rnd(2, 4.82), z + 0.92, rnd(0.75, 1.55))
    }
  }
  for (let i = 0; i < 50; i++) {
    const x = rnd(-21.6, 22),
      z = rnd(-14.9, -13.77)
    tree(x, hill, z, rnd(1.4, 3.24), pick(leaves))
  }
  for (let i = 0; i < 28; i++) {
    const x = rnd(18.65, 21.75)
    tree(x, hill, rnd(-12.65, -6.6), rnd(1.6, 4))
  }
  for (let i = 0; i < 24; i++) {
    const x = rnd(-22, -18.9)
    tree(x, hill, rnd(-12.9, -4.8), rnd(1.9, 4.75))
  }
  for (let i = 0; i < 38; i++) {
    const x = rnd(-21.45, -10.1)
    tree(x, quay, rnd(-2.52, -0.81), rnd(1.8, 4.16))
  }
  // Secondary bank under the bridge, with a lantern pavilion.
  const point = [
    [13.5, 16],
    [13.7, 13.7],
    [14.25, 12.5],
    [16, 11.4],
    [18.8, 11.5],
    [21, 10],
    [23, 9.5],
    [23, 11.8],
    ...rounded(0, 0, 46, 32, 4.2).slice(1, 13),
  ]
  footprint(0x8f9f5c, point, 1.4, -0.02, 0x776956)
  for (let i = 0; i < 40; i++) {
    const a = rnd(0, 1.42),
      r = rnd(0.84, 1.08),
      x = 19.7 - 5.7 * cos(a) * r,
      z = 15.8 - 4.4 * sin(a) * r
    stone(pick([0xb6a88c, 0xa69677, 0x676953]), x, 0.36, z, 1.5, rnd(0.8, 2), 1.45, rnd(-0.9, 0.9), 0.4)
    shrub(x, 1.19, z, rnd(0.72, 1.16))
    if (i % 3 === 0) tree(x + 0.43, 1.32, z + 0.22, rnd(1.17, 2.66))
  }
  for (let i = 0; i < 16; i++) tree(rnd(19.8, 22.16), 1.36, rnd(10.6, 13.21), rnd(1.3, 3.59))
}
export function landscape() {
  const reflect = river()
  embankment()
  hills()
  displayCase()
  return reflect
}

// A walnut case with a brass and enamel maker's plate on the reverse.
function displayCase() {
  const brass = 0xdca358,
    walnut = 0x754637,
    dark = 0x412e27
  box(dark, 0, 3.39, -15.54, 37.95, 4.16, 0.183)
  for (let i = -37; i <= 37; i++) {
    const h = 3.86
    box(tint(walnut, 1.06 + 0.16 * sin(i * 3.7)), i * 0.5, 3.4, -15.64, 0.469, h, 0.094)
  }
  for (const y of [1.53, 5.24]) {
    box(dark, 0, y, -15.679, 37.7, 0.35, 0.2)
    box(brass, 0, y, -15.79, 37.72, 0.085, 0.065)
  }
  box(dark, 0, 3.39, -15.719, 13.83, 3.34, 0.247)
  box(brass, 0, 3.39, -15.855, 13.59, 3.16, 0.166)
  box(0x1e4240, 0, 3.39, -15.934, 13.35, 2.92, 0.134)
  sign('重庆', 4.56, 3.39, -16.011, 2.81, 1.76, '#994020', '#fff2c6', pi)
  sign('C H O N G Q I N G', -1.66, 3.81, -16.012, 8.58, 1.41, '#153130', '#ffe6a9', pi, false)
  sign('29°33′ N   106°33′ E', -1.66, 2.77, -16.012, 6.82, 0.78, '#153130', '#ffe6a9', pi, false)
  for (const dir of [-1, 1]) {
    for (let y of [2.27, 4.5]) cyl(brass, dir * 6.33, y, -16.01, 0.197, 0.083, 0.197, 0, pi / 2)
    for (let i = 0; i < 6; i++) {
      const x = dir * (8.34 + 1.798 * i),
        z = -15.73
      for (const a of [1, -1]) {
        beam(brass, [x, 4.15, z], [x + a * 0.71, 3.4, z], 0.065)
        beam(brass, [x, 2.65, z], [x + a * 0.71, 3.4, z], 0.065)
      }
      box(brass, x, 3.4, z, 0.45, 0.45, 0.072, 0, 0, pi / 4)
    }
    const x = dir === 1 ? 22.6 : -22.8,
      z = dir === 1 ? -9 : -7.82,
      length = dir === 1 ? 5.78 : 8.26
    box(walnut, x, 3.37, z, 0.121, 4.14, length)
    for (let i = 0; i < length * 2; i++)
      box(dark, x + 0.071 * dir, 3.38, z - length * 0.5 + 0.245 + i * 0.49, 0.069, 4.13, 0.05)
    for (const y of [1.58, 5.16]) {
      box(dark, x + 0.073 * dir, y, z, 0.115, 0.314, length)
      box(brass, x + 0.15 * dir, y, z, 0.051, 0.06, length)
    }
  }
}
