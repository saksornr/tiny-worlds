import { PLACES, RHYME } from './content.js';
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

export function buildUI(api) {
  const root = document.getElementById('ui'), ui = { root };
  // --- title ---
  const title = el('header', 'title', `<div class="zh" lang="zh-Hant">潮州</div><div class="t2"><h1>Chaozhou</h1><p>Guangdong, China. A city kept warm on a tea tray.</p></div>`);
  root.append(title);
  // --- places ---
  const nav = el('nav', 'places'); nav.setAttribute('aria-label', 'Places');
  const btns = {};
  PLACES.forEach((p) => { const b = el('button', '', `<span lang="zh-Hant">${p.zh}</span><em>${p.en}</em>`); b.type = 'button'; b.onclick = () => api.go(p.id); btns[p.id] = b; nav.append(b); });
  const home = el('button', 'home', `<span lang="zh-Hant">全景</span><em>Whole city</em>`); home.type = 'button'; home.onclick = () => api.home(); nav.prepend(home);
  root.append(nav);
  // --- card ---
  const card = el('section', 'card'); card.setAttribute('aria-live', 'polite'); root.append(card);
  let ct = 0;
  ui.card = (o, hold = 0) => {
    clearTimeout(ct);
    if (!o) { card.classList.remove('on'); return; }
    card.className = 'card on' + (o.kind ? ' ' + o.kind : '');
    card.innerHTML = `${o.zh ? `<div class="czh" lang="zh-Hant">${o.zh}</div>` : ''}<div class="cb"><h2>${o.en}</h2><p>${o.text}</p>${o.action ? `<button type="button" class="act">${o.action}</button>` : ''}</div><button type="button" class="x" aria-label="Close">×</button>`;
    card.querySelector('.x').onclick = () => { ui.card(null); api.release(); };
    if (o.action) card.querySelector('.act').onclick = o.onAction;
    if (hold) ct = setTimeout(() => card.classList.remove('on'), hold * 1000);
  };
  // --- rhyme and the ox hunt ---
  const rh = el('aside', 'rhyme', RHYME.map(([z, e], i) => `<p data-i="${i}"><span lang="zh-Hant">${z}</span><em>${e}</em></p>`).join(''));
  const last = rh.querySelector('[data-i="3"]'); last.tabIndex = 0; last.setAttribute('role', 'button'); last.title = 'A clue'; last.onclick = last.onkeydown = (e) => { if (e.type === 'click' || e.key === 'Enter') api.oxHint(); };
  root.append(rh); ui.oxFound = () => { last.classList.add('found'); last.innerHTML = `<span lang="zh-Hant">二隻鉎牛又一雙</span><em>two iron oxen, side by side again</em>`; };
  // --- seals ---
  const bar = el('div', 'seals'); ui.seal = {};
  const seals = [['bridge', '橋', 'Open bridge', 'Open or close the bridge', 'B'], ['tea', '茶', 'Pour tea', 'Pour a round of tea', 'T'], ['rain', '雨', 'Rain', 'Let it rain', 'R'], ['lamps', '燈', 'Lanterns', 'Float lotus lanterns on the river', 'L'], ['show', '光', 'Light show', 'Start the evening light show', 'G'], ['sound', '樂', 'Sound', 'Music and river sounds', 'M'], ['photo', '影', 'Postcard', 'Save a postcard', 'P']];
  for (const [id, z, label, tip, key] of seals) { const b = el('button', 'seal', `<i lang="zh-Hant">${z}</i><b>${label}</b>`); b.type = 'button'; b.title = `${tip} (${key})`; b.setAttribute('aria-label', tip); b.onclick = () => api.act(id); ui.seal[id] = b; bar.append(b); }
  ui.on = (id, v) => { ui.seal[id].classList.toggle('lit', !!v); ui.seal[id].setAttribute('aria-pressed', !!v); };
  ui.label = (id, t) => { ui.seal[id].querySelector('b').textContent = matchMedia('(max-width:820px)').matches ? t.replace(' bridge', '') : t; };
  // --- clock ---
  const clock = el('div', 'clock', `<button type="button" class="pp" aria-label="Pause time"></button><time>16:30</time><div class="track"><input type="range" min="0" max="24" step="0.02" aria-label="Time of day"><div class="marks">${[['Dawn', 6.1, 25], ['Noon', 12, 50], ['Golden', 17, 70], ['Night', 20.3, 89]].map(([n, h, x]) => `<button type="button" data-h="${h}" style="left:${x}%">${n}</button>`).join('')}</div></div>`);
  const range = clock.querySelector('input'), tm = clock.querySelector('time'), pp = clock.querySelector('.pp');
  range.oninput = () => api.setHour(+range.value); pp.onclick = () => api.togglePlay(); clock.querySelectorAll('[data-h]').forEach((b) => (b.onclick = () => api.glideHour(+b.dataset.h)));
  let lm = -1; ui.time = (h, playing) => { const m = Math.floor(h * 60); if (document.activeElement !== range || !range.matches(':active')) range.value = h; if (m !== lm) { lm = m; tm.textContent = `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; } pp.classList.toggle('paused', !playing); pp.setAttribute('aria-label', playing ? 'Pause time' : 'Let time run'); };
  const foot = el('footer', 'foot'); foot.append(clock, bar); root.append(foot);
  // --- hint and toggle ---
  const hint = el('div', 'hint', 'Drag to turn, right-drag to wander, scroll to lean in. Click anyone to follow them.'); root.append(hint); ui.hideHint = () => hint.classList.add('off');
  const hide = el('button', 'eye', 'Hide labels'); hide.type = 'button'; hide.title = 'Hide labels (H)'; hide.onclick = () => ui.toggle(); root.append(hide);
  ui.toggle = (v) => { const off = root.classList.toggle('quiet', v); hide.textContent = off ? 'Show labels' : 'Hide labels'; };
  ui.active = (id) => { for (const [k, b] of Object.entries(btns)) b.classList.toggle('on', k === id); };
  const tip = el('div', 'tip'); root.append(tip); ui.tip = (t, x, y) => { if (!t) { tip.classList.remove('on'); return; } tip.textContent = t; tip.style.transform = `translate(${x + 14}px,${y + 16}px)`; tip.classList.add('on'); };
  requestAnimationFrame(() => root.classList.add('ready'));
  return ui;
}
