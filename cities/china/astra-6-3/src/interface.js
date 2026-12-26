const paths = {
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5M16.6 12a4.6 4.6 0 1 1-9.2 0 4.6 4.6 0 0 1 9.2 0',
  sunset: 'M2 17h20m-17 4h14M7 14a5 5 0 0 1 10 0M12 4v2m-8 1 2 2m12 0 2-2M1.5 13H4m16 0h2.5',
  moon: 'M20.9 14.2A9 9 0 0 1 9.8 3.1a9 9 0 1 0 11.1 11.1Z',
  pause: 'M8.5 6v12M15.5 6v12',
  play: 'M7 4.5v15L19 12Z',
  home: 'M4 9V5a1 1 0 0 1 1-1h4m6 0h4a1 1 0 0 1 1 1v4m0 6v4a1 1 0 0 1-1 1h-4m-6 0H5a1 1 0 0 1-1-1v-4M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14',
  left: 'm14 6-6 6 6 6',
  right: 'm10 6 6 6-6 6',
  up: 'm6 15 6-6 6 6',
  cube: 'M12 2 3 7v10l9 5 9-5V7Zm-9 5 9 5 9-5m-9 5v10m-4-17 8.6 4.5',
  pin: 'M19 10c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  orbit: 'm3 8 2 5-4 2m4-2c0-5 7-8 13-6 5 2 5 7 0 10-3 2-7 2-10 1m6-5a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
  scroll: 'M5.5 9a6.5 6.5 0 0 1 13 0v6a6.5 6.5 0 0 1-13 0ZM12 7v4',
  pan: 'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
}
export const byId = (id) => document.getElementById(id)
const icon = (name) =>
  `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="${name === 'pause' ? 3 : 1.85}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
export const views = [
  ['City overview', 0, 7.12, 0, -0.46, 0.467, 1],
  ['Hongyadong', -0.4, 5.72, -0.42, 0.24, 0.24, 2.84],
  ['Liziba Station', -13.79, 5.52, -0.1, -0.68, 0.26, 3.1],
  ['Qiansimen Bridge', 15, 7.34, 3.22, -1.08, 0.24, 1.92],
  ['Raffles City', 4, 12.63, -9.1, 0.72, 0.35, 1.69],
  ['Riverside walk', 0.8, 2.4, 5, -0.58, 0.215, 4.08],
  ['Hot pot on the pier', -12.2, 2.11, 6.29, 0.53, 0.297, 6.09],
]
export function interfaceSetup({ go, changeLight, zoom, pause }) {
  document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)))
  let selected = 0
  const menu = byId('stops'),
    place = byId('place')
  function menuOpen(open) {
    menu.hidden = !open
    place.setAttribute('aria-expanded', open)
  }
  const select = (i, move = true) => {
    selected = (i + views.length) % views.length
    byId('label').textContent = views[selected][0]
    Array.from(menu.children).forEach((el, i) => el.setAttribute('aria-current', i === selected))
    place.firstElementChild.innerHTML = icon(selected ? 'pin' : 'cube')
    menuOpen(false)
    if (move) go(views[selected])
  }
  views.forEach(([label], i) => {
    const btn = document.createElement('button')
    btn.innerHTML = icon(i ? 'pin' : 'cube') + label
    btn.onclick = () => select(i)
    menu.append(btn)
  })
  const toggle = () => {
    const paused = pause(),
      btn = byId('play')
    const label = paused ? 'Resume motion' : 'Pause motion'
    btn.innerHTML = icon(paused ? 'play' : 'pause')
    btn.setAttribute('aria-label', label)
    btn.title = label + ' (Space)'
  }
  byId('play').onclick = toggle
  const options = Array.from(byId('light').children)
  const light = (i) => {
    options.forEach((el, j) => el.setAttribute('aria-pressed', i === j))
    document.body.dataset.time = i
    changeLight(i)
  }
  options.forEach((el, i) => (el.onclick = () => light(i)))
  place.onclick = () => menuOpen(menu.hidden)
  byId('prev').onclick = () => select(selected - 1)
  byId('next').onclick = () => select(selected + 1)
  byId('in').onclick = () => zoom(1.36)
  byId('out').onclick = () => zoom(1 / 1.36)
  byId('compass').onclick = byId('home').onclick = () => select(0)
  addEventListener('pointerdown', (ev) => {
    if (!ev.target.closest('.dock')) menuOpen(false)
  })
  addEventListener('keydown', (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey) return
    if (e.key === 'Escape') menuOpen(false)
    if (e.key === 'ArrowLeft') select(selected - 1)
    if (e.key === 'ArrowRight') select(selected + 1)
    if (e.key.toLowerCase() === 'r') select(0)
    if (e.key === '=' || e.key === '+') zoom(1.36)
    if (e.key === '-') zoom(1 / 1.36)
    if (['1', '2', '3'].includes(e.key)) light(Number(e.key) - 1)
    if (e.key === ' ' && e.target.tagName !== 'BUTTON') {
      e.preventDefault()
      toggle()
    }
  })
  select(0, false)
}
