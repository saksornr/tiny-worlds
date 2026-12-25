// The interface: a red seal, a slip of paper for captions, and a handscroll of controls.
import { glyphSVG } from './core/glyphs.js';

const $ = (id) => document.getElementById(id);
const clock = (h) => { h = ((h % 24) + 24) % 24; const w = Math.floor(h), m = Math.floor((h - w) * 60 / 5) * 5; return `${w}:${String(m).padStart(2, '0')}`; };
const part = (h) => { h = ((h % 24) + 24) % 24; return h < 4.6 ? 'Night' : h < 7.4 ? 'Dawn' : h < 16.4 ? 'Day' : h < 18.7 ? 'Golden hour' : h < 20.2 ? 'Dusk' : 'Night'; };

export class UI {
  constructor() {
    for (const el of document.querySelectorAll('.seal')) el.innerHTML = `<svg viewBox="0 0 120 336" aria-hidden="true"><rect x="4" y="4" width="112" height="328" rx="9"/><g>${glyphSVG('南', 10, 12, 1)}${glyphSVG('北', 10, 118, 1)}${glyphSVG('阁', 10, 224, 1)}</g></svg>`;
    this.slip = $('slip'); this.timer = 0;
  }
  progress(p, text) { $('ink').style.transform = `scaleX(${p})`; $('doing').textContent = text; }
  ready() { document.body.classList.add('ready'); setTimeout(() => $('veil')?.remove(), 1700); }
  fail() { $('doing').textContent = 'This world needs WebGL 2, and this browser could not start it. Try a current version of Chrome, Safari, Firefox or Edge.'; $('ink').parentElement.hidden = true; }
  bind(on) {
    this.on = on;
    for (const b of document.querySelectorAll('[data-season]')) b.addEventListener('click', () => { on.season(b.dataset.season); this.season(b.dataset.season); });
    const s = $('hour'); s.addEventListener('input', () => { on.hour(Number(s.value) % 24); this.drag = performance.now(); this.paint(Number(s.value)); });
    $('flow').addEventListener('click', () => this.flow(on.flow())); $('festival').addEventListener('click', on.festival); $('stroll').addEventListener('click', on.stroll);
    $('sound').addEventListener('click', () => this.press('sound', on.sound())); $('home').addEventListener('click', on.home);
    $('roll').addEventListener('click', () => this.roll()); $('unroll').addEventListener('click', () => this.roll(false)); $('shut').addEventListener('click', () => { if (this.stop) this.stop(); this.caption(null); });
    $('go').addEventListener('click', () => { if (this.go) this.go(); });
    addEventListener('keydown', (e) => { if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase(), n = '1234'.indexOf(k); if (n >= 0 && k) document.querySelectorAll('[data-season]')[n].click(); else if (k === 'f') on.festival(); else if (k === 't') on.stroll(); else if (k === 'm') $('sound').click(); else if (k === 'd') on.dragon(); else if (k === 'h') this.roll(); else if (k === 'escape') on.home(); else if (k === ' ' && !e.target.closest('button')) { e.preventDefault(); $('flow').click(); } });
  }
  press(id, v) { $(id).setAttribute('aria-pressed', String(!!v)); }
  season(s) { for (const b of document.querySelectorAll('[data-season]')) b.setAttribute('aria-pressed', String(b.dataset.season === s)); }
  flow(v) { $('flow').setAttribute('aria-pressed', String(v)); $('flow').setAttribute('aria-label', v ? 'Pause time' : 'Let time pass'); }
  stroll(v) { this.press('stroll', v); if (v) this.stop = null; }
  hour(h) { if (this.drag && performance.now() - this.drag < 250) return; const v = h < 5 ? h + 24 : h; const n = Math.round(v * 20) / 20; if (n === this._h) return; this._h = n; $('hour').value = n; this.paint(n); }
  paint(v) { const t = `${part(v)}, ${clock(v)}`; $('when').textContent = part(v); $('hour').setAttribute('aria-valuetext', t); }
  roll(v = !document.body.classList.contains('rolled')) { document.body.classList.toggle('rolled', v); this.on.rolled(); (v ? $('unroll') : $('roll')).focus({ preventScroll: true }); }
  caption(name, text, secs = 0, go = null, label = 'Follow') {
    clearTimeout(this.timer); this.stop = null; this.go = go; if (!name) { this.slip.classList.remove('up'); return; }
    $('who').textContent = name; $('what').textContent = text; $('go').hidden = !go; $('go').textContent = label; this.slip.classList.add('up'); if (secs) this.timer = setTimeout(() => this.caption(null), secs * 1000);
  }
  following(name, text, stop) { this.caption(name, text); this.stop = stop; this.go = stop; $('go').hidden = false; $('go').textContent = 'Stop following'; }
}
