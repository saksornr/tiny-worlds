// DOM overlay: loader, time dial, dock buttons, villager cards, toasts and
// the discoveries panel.
const $ = (id) => document.getElementById(id);

export const SECRETS = {
  panda: { zh: '熊猫', en: 'A panda munching bamboo in the grove' },
  cat: { zh: '懒猫', en: 'A cat asleep on the garden wall' },
  turtle: { zh: '老龟', en: 'An old turtle sunning in the koi pond' },
  crane: { zh: '白鹤', en: 'A white crane standing on one leg' },
};

export class UI {
  constructor(handlers) {
    this.h = handlers;
    this.found = new Set();
    try { JSON.parse(localStorage.getItem('mcw-found') || '[]').forEach((k) => SECRETS[k] && this.found.add(k)); } catch { /* storage unavailable */ }
    this.bind();
    this.renderFound();
  }
  bind() {
    const h = this.h;
    $('time').addEventListener('input', (e) => h.setTime(+e.target.value));
    $('bPlay').addEventListener('click', () => h.togglePlay());
    $('bTour').addEventListener('click', () => h.tour());
    $('bRide').addEventListener('click', () => h.ride());
    $('bFollow').addEventListener('click', () => h.followRandom());
    $('bFest').addEventListener('click', () => h.festival());
    $('bSound').addEventListener('click', () => h.sound());
    $('bInfo').addEventListener('click', () => this.toggleAbout(true));
    $('found').addEventListener('click', () => this.toggleAbout(true));
    $('aboutClose').addEventListener('click', () => this.toggleAbout(false));
    $('cardClose').addEventListener('click', () => this.hideCard());
    $('cardFollow').addEventListener('click', () => { if (this.cardTarget) h.follow(this.cardTarget); this.hideCard(); });
    for (const b of document.querySelectorAll('[data-time]')) b.addEventListener('click', () => h.setTime(+b.dataset.time, true));
    addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === ' ') { e.preventDefault(); h.togglePlay(); }
      if (e.key === 't') h.tour();
      if (e.key === 'h') document.body.classList.toggle('clean');
      if (e.key === 'Escape') { this.hideCard(); this.toggleAbout(false); h.exitMode(); }
    });
  }
  setLoader(label, pct) { $('loadLabel').textContent = label; $('loadBar').style.width = `${Math.round(pct * 100)}%`; }
  hideLoader() { $('loader').classList.add('gone'); setTimeout(() => $('loader').remove(), 1400); }
  setTime(hours, shichen) {
    const el = $('time');
    if (document.activeElement !== el) el.value = hours.toFixed(2);
    const hh = Math.floor(hours), mm = Math.floor((hours - hh) * 60);
    $('clock').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    $('shichen').textContent = shichen.zh;
    $('shichenEn').textContent = `Hour of the ${shichen.en}`;
  }
  setPlaying(on) { $('bPlay').classList.toggle('on', on); $('bPlay').setAttribute('aria-pressed', on); $('playIcon').innerHTML = on ? '<path d="M7 5h3v14H7zM14 5h3v14h-3z"/>' : '<path d="M7 4l12 8-12 8z"/>'; $('playLabel').textContent = on ? 'Pause' : 'Play'; }
  setMode(mode) {
    $('bTour').classList.toggle('on', mode === 'tour');
    $('bRide').classList.toggle('on', mode === 'ride');
    $('bFollow').classList.toggle('on', mode === 'follow');
  }
  setSound(on) { $('bSound').classList.toggle('on', on); $('bSound').setAttribute('aria-pressed', on); }
  showCard(p, desc) {
    this.cardTarget = p;
    $('cardZh').textContent = p.name[0];
    $('cardPy').textContent = p.name[1];
    $('cardDesc').textContent = desc;
    $('card').hidden = false;
    clearTimeout(this.cardTimer);
    this.cardTimer = setTimeout(() => this.hideCard(), 9000);
  }
  hideCard() { $('card').hidden = true; this.cardTarget = null; }
  toast(html, ms = 3200) {
    const t = $('toast');
    t.textContent = '';
    if (typeof html === 'string') t.textContent = html; else t.append(...html);
    t.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => t.classList.remove('show'), ms);
  }
  discover(key) {
    const s = SECRETS[key];
    if (!s) return;
    const fresh = !this.found.has(key);
    this.found.add(key);
    try { localStorage.setItem('mcw-found', JSON.stringify([...this.found])); } catch { /* ignore */ }
    this.renderFound();
    const n = this.found.size, total = Object.keys(SECRETS).length;
    const zh = document.createElement('b'); zh.textContent = s.zh + ' ';
    this.toast([zh, document.createTextNode(fresh ? `You found ${s.en.toLowerCase()}! (${n}/${total})` : s.en)], 4200);
    if (fresh && n === total) setTimeout(() => this.toast('All discoveries found. 南北阁 thanks you for looking so closely.', 5000), 4400);
  }
  renderFound() {
    const total = Object.keys(SECRETS).length;
    $('foundN').textContent = `${this.found.size}/${total}`;
    $('secretList').innerHTML = Object.entries(SECRETS).map(([k, s]) => `<li class="${this.found.has(k) ? 'got' : ''}"><span>${this.found.has(k) ? s.zh : '？'}</span>${this.found.has(k) ? s.en : 'Still hidden somewhere…'}</li>`).join('');
  }
  toggleAbout(show) { $('about').hidden = !show; }
  hint(show) { $('hint').classList.toggle('show', show); }
}
