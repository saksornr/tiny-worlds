// Everything on the page comes from models.json. The address holds the state:
//   #            every model        #previews      2 × 3 previews
//   #opus5-6     one world          #opus5-6+iceman  two worlds side by side
//   #usa, #china                    the city prompts     #usa/previews  their previews
const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const grid = $('#grid'), stage = $('#stage'), crumb = $('#crumb');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const phone = matchMedia('(max-width: 760px)');
const posterSizes = '(max-width: 760px) calc(100vw - 20px), calc((100vw - 56px) / 3)';
const posterBase = m => m.poster.replace(/\.[^.]+$/, '');
const SETS = {
  garden: { title: 'The Miniature Chinese World', prompt: 'prompt.txt', about: () => `${models.length} AI models got the same prompt. ${open.length} built a world you can explore.` },
  china: { title: 'The Miniature Chinese City', prompt: 'prompt-china.txt', about: () => `${models.length} AI models each chose a city in China and built it.` },
  usa: { title: 'The Miniature American City', prompt: 'prompt-usa.txt', about: () => `${models.length} AI models each chose a city in the USA and built it.` },
};
const setOf = m => m.set ?? 'garden';
const prefetched = new Set();
let paperTimer, preloadTimer, timer, readyTimer, readyRaf, readyWin, awake, awakeCell, wakeToken = 0, hoverTarget = null, observer;
let zooming = false, started = false;
let all = [], models = [], byId = {}, open = [], set, last, picked, choosing = false, side = 0, state = { level: 'index', ids: [], set: 'garden' };

const plate = m => el('span', { className: 'plate' }, mark(m));
const fmtTokens = n => n >= 1e6 ? `${+(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M tok` : n >= 1e3 ? `${Math.round(n / 1e3)}K tok` : `${n} tok`;
const facts = m => [m.minutes ? `${m.minutes} min` : 'Time not recorded', m.via && `with ${m.via}`].filter(Boolean).join(m.minutes ? ' ' : ', ');
const allFacts = m => [m.city, facts(m), m.effort && `${m.effort} effort`, m.tokens && fmtTokens(m.tokens)].filter(Boolean).join(', ');
const mark = m => m.logo
  ? el('span', { className: 'mark' }, el('img', { src: `gallery/logos/${m.logo}.svg`, alt: '' }))
  : el('span', { className: 'mark seal', ariaHidden: 'true', textContent: m.seal ?? m.name[0] });

try {
  const r = await fetch('models.json', { cache: 'no-cache' });
  if (!r.ok) throw new Error(r.status);
  all = (await r.json()).models.sort((a, b) => !a.src - !b.src);
  byId = Object.fromEntries(all.map(m => [m.id, m]));
  listen();
  state = read(); draw();
  addEventListener('hashchange', () => go(read()));
} catch (e) {
  console.error(e);
  $('#problem').hidden = false;
  $('#problem').textContent = location.protocol === 'file:'
    ? 'This page has to be served over HTTP. Run “python3 -m http.server 8000” in this folder, then open http://127.0.0.1:8000.'
    : 'The model list (models.json) could not be loaded. Check that it exists and is valid JSON, then reload.';
}

// Each prompt has its own set of models, and the page shows one set at a time.
function use(next) {
  if (next === set) return;
  set = next;
  models = all.filter(m => setOf(m) === set);
  open = models.filter(m => m.src);
  last = open[0]?.id;
  document.body.dataset.set = set;
  observer?.disconnect();
  grid.replaceChildren();
  build();
  $('h1 a').textContent = SETS[set].title; $('h1 a').href = '#' + home();
  $('#about').textContent = SETS[set].about();
  for (const b of $('#sets').children) b.dataset.set === set ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
}
function home(s = set) { return s === 'garden' ? '' : s; }
function wall(s = set) { return s === 'garden' ? 'previews' : `${s}/previews`; }
// Inside a world, the switch opens the same model's world for the other prompt when there is one.
$('#sets').onclick = e => {
  const to = e.target.closest('button')?.dataset.set;
  if (!to || to === set || !all.length) return;
  const twins = state.ids.map(id => all.find(m => m.src && setOf(m) === to && m.name === byId[id].name)?.id);
  visit(twins.length && twins.every(Boolean) ? twins.join('+') : state.level === 'index' ? home(to) : wall(to));
};

function build() {
  for (const m of models) {
    const view = el('div', { className: 'view' });
    const icon = el('span', { className: 'icon' }, plate(m));
    if (m.poster) {
      const tiny = el('img', { className: 'tiny', src: `${posterBase(m)}-icon.webp`, alt: '', width: 192, height: 192, decoding: 'async' });
      tiny.onerror = () => tiny.remove();
      icon.prepend(tiny);
    }
    const label = el('div', { className: 'label' }, icon,
      el('span', {}, el('strong', { textContent: m.name }), ...(m.city ? [el('span', { className: 'city', textContent: m.city })] : []), el('small', { textContent: m.src ? [m.city, facts(m)].filter(Boolean).join(', ') : 'No world' })));
    const button = el('button', { className: 'open', type: 'button', ariaLabel: m.src ? [m.name, m.city].filter(Boolean).join(', ') : `${m.name}, no finished world` });
    const cell = el('li', { className: m.src ? 'cell' : 'cell off' }, view, label, button);
    cell.dataset.id = m.id;
    if (m.blur) cell.style.setProperty('--blur', `url("${m.blur}")`);
    button.onclick = () => {
      if (state.level === 'index') { last = m.id; choosing = false; preloadWallWindow(m.id); return visit(wall()); }
      if (!m.src) return;
      if (choosing) return choose(m.id);
      visit(m.id);
    };
    button.onfocus = () => {
      if (state.level === 'wall' && m.src) prefetchWorld(m);
    };
    if (m.src) {
      const add = el('button', { className: 'add', type: 'button', textContent: 'Compare', ariaLabel: `Compare ${m.name}`, ariaPressed: 'false' });
      add.onclick = () => choose(m.id);
      cell.append(add);
      cell.onpointerenter = e => {
        if (e.pointerType !== 'mouse') return;
        if (state.level === 'index') {
          paper(m, 180);
          clearTimeout(preloadTimer);
          preloadTimer = setTimeout(() => { if (state.level === 'index') preloadWallWindow(m.id); }, 180);
        } else if (state.level === 'wall') {
          hoverTarget = { cell, m };
          prefetchWorld(m);
          wake(cell, m);
        }
      };
      cell.onpointerleave = () => {
        if (hoverTarget?.cell === cell) hoverTarget = null;
        clearTimeout(preloadTimer);
        sleep();
      };
      cell.onpointerdown = () => {
        if (state.level === 'index') preloadWallWindow(m.id);
        else if (state.level === 'wall') prefetchWorld(m);
      };
    }
    grid.append(cell);
  }
  const lost = models.filter(m => !m.src);
  if (lost.length) grid.append(el('li', { className: 'lost' },
    el('h2', { textContent: `${lost.length} didn’t finish` }),
    el('ul', {}, ...lost.map(m => el('li', {}, plate(m), el('span', {}, el('strong', { textContent: m.name }), el('small', { textContent: m.note ?? 'No finished world' })))))));
}

function listen() {
  const previewsBtn = $('#zoom [data-zoom="wall"]');
  if (previewsBtn) {
    const warm = () => { if (state.level === 'index') preloadWallWindow(last); };
    previewsBtn.addEventListener('pointerenter', warm);
    previewsBtn.addEventListener('pointerdown', warm);
    previewsBtn.addEventListener('focus', warm);
  }
  addEventListener('resize', fit);
  document.addEventListener('visibilitychange', () => { if (document.hidden) sleep(); });
}

function posterPicture(m, { eager = false, small = false, className = 'shot' } = {}) {
  const base = posterBase(m);
  const srcset = ext => small
    ? `${base}-480.${ext}`
    : `${base}-480.${ext} 480w, ${base}-960.${ext} 960w, ${base}-1280.${ext} 1280w`;
  const img = el('img', {
    className,
    src: small ? `${base}-480.webp` : `${base}-960.webp`,
    srcset: srcset('webp'),
    alt: '',
    decoding: 'async',
    loading: eager ? 'eager' : 'lazy',
  });
  if (!small) img.sizes = posterSizes;
  if (eager) img.fetchPriority = 'high';
  return el('picture', {},
    el('source', { type: 'image/avif', srcset: srcset('avif'), ...(small ? {} : { sizes: posterSizes }) }),
    el('source', { type: 'image/webp', srcset: srcset('webp'), ...(small ? {} : { sizes: posterSizes }) }),
    img,
  );
}

function mountCardPoster(cell, m, eager = false) {
  if (!m?.poster || cell.dataset.poster) return;
  cell.dataset.poster = '1';
  const pic = posterPicture(m, { eager });
  const img = pic.querySelector('img');
  const done = () => img.classList.add('loaded');
  if (img.complete && img.naturalWidth) done();
  else {
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', () => { delete cell.dataset.poster; pic.remove(); }, { once: true });
  }
  cell.querySelector('.view').prepend(pic);
}

// Preload the visible 2×3 window of posters around focusId when the user signals intent.
function preloadWallWindow(focusId) {
  if (!models.length || navigator.connection?.saveData) return;
  const at = Math.max(0, models.findIndex(m => m.id === focusId));
  const start = Math.max(0, Math.min(open.length - 6, Math.floor(at / 3) * 3));
  for (let i = start; i < Math.min(models.length, start + 6); i++) {
    const m = models[i], cell = grid.children[i];
    if (cell && m?.poster) mountCardPoster(cell, m, true);
  }
}

function hydrateWall(focusId) {
  preloadWallWindow(focusId);
  if (!('IntersectionObserver' in window)) {
    for (let i = 0; i < models.length; i++) mountCardPoster(grid.children[i], models[i], false);
    return;
  }
  observer ??= new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const cell = e.target;
      observer.unobserve(cell);
      mountCardPoster(cell, byId[cell.dataset.id], false);
    }
  }, { rootMargin: '400px 0px' });
  for (let i = 0; i < models.length; i++) {
    const cell = grid.children[i];
    if (!cell.dataset.poster && models[i]?.poster) observer.observe(cell);
  }
}

function prefetchWorld(m) {
  if (!m?.src || prefetched.has(m.id) || navigator.connection?.saveData || zooming) return;
  prefetched.add(m.id);
  document.head.append(el('link', { rel: 'prefetch', as: 'document', href: m.src }));
}

// Choose the column count that shows every model on one screen with the squarest cells.
function fit() {
  const w = innerWidth, h = innerHeight - $('#bar').offsetHeight - (phone.matches ? 86 : 14), n = models.length;
  let best;
  for (let c = 2; c <= Math.max(2, Math.floor(w / (w < 600 ? 92 : 118))); c++) {
    const r = Math.ceil(n / c), ratio = (w / c) / Math.max(116, h / r);
    const score = Math.abs(Math.log(ratio / (w < 600 ? .75 : 1.15))) + (r * c - n) / n * 3 + (h / r < 116 ? 2 : 0);
    if (!best || score < best.score) best = { c, r, score };
  }
  grid.style.setProperty('--cols', best.c);
  grid.style.setProperty('--rows', best.r);
}

function read() {
  const h = decodeURIComponent(location.hash.slice(1));
  const [, city, previews] = h.match(/^(?:(usa|china)(?:\/|$))?(previews)?$/) ?? [];
  if (previews) return { level: 'wall', ids: [], set: city ?? 'garden' };
  // Only worlds built from the same prompt are compared.
  const ids = h.split('+').filter((id, i, a) => byId[id]?.src && setOf(byId[id]) === setOf(byId[a[0]] ?? byId[id])).slice(0, 2);
  return ids.length ? { level: ids.length > 1 ? 'pair' : 'world', ids, set: setOf(byId[ids[0]]) } : { level: 'index', ids: [], set: city ?? 'garden' };
}
const visit = hash => { location.hash = hash; };

function go(next) {
  sleep();
  // Swapping one side of a comparison must not restart the other, so nothing zooms.
  if (next.level === 'pair' && state.level === 'pair' && next.set === set) { state = next; return draw(); }
  if (next.level !== 'wall') hoverTarget = null;
  clearTimeout(preloadTimer);
  if (!document.startViewTransition || calm.matches || document.hidden) { state = next; return draw(); }
  tag();
  zooming = true;
  const t = document.startViewTransition(() => { state = next; draw(); tag(); });
  t.finished.finally(() => {
    zooming = false;
    document.querySelectorAll('.cell,.pane').forEach(n => { n.style.viewTransitionName = ''; });
    if (state.level === 'wall' && hoverTarget) wake(hoverTarget.cell, hoverTarget.m);
  });
}
// The same name on a cell and on the full world is what makes one zoom into the other.
function tag() {
  const shown = new Set();
  stage.querySelectorAll('.pane').forEach(p => { p.style.viewTransitionName = shown.has(p.dataset.id) ? '' : `m-${p.dataset.id}`; shown.add(p.dataset.id); });
  grid.querySelectorAll('.cell').forEach(c => { c.style.viewTransitionName = stage.hidden && c.offsetParent ? `m-${c.dataset.id}` : ''; });
}

function draw() {
  const { level, ids } = state, full = ids.length > 0;
  use(state.set);
  document.body.dataset.level = level;
  if (ids[0]) last = ids[0];
  if (level !== 'wall') { choosing = false; pick(null); } else pick(picked);
  grid.hidden = full; stage.hidden = !full;
  const now = [...stage.children];
  if (level === 'pair' && now.length === 2 && ids.some((id, i) => now[i].dataset.id === id)) {
    now.forEach((p, i) => {
      if (p.dataset.id !== ids[i]) { const fresh = pane(byId[ids[i]], i); p.replaceWith(fresh); fresh.querySelector('select').focus({ preventScroll: true }); }
      else for (const o of p.querySelector('select').options) o.disabled = o.value === ids[1 - i];
    });
  } else { side = 0; stage.replaceChildren(...ids.map((id, i) => pane(byId[id], i))); }
  $('h1').hidden = full; $('#about').hidden = level !== 'index';
  $('#say').textContent = started ? { index: 'All models', wall: 'Previews', world: full && byId[ids[0]].name, pair: full && ids.map(id => byId[id]?.name).join(' and ') }[level] : ''; crumb.hidden = !full;
  crumb.replaceChildren(...(full ? heading() : []));
  if (level === 'pair') show(side);
  document.title = (full ? ids.map(id => byId[id].name).join(' and ') + ' · ' : '') + SETS[set].title;
  paper(byId[last]);
  current();
  fit();
  if (level === 'wall') {
    hydrateWall(last);
    const cell = byId[last].src ? grid.querySelector(`[data-id="${CSS.escape(last)}"]`) : grid.querySelector('.lost');
    cell.scrollIntoView({ block: 'start', behavior: 'instant' });
    if (started) cell.querySelector('.open')?.focus({ preventScroll: true });
  } else {
    scrollTo({ top: 0, behavior: 'instant' });
    if (started && level === 'index') grid.querySelector(`[data-id="${CSS.escape(last)}"] .open`).focus({ preventScroll: true });
  }
  started = true;
}

function heading() {
  if (state.level === 'pair') return state.ids.map((id, i) => {   // phones show one side at a time
    const b = el('button', { type: 'button', className: 'side', textContent: byId[id].name });
    b.onclick = () => show(i); return b;
  });
  const m = byId[state.ids[0]], step = (d, path, label) => {
    const b = el('button', { type: 'button', className: 'step', ariaLabel: label });
    b.innerHTML = `<svg viewBox="0 0 18 18" aria-hidden="true"><path d="${path}"/></svg>`;
    b.onclick = () => shift(d); return b;
  };
  const name = el('select', { ariaLabel: 'Model' });
  for (const o of open) {
    name.append(el('option', { value: o.id, textContent: [o.name, o.city].filter(Boolean).join(', '), selected: o === m }));
    // Other versions of the open model sit right under it.
    if (o === m) for (const v of m.versions ?? []) if (v.src !== m.src) name.append(el('option', { value: v.src, textContent: `${m.name}, ${v.label.toLowerCase()}` }));
  }
  name.onchange = () => {
    if (byId[name.value] && name.value !== m.id) return visit(name.value);
    stage.querySelector('iframe').src = name.value === m.id ? m.src : name.value;
  };
  const out = [step(-1, 'M11 3.5L5.5 9l5.5 5.5', 'Previous model'), plate(m), el('span', { className: 'menu name' }, name)];
  out.push(step(1, 'M7 3.5L12.5 9 7 14.5', 'Next model'));
  return out;
}
function current() {
  const at = choosing ? 'pair' : state.level;
  for (const b of $('#zoom').children) b.dataset.zoom === at ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current');
}
// On a phone a comparison shows one world at a time. The second loads when first opened and both then keep running,
// so switching back never resets a view.
function show(i) {
  side = i;
  [...stage.children].forEach((p, j) => {
    p.classList.toggle('behind', j !== i);
    const f = p.querySelector('iframe');
    if (f.dataset.src && (j === i || !phone.matches)) { f.src = f.dataset.src; delete f.dataset.src; }
  });
  crumb.querySelectorAll('.side').forEach((b, j) => { b.ariaPressed = String(j === i); });
}
phone.addEventListener('change', () => { if (state.level === 'pair') show(side); });

// Wallpaper: the nearest world's tiny thumbnail, faded in once it has loaded.
function paper(m, wait = 0) {
  clearTimeout(paperTimer);
  if (!m?.poster) m = open[0];
  if (!m) return;
  paperTimer = setTimeout(async () => {
    const wall = $('#wall');
    if (wall.dataset.paper === m.id) return;
    wall.dataset.paper = m.id;
    const img = el('img', { src: `${posterBase(m)}-wall.webp`, alt: '' });
    try { await img.decode(); } catch { return; }
    if (wall.dataset.paper !== m.id) return;
    const before = [...wall.children];
    const soft = blurred(img);
    wall.append(soft); soft.offsetWidth; soft.classList.add('on');
    setTimeout(() => before.forEach(b => b.remove()), 1000);
  }, wait);
}

// Blur a thumbnail once instead of asking the browser to blur a full screen on every frame.
function blurred(img, w = 120, h = 75) {
  const c = el('canvas', { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high';
  x.drawImage(img, 0, 0, w, h);
  const px = x.getImageData(0, 0, w, h);
  let a = Float32Array.from(px.data), b = new Float32Array(a.length);
  const run = (n, m, step, line, r) => {   // box blur along one axis, edges clamped
    for (let j = 0; j < m; j++) for (let ch = 0; ch < 3; ch++) {
      const at = i => a[(j * line + Math.min(n - 1, Math.max(0, i)) * step) * 4 + ch];
      let sum = 0;
      for (let i = -r; i <= r; i++) sum += at(i);
      for (let i = 0; i < n; i++) { b[(j * line + i * step) * 4 + ch] = sum / (2 * r + 1); sum += at(i + r + 1) - at(i - r); }
    }
    [a, b] = [b, a];
  };
  for (let i = 0; i < 3; i++) { run(w, h, 1, w, 3); run(h, w, w, 1, 3); }
  for (let i = 0; i < a.length; i += 4) {
    const grey = a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11;
    for (let ch = 0; ch < 3; ch++) px.data[i + ch] = grey + (a[i + ch] - grey) * 1.8;
  }
  x.putImageData(px, 0, 0);
  return c;
}

// Real refraction at the rim of each floating control. Only Chromium can bend a backdrop with an
// SVG filter; other browsers keep the plain frosted glass from the stylesheet.
if (navigator.userAgentData?.brands.some(b => b.brand === 'Chromium') && !matchMedia('(prefers-reduced-transparency: reduce)').matches) {
  const watch = new ResizeObserver(list => list.forEach(e => bend(e.target)));
  for (const n of document.querySelectorAll('.lead,#zoom,#sets,#brief,#pick')) watch.observe(n);
}
function bend(node) {
  const w = node.offsetWidth, h = node.offsetHeight;
  if (!w || !h) return;
  const c = el('canvas', { width: w, height: h }), x = c.getContext('2d'), px = x.createImageData(w, h);
  const r = h / 2, rim = 15;
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) {
    const cx = Math.min(Math.max(i + .5, r), w - r), dx = i + .5 - cx, dy = j + .5 - r, d = Math.hypot(dx, dy) || 1;
    const t = Math.max(0, 1 - (r - d) / rim), push = Math.min(1, t) ** 2.2;   // 0 inside, 1 at the edge
    px.data[k] = 128 - dx / d * push * 127; px.data[k + 1] = 128 - dy / d * push * 127; px.data[k + 2] = 128; px.data[k + 3] = 255;
  }
  x.putImageData(px, 0, 0);
  const id = `lens-${node.id || 'lead'}`;
  document.getElementById(id)?.remove();
  $('#lenses').insertAdjacentHTML('beforeend', `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="44" xChannelSelector="R" yChannelSelector="G"/></filter>`);
  node.style.setProperty('--lens', `url(#${id})`);
  node.style.setProperty('--frost', '9px');
}

const shift = d => visit(open[(open.findIndex(m => m.id === state.ids[0]) + d + open.length) % open.length].id);

function pane(m, i) {
  const box = el('div', {});
  if (m.blur) box.style.setProperty('--blur', `url("${m.blur}")`);
  if (m.poster) box.append(posterPicture(m, { eager: true, small: true }));
  const f = frame(m, false, 0, null, state.level === 'pair' && i === 1 && phone.matches);
  f.allow = 'fullscreen; autoplay';
  box.append(f);
  const p = el('section', { className: 'pane', ariaLabel: m.name }, box);
  p.dataset.id = m.id;
  if (state.level === 'pair') {
    const s = el('select', { ariaLabel: i ? 'Second model' : 'First model' }, ...open.map(o => el('option', { value: o.id, textContent: o.name, selected: o === m, disabled: o.id === state.ids[1 - i] })));
    s.onchange = () => visit(state.ids.map((id, j) => j === i ? s.value : id).join('+'));
    p.prepend(el('header', {}, plate(m), el('span', { className: 'menu' }, s), el('small', { textContent: allFacts(m) }), el('a', { href: `#${m.id}`, textContent: 'Open', ariaLabel: `Open ${m.name}` })));
  }
  return p;
}

function frame(m, isPreview = true, token = 0, onReady, later = false) {
  const f = el('iframe', { title: `${m.name}’s miniature world` });
  if (later) f.dataset.src = m.src; else f.src = m.src;
  const reveal = () => {
    if ((isPreview && token !== wakeToken) || !f.isConnected || f.classList.contains('ready')) return;
    f.classList.add('ready');
    onReady?.();
  };
  f.addEventListener('load', () => {
    if (f.dataset.src) return;
    // Escape still steps back out after someone has clicked inside a world.
    try { f.contentWindow.addEventListener('keydown', e => { if (e.key === 'Escape' && !e.defaultPrevented) back(); }); } catch {}
    if (!isPreview) return waitForPaint(f, 0, false, 2, 0, reveal);
    if (token !== wakeToken || !f.isConnected) return;
    waitForPaint(f, token, true, 3, 200, reveal);
  });
  return f;
}

// Wait until a same-origin world has created its canvas and painted a few frames, without editing it.
function waitForPaint(f, token, isPreview, frames, settleMs, done) {
  const active = () => (!isPreview || token === wakeToken) && f.isConnected;
  let win, doc;
  try { win = f.contentWindow; doc = f.contentDocument; } catch { return done(); }
  if (!win || !doc) return done();

  const startTicks = () => {
    if (!active()) return;
    let left = frames;
    const tick = () => {
      if (!active()) return;
      if (--left > 0) {
        const id = win.requestAnimationFrame(tick);
        if (isPreview) { readyWin = win; readyRaf = id; }
      } else if (settleMs) {
        const tid = setTimeout(() => { if (active()) done(); }, settleMs);
        if (isPreview) readyTimer = tid;
      } else done();
    };
    const id = win.requestAnimationFrame(tick);
    if (isPreview) { readyWin = win; readyRaf = id; }
  };

  let polls = 0;
  const check = () => {
    if (!active()) return;
    const c = doc.querySelector('canvas');
    if (c && c.width > 100 && c.height > 100) return startTicks();
    if (++polls < 25) {
      const tid = setTimeout(check, 80);
      if (isPreview) readyTimer = tid;
    } else startTicks();
  };
  check();
}

// Resting the pointer on a preview runs that world in place, one at a time.
function wake(cell, m) {
  sleep();
  if (state.level !== 'wall' || calm.matches || navigator.connection?.saveData || document.hidden || zooming) return;
  const token = wakeToken;
  timer = setTimeout(() => {
    if (token !== wakeToken || zooming || state.level !== 'wall' || document.hidden) return;
    const view = cell.querySelector('.view');
    awakeCell = cell;
    awake = frame(m, true, token, () => {
      if (token === wakeToken && awakeCell === cell) cell.classList.add('live');
    });
    awake.tabIndex = -1; awake.inert = true;
    awake.style.setProperty('--s', Math.max(view.clientWidth / 1280, view.clientHeight / 800));
    view.append(awake);
  }, 600);
}
function sleep() {
  wakeToken++;
  clearTimeout(timer);
  clearTimeout(readyTimer);
  try { if (readyRaf != null) readyWin?.cancelAnimationFrame(readyRaf); } catch {}
  readyRaf = null; readyWin = null;
  awakeCell?.classList.remove('live');
  awakeCell = null;
  if (awake) {
    awake.src = 'about:blank';
    awake.remove();
    awake = null;
  }
}

// Comparing: pick one world, then another.
function choose(id) {
  if (picked && picked !== id) return visit(`${picked}+${id}`);
  choosing = picked !== id;
  pick(picked === id ? null : id);
}
function pick(id) {
  picked = id;
  $('#pick').hidden = !choosing;
  $('#pick span').textContent = id ? `Compare ${byId[id].name} with…` : 'Choose two worlds';
  document.body.classList.toggle('choosing', choosing);
  grid.querySelectorAll('.add').forEach(b => {
    const mine = b.parentNode.dataset.id === id;
    b.ariaPressed = String(mine);
    b.textContent = mine ? 'Chosen' : 'Compare';
  });
  current();
}
function stop() { choosing = false; pick(null); }
$('#pick button').onclick = () => stop();

function back() {
  if (choosing) return stop();
  if (state.ids.length) visit(wall()); else if (state.level === 'wall') visit(home());
}
$('#zoom').onclick = e => {
  const z = e.target.closest('button')?.dataset.zoom;
  if (!z || !models.length || (z === state.level && !choosing)) return;
  if (z === 'pair') {
    if (choosing) return;
    choosing = true; picked = state.level === 'world' ? last : null;
    return state.level === 'wall' ? pick(picked) : visit(wall());
  }
  if (z === 'index') return visit(home());
  if (z === 'wall') return state.level === 'wall' ? stop() : visit(wall());
  const a = byId[last]?.src ? last : open[0].id;
  visit(a);
};
addEventListener('keydown', e => {
  if (e.target.closest?.('select,dialog') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'Escape') back();
  else if (state.level === 'world' && e.key === 'ArrowLeft') shift(-1);
  else if (state.level === 'world' && e.key === 'ArrowRight') shift(1);
  else if (!state.ids.length && e.key.startsWith('Arrow')) {
    const cells = [...grid.querySelectorAll('.cell')].filter(c => c.offsetParent), at = cells.indexOf(document.activeElement?.closest('.cell'));
    if (at < 0) return;
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    const to = cells[at + { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key]];
    if (to) { e.preventDefault(); to.querySelector('.open').focus(); }
  }
});

const dialog = $('#prompt');
$('#brief').onclick = async () => {
  dialog.showModal();
  const pre = dialog.querySelector('pre'), file = SETS[set ?? 'garden'].prompt;
  if (pre.dataset.file === file) return;
  pre.textContent = '';
  try { const r = await fetch(file); if (!r.ok) throw 0; pre.textContent = await r.text(); pre.dataset.file = file; }
  catch { pre.textContent = `The prompt could not be loaded. It is stored in ${file}.`; }
};
$('#close').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
