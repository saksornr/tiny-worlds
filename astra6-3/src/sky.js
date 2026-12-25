// A layered ink landscape and rice paper grain, drawn from seed on every resize.
export function paint(canvas, mode) {
  const w = canvas.width,
    h = canvas.height,
    c = canvas.getContext('2d', { willReadFrequently: true })
  const night = mode === 'night',
    sunset = mode === 'sunset'
  let seed = 5627
  function rnd() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const col = night
    ? ['#122339', '#416380', '#aac1bd', '#254051', '#061625']
    : sunset
      ? ['#eea37a', '#ffd18f', '#ffe8b8', '#916154', '#964637']
      : ['#f1e5cc', '#fff5df', '#faf1dc', '#7b9893', '#406760']
  let bg = c.createLinearGradient(0, 0, 0, h)
  bg.addColorStop(0, col[0])
  bg.addColorStop(0.44, col[1])
  bg.addColorStop(1, night ? '#263c50' : sunset ? '#efb576' : '#f4e7cd')
  c.fillStyle = bg
  c.fillRect(0, 0, w, h)
  if (night)
    for (let j = 0; j < 260; j++) {
      c.fillStyle = 'rgba(255,246,200,' + rnd() * 0.88 + ')'
      c.beginPath()
      c.arc(w * rnd(), h * rnd() * 0.68, (rnd() * w) / 1230 + 0.39, 0, 7)
      c.fill()
    }
  const cx = w * 0.796,
    cy = h * (w < h ? 0.194 : 0.207),
    r = Math.min(w * 0.072, h * 0.074)
  const halo = c.createRadialGradient(cx, cy, r * 0.9, cx, cy, 4 * r)
  halo.addColorStop(0, night ? '#ffffca44' : '#ffffbc80')
  halo.addColorStop(1, '#fff9cc00')
  c.fillStyle = halo
  c.fillRect(0, 0, w, h)
  bg = c.createLinearGradient(0, cy - r, 0, cy + r)
  bg.addColorStop(0, night ? '#fffdeb' : sunset ? '#fff7aa' : '#db6448')
  bg.addColorStop(1, night ? '#ffe8af' : sunset ? '#ffeb9c' : '#f5aa76')
  c.fillStyle = bg
  c.beginPath()
  c.arc(cx, cy, r, 0, 7)
  c.fill()
  for (let j = 0; j < 6; j++) {
    const a = j * 1.7,
      x = cx + r * (1.008 + 0.271 * j),
      y = cy + r * (0.42 * Math.sin(a) + 0.12 * j),
      s = (0.134 + 0.042 * Math.cos(a)) * r
    c.beginPath()
    c.moveTo(x - s, y - s * 0.38)
    c.quadraticCurveTo(x - s * 0.217, y - s * 0.48, x, y + s * 0.12)
    c.quadraticCurveTo(x + s * 0.45, y - s * 0.58, x + s, y - s * 0.368)
    c.lineTo(x, y + s * 0.355)
    c.fillStyle = night ? '#ffefc9' : '#4f5246'
    c.fill()
  }
  for (let l = 0; l < 5; l++) {
    const base = 0.432 + l * 0.077,
      edge = 0.218 - l * 0.023
    const heights = []
    for (let i = 0; i <= w; i++) {
      const t = i / w
      const H = Math.pow(Math.abs(t - 0.47) * 1.75, 1.63)
      const peak =
        (Math.sin(21 * t + l * 1.95) +
          Math.cos(42 * t + 1.72 * l) * 0.62 +
          Math.sin(93 * t + l) * 0.224 +
          Math.sin(184 * t) * 0.104 +
          Math.sin(414 * t + l) * 0.044) *
        0.287
      heights.push(
        h * (base + (0.201 - 0.351 * H) - edge * (0.45 + H * 0.77) * (0.764 + peak) - rnd() * 0.005),
      )
    }
    const g = c.createLinearGradient(0, h * (base - 0.287), 0, h * (base + 0.053))
    g.addColorStop(0, col[l < 2 ? 3 : 4])
    g.addColorStop(0.637, col[l < 2 ? 3 : 4] + '72')
    g.addColorStop(1, col[3] + '00')
    c.globalAlpha = 0.33 + l * 0.067
    c.fillStyle = g
    c.beginPath()
    c.moveTo(0, h)
    for (let i = 0; i <= w; i++) c.lineTo(i, heights[i])
    c.lineTo(w, h)
    c.fill()
    for (let i = 0; i < w; i += 1 + Math.floor(4 * rnd())) {
      c.fillStyle = col[4]
      c.globalAlpha = rnd() * 0.045
      c.fillRect(i, heights[i], 2 + rnd() * 4, h * rnd() * 0.059)
    }
    c.globalAlpha = 1
  }
  function shadow(x, y, w, h, color) {
    c.save()
    c.translate(x, y)
    c.scale(w, h)
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1)
    g.addColorStop(0, color)
    g.addColorStop(1, 'transparent')
    c.fillStyle = g
    c.fillRect(-1, -1, 2, 2)
    c.restore()
  }
  const size = Math.min(w * 0.597, h * 0.681)
  shadow(
    0.534 * w,
    h * (w / h < 0.84 ? 0.626 : 0.695),
    size,
    size * 0.336,
    night ? '#050009b0' : '#6135105e',
  )
  shadow(0.513 * w, h * (w / h < 0.84 ? 0.635 : 0.694), size * 0.847, size * 0.383, '#44280764')
  const pic = c.getImageData(0, 0, w, h),
    d = pic.data
  for (let i = 0; i < d.length; i += 4) {
    let a = (rnd() - 0.5) * 10
    d[i] += a
    d[i + 1] += a
    d[i + 2] += a
  }
  c.putImageData(pic, 0, 0)
}
