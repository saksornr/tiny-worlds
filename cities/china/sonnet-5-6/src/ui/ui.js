// HTML overlay: title, time dial, toggles, landmark pins, info cards and speech bubbles.
import * as THREE from 'three';

const $ = (s) => document.querySelector(s);

export function clockText(h) {
  const hh = Math.floor(h) % 24;
  const mm = Math.floor((h % 1) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export const SECRETS = {
  bells: 'Rang the pagoda wind bells',
  lotus: 'Saw the mulberry bloom at night',
  dragon: 'Woke the dragon in the teacup',
  cat: 'Disturbed a sleeping cat',
  hello: 'Said hello to a local',
  show: 'Watched the glove puppets',
  dance: 'Found the chest-slapping dancers',
  festival: 'Lit up a festival night',
};

export class UI {
  constructor({ landmarks, onPreset, onTime, onToggle, onMode, onLandmark, onHome }) {
    this.landmarks = landmarks;
    this.found = new Set();
    this.notes = [];
    this.labelsOn = true;
    this.v = new THREE.Vector3();

    const slider = $('#time');
    slider.addEventListener('input', () => onTime(parseFloat(slider.value)));
    this.slider = slider;
    document.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => onPreset(parseFloat(b.dataset.preset))));
    document.querySelectorAll('[data-toggle]').forEach((b) =>
      b.addEventListener('click', async () => {
        const state = await onToggle(b.dataset.toggle);
        this.setToggle(b.dataset.toggle, state);
      }),
    );
    document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => onMode(b.dataset.mode)));
    $('#home').addEventListener('click', onHome);
    $('#card-close').addEventListener('click', () => this.hideCard());
    $('#secrets-btn').addEventListener('click', () => $('#secrets').classList.toggle('open'));
    $('#panel-btn').addEventListener('click', () => document.body.classList.toggle('panel-hidden'));
    $('#places-btn').addEventListener('click', () => $('#places').classList.toggle('open'));

    const places = $('#places');
    const pins = $('#pins');
    this.pins = landmarks.map((l) => {
      const li = document.createElement('button');
      li.innerHTML = `<b lang="zh">${l.zh}</b><span>${l.en}</span>`;
      li.addEventListener('click', () => {
        places.classList.remove('open');
        onLandmark(l);
      });
      places.appendChild(li);
      const el = document.createElement('button');
      el.className = 'pin';
      el.innerHTML = `<i></i><span><b lang="zh">${l.zh}</b><em>${l.en}</em></span>`;
      el.setAttribute('aria-label', `${l.en}: fly there`);
      el.addEventListener('click', () => onLandmark(l));
      pins.appendChild(el);
      return { l, el, p: new THREE.Vector3(...l.at) };
    });
    this.renderSecrets();
  }

  setToggle(name, on) {
    const b = document.querySelector(`[data-toggle="${name}"]`);
    if (!b) return;
    if (name === 'weather') {
      const names = { clear: '☀ Clear', mist: '≋ Sea mist', rain: '☂ Drizzle' };
      b.textContent = names[on];
      b.setAttribute('aria-pressed', String(on !== 'clear'));
      return;
    }
    b.setAttribute('aria-pressed', String(!!on));
  }

  setMode(mode) {
    document.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  }

  setTime(h) {
    if (document.activeElement !== this.slider) this.slider.value = h;
    const t = clockText(h);
    if (this.lastT !== t) {
      this.lastT = t;
      $('#time-label').textContent = t;
    }
  }

  showCard(l) {
    $('#card-zh').textContent = l.zh;
    $('#card-en').textContent = l.en;
    $('#card-text').textContent = l.text;
    $('#card').classList.add('open');
    clearTimeout(this.cardTimer);
    this.cardTimer = setTimeout(() => this.hideCard(), 11000);
  }
  hideCard() {
    $('#card').classList.remove('open');
  }

  toast(html, ms = 3600) {
    const el = $('#toast');
    // a secret found by the same click rides along instead of being overwritten
    if (this.notes.length) {
      html = [html, ...this.notes.splice(0)].filter(Boolean).map((h) => `<div>${h}</div>`).join('');
      ms = Math.max(ms, 4800);
    }
    el.innerHTML = html;
    el.classList.add('open');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.remove('open'), ms);
  }

  discover(id) {
    if (this.found.has(id) || !SECRETS[id]) return;
    this.found.add(id);
    this.renderSecrets();
    const n = this.found.size, total = Object.keys(SECRETS).length;
    this.notes.push(`<b>Secret ${n}/${total}</b> ${SECRETS[id]}${n === total ? ' — 你是真正的泉州通! (a true Quanzhou insider)' : ''}`);
    queueMicrotask(() => this.notes.length && this.toast(''));
  }

  renderSecrets() {
    const list = $('#secrets ul');
    list.innerHTML = Object.entries(SECRETS)
      .map(([k, v]) => `<li class="${this.found.has(k) ? 'got' : ''}">${this.found.has(k) ? v : hint(k)}</li>`)
      .join('');
    $('#secrets-count').textContent = `${this.found.size}/${Object.keys(SECRETS).length}`;
  }

  bubble(phrase) {
    const b = $('#bubble');
    b.innerHTML = `<b lang="zh">${phrase[0]}</b><span>${phrase[1]}</span>`;
    b.classList.add('open');
  }

  project(camera, v, w, h) {
    v.project(camera);
    return v.z < 1 && v.z > -1 ? [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h] : null;
  }

  update(camera, speaker) {
    const w = window.innerWidth, h = window.innerHeight;
    const placed = [];
    const items = this.pins.map((p) => {
      this.v.copy(p.p);
      const dist = camera.position.distanceTo(p.p);
      return { p, s: this.project(camera, this.v, w, h), dist };
    });
    items.sort((a, b) => a.dist - b.dist);
    for (const { p, s, dist } of items) {
      const hidden = !this.labelsOn || !s || dist < 16;
      let compact = dist > 175 || w < 700;
      if (!hidden) {
        const bw = compact ? 74 : 150;
        // nearer pins win; crowded ones shrink to a dot
        if (placed.some((q) => Math.abs(q[0] - s[0]) < (q[2] + bw) / 2 && Math.abs(q[1] - s[1]) < 30)) compact = 'dot';
        placed.push([s[0], s[1], compact === 'dot' ? 12 : bw]);
        p.el.style.transform = `translate(${s[0].toFixed(1)}px, ${s[1].toFixed(1)}px) translate(-50%, -100%)`;
      }
      p.el.classList.toggle('hidden', hidden);
      p.el.classList.toggle('compact', compact === true);
      p.el.classList.toggle('dot', compact === 'dot');
    }
    const bubble = $('#bubble');
    if (speaker) {
      const s = this.project(camera, this.v.copy(speaker), w, h);
      if (s) bubble.style.transform = `translate(${s[0].toFixed(1)}px, ${s[1].toFixed(1)}px) translate(-50%, -100%)`;
    } else bubble.classList.remove('open');
  }
}

function hint(k) {
  return {
    bells: '??? Something on the twin towers chimes',
    lotus: '??? A temple legend, best seen after dark',
    dragon: '??? Someone left tea on the table',
    cat: '??? Somebody is napping on a roof',
    hello: '??? The locals are friendly',
    show: '??? Small actors, smaller stage',
    dance: '??? Listen for slapping near the sea goddess',
    festival: '??? Some nights are louder than others',
  }[k];
}
