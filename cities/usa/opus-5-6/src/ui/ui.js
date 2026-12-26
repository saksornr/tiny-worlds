import { INFO, PLACES } from './places.js';
const $ = (s) => document.querySelector(s);
export class UI {
  constructor(app) {
    this.app = app; this.rows = []; const ui = $('#ui'); this.el = { tip: $('#tip'), toast: $('#toast'), card: $('#card'), clock: $('#clock'), hour: $('#hour'), line: $('#bridgeline'), call: $('#call'), gems: $('#gems'), arc: $('#arc') };
    for (const s of app.fleet.ships) { const li = document.createElement('li'); li.innerHTML = '<button type="button"><b></b><span></span></button>'; li.querySelector('b').textContent = title(s.o.name); li.querySelector('button').title = 'Follow this ship'; li.firstChild.onclick = () => app.follow(s); $('#vessels').append(li); this.rows.push([s, li, li.querySelector('span')]); }
    for (const p of PLACES) { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = p.name; b.onclick = () => app.goto(p); li.append(b); $('#placeList').append(li); p.btn = b; }
    const tg = $('#placesToggle'); tg.onclick = () => tg.setAttribute('aria-expanded', tg.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
    $('#cardClose').onclick = () => this.card(null);
    this.el.call.onclick = () => app.callShip();
    this.el.hour.oninput = () => { app.setHour(+this.el.hour.value); };
    const press = (id, fn) => { const b = $(id); b.onclick = () => { const v = fn(); if (typeof v === 'boolean') b.setAttribute('aria-pressed', v); }; this[id.slice(1)] = b; };
    press('#play', () => (app.playing = !app.playing)); press('#season', () => { const w = app.toggleSeason(); $('#season').textContent = w ? 'Autumn' : 'Winter'; }); press('#fog', () => (app.fog = !app.fog)); press('#tour', () => app.setTour(!app.touring)); press('#sound', () => app.audio.toggle());
    const hide = (v) => { ui.classList.toggle('off', v); $('#unhide').hidden = !v; if (v) clearTimeout(this.uh), $('#unhide').style.opacity = 1, (this.uh = setTimeout(() => ($('#unhide').style.opacity = 0.0), 2600)); }; $('#hide').onclick = () => hide(true); $('#unhide').onclick = () => hide(false); addEventListener('pointermove', () => { const u = $('#unhide'); if (!u.hidden && +u.style.opacity === 0) { u.style.opacity = 1; clearTimeout(this.uh); this.uh = setTimeout(() => (u.style.opacity = 0), 2200); } }); $('#unhide').style.transition = 'opacity .4s';
    addEventListener('keydown', (e) => { if (e.target.matches('input') && e.key.startsWith('Arrow')) return; if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase(), m = { w: '#season', f: '#fog', t: '#tour', m: '#sound' }[k]; if (m) $(m).click(); else if (k === 'h') hide(!ui.classList.contains('off')); else if (k === 'c') app.callShip(); else if (k === 'escape') this.card(null); else if (k === ' ' && !e.target.matches('button')) { e.preventDefault(); $('#play').click(); } });
    this.el.gems.innerHTML = '<i></i>'.repeat(7); this.last = 0;
  }
  setTour(v) { this.tour.setAttribute('aria-pressed', v); }
  markPlace(p) { for (const q of PLACES) q.btn.classList.toggle('on', q === p); }
  card(id) { const c = this.el.card; if (!id || !INFO[id]) { c.hidden = true; return; } c.hidden = false; c.querySelector('h3').textContent = INFO[id][0]; c.querySelector('p').textContent = INFO[id][1]; }
  tip(id, x, y, text) { const t = this.el.tip; if (!id) { t.classList.remove('on'); return; } t.textContent = text || (INFO[id] ? INFO[id][0] : id); const w = t.offsetWidth; t.style.transform = `translate(${Math.min(innerWidth - w - 12, x + 16)}px, ${Math.max(8, y - 38)}px)`; t.classList.add('on'); }
  toast(m, s = 4) { const t = this.el.toast; t.textContent = m; t.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => t.classList.remove('on'), s * 1000); }
  gems(n) { this.el.gems.classList.add('on'); [...this.el.gems.children].forEach((g, i) => g.classList.toggle('got', i < n)); }
  drawArc(h, keys) {
    const c = this.el.arc, x = c.getContext('2d'), W = c.width, Hh = c.height; if (!this.strip) { this.strip = x.createLinearGradient(0, 0, W, 0); for (const k of keys) this.strip.addColorStop(k.h / 24, '#' + k.hor.getHexString()); }
    x.clearRect(0, 0, W, Hh); x.save(); x.beginPath(); x.roundRect(0, 18, W, Hh - 36, 8); x.clip(); x.fillStyle = this.strip; x.fillRect(0, 0, W, Hh); const Y = (q) => { const k = (q - 6.2) / 13.1; return k > 0 && k < 1 ? 82 - Math.sin(k * Math.PI) * 48 : 82 - Math.sin((q > 12 ? q - 19.3 : q + 4.7) / 10.9 * Math.PI) * 26; };
    x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 2; x.setLineDash([3, 9]); x.beginPath(); for (let i = 0; i <= 120; i++) { const q = i / 5; x.lineTo((q / 24) * W, Y(q)); } x.stroke(); x.setLineDash([]);
    x.fillStyle = 'rgba(12,24,33,.82)'; x.beginPath(); x.moveTo(0, Hh); for (let i = 0; i <= W; i += 8) x.lineTo(i, 87 - Math.max(0, 15 * Math.sin(i * 0.0042 + 0.4)) - Math.sin(i * 0.03) * 1.6); x.lineTo(W, Hh); x.fill(); x.restore();
    const px = Math.max(16, Math.min(W - 16, (h / 24) * W)), day = h > 6.2 && h < 19.3, py = Y(h); x.fillStyle = 'rgba(12,24,33,.35)'; x.fillRect(px - 1, 18, 2, Hh - 36); x.beginPath(); x.arc(px, py, 15, 0, 7); x.fillStyle = day ? '#fff1c4' : '#e6eef8'; x.fill(); x.lineWidth = 5; x.strokeStyle = '#13232e'; x.stroke(); if (!day) { x.beginPath(); x.arc(px + 6, py - 4, 10, 0, 7); x.fillStyle = '#13232e'; x.fill(); }
  }
  update(t) {
    if (t - this.last < 0.2) return; this.last = t; const { app } = this, h = app.sky.hour, mins = Math.floor(h * 60), hh = Math.floor(mins / 60) % 24;
    this.el.clock.textContent = `${hh % 12 || 12}:${String(mins % 60).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`; if (document.activeElement !== this.el.hour || app.playing) this.el.hour.value = h; if (this.ah === undefined || Math.abs(h - this.ah) > 0.03) { this.ah = h; this.drawArc(h, app.keys); }
    for (const [s, li, sp] of this.rows) { const [txt, cls] = app.fleet.status(s); if (sp.textContent !== txt) sp.textContent = txt; if (li.className !== cls) li.className = cls; }
    const b = app.bridge, m = { down: 'The bridge is down. Traffic is moving.', closing: 'Gates closing. Clearing the span.', raising: 'The bridge is going up.', up: 'The bridge is up. You’ve been bridged.', lowering: 'The bridge is coming down.', opening: 'Gates opening.' }[b.state]; if (this.el.line.textContent !== m) this.el.line.textContent = m;
    const busy = !!app.fleet.canalUser; if (this.el.call.disabled !== busy) this.el.call.disabled = busy; const ct = busy ? 'A ship is on its way' : 'Call the next ship'; if (this.el.call.textContent !== ct) this.el.call.textContent = ct;
  }
}
export const title = (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
