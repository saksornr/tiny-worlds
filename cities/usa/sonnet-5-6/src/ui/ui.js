import * as THREE from 'three';
import { clamp } from '../core/util.js';

export const VIEWS = [
  { id: 'overview', name: 'The whole town', pos: [57, 126, 250], target: [0, -8, 8] },
  { id: 'creek', name: 'Creek Street', pos: [62, 33, 16], target: [32, 3, -13] },
  { id: 'arch', name: 'Welcome Arch', pos: [4, 13, 46], target: [-7, 6, 9] },
  { id: 'harbor', name: 'Thomas Basin', pos: [66, 29, 55], target: [36, 1, 9] },
  { id: 'falls', name: 'Bear at the falls', pos: [55, 23, -25], target: [44, 7.5, -45.5] },
  { id: 'cruise', name: 'Cruise berth', pos: [-118, 34, 92], target: [-78, 4, 28] },
  { id: 'tunnel', name: 'The tunnel', pos: [-38, 17, 40], target: [-70, 6, 14] },
  { id: 'east', name: 'Lumberjack show', pos: [90, 23, 32], target: [76, 4, -6] },
  { id: 'below', name: 'Under the channel', pos: [-28, -1, 176], target: [-28, -7, 84] },
];

const LABELS = [
  ['Deer Mountain', 10, 49, -90, 'overview'], ['Welcome Arch', -6, 13.2, 9.6, 'arch'], ['Creek Street', 30, 10, -8, 'creek'],
  ['Thomas Basin', 37, 4, 14, 'harbor'], ['Front Street Tunnel', -72, 19, 12, 'tunnel'], ['Cruise Berth 3', -80, 19, 37, 'cruise'],
  ['Hilltop Lodge & Tram', 15, 22, -46, 'falls'], ['Totem Pole · Whale Park', 20.5, 18.5, -6.4, 'arch'], ['Rain Gauge', -10.6, 11.5, 19, 'arch'],
  ['Lumberjack Show', 79, 16, -9, 'east'], ['St. John’s', 8, 14, -10, 'creek'], ['Married Man’s Falls', 45, 17, -48, 'falls'],
  ['Tongass Narrows', 20, 2, 68, 'overview'], ['Salmon Cannery', -92, 10, 7, 'cruise'],
];

const MOODS = [['Misty dawn', 6.6], ['Midday', 12.8], ['Golden hour', 19.4], ['Blue hour', 21.2], ['Aurora night', 23.4]];
const WEATHERS = [['clear', 'Clear'], ['drizzle', 'Liquid sunshine'], ['downpour', 'Downpour']];

const $ = (s) => document.querySelector(s);

function chip(parent, label, onClick, pressed) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  if (pressed !== undefined) b.setAttribute('aria-pressed', String(pressed));
  b.addEventListener('click', onClick);
  parent.appendChild(b);
  return b;
}

export class UI {
  constructor(app) {
    this.app = app;
    this.toastTimer = 0;
    const { atmosphere, post } = app;

    this.viewButtons = new Map();
    VIEWS.forEach((v, i) => {
      const b = document.createElement('button');
      b.innerHTML = `<kbd>${i + 1}</kbd><span></span>`;
      b.lastChild.textContent = v.name;
      b.onclick = () => app.flyTo(v.id);
      $('#views .list').appendChild(b);
      this.viewButtons.set(v.id, b);
    });
    this.rides = new Map();
    for (const [id, name] of [['plane', '✈ Ride a floatplane'], ['bus', '▣ Ride the bus']]) {
      const b = document.createElement('button');
      b.innerHTML = '<kbd></kbd><span></span>';
      b.lastChild.textContent = name;
      b.onclick = () => app.ride(id);
      $('#views .list').appendChild(b);
      this.rides.set(id, b);
    }

    this.slider = $('#time');
    this.clock = $('#clock');
    this.slider.addEventListener('input', () => {
      app.setDayCycle(false);
      atmosphere.hour = Number(this.slider.value);
    });
    for (const [name, hour] of MOODS) chip($('#moods'), name, () => app.setMood(hour));
    this.weatherButtons = WEATHERS.map(([id, name]) => [id, chip($('#weather'), name, () => app.setWeather(id), id === atmosphere.weather)]);
    const tg = $('#toggles');
    const toggle = (label, get, set) => {
      const b = chip(tg, label, () => {
        set(!get());
        this.sync();
      }, get());
      (this.toggles ??= []).push([b, get]);
      return b;
    };
    toggle('Grand tour', () => app.touring, (v) => app.setTour(v));
    toggle('Day cycle', () => app.dayCycle, (v) => app.setDayCycle(v));
    toggle('Place names', () => app.showLabels, (v) => (app.showLabels = v));
    toggle('Tilt-shift', () => post.tilt, (v) => (post.tilt = v));
    toggle('Sound', () => app.sound.on, (v) => (v ? app.sound.start() : app.sound.stop()));
    chip(tg, 'Snapshot', () => app.snapshot());
    chip(tg, 'Hide', () => this.setBare(true));
    $('#show-ui').onclick = () => this.setBare(false);

    const jb = $('#journal-button');
    jb.onclick = () => {
      const j = $('#journal');
      j.hidden = !j.hidden;
      jb.setAttribute('aria-expanded', String(!j.hidden));
    };

    this.labelRoot = $('#labels');
    this.labels = LABELS.map(([name, x, y, z, view]) => {
      const el = document.createElement('button');
      el.textContent = name;
      el.onclick = () => app.flyTo(view);
      el.hidden = true;
      this.labelRoot.appendChild(el);
      return { el, p: new THREE.Vector3(x, y, z) };
    });
    this.v = new THREE.Vector3();
    setTimeout(() => ($('#hint').style.opacity = 0), 12000);
  }

  setBare(v) {
    $('#ui').classList.toggle('bare', v);
    $('#show-ui').hidden = !v;
    this.labelRoot.style.display = v ? 'none' : '';
  }
  get bare() {
    return $('#ui').classList.contains('bare');
  }

  buildJournal(items, onSelect) {
    const ul = $('#journal ul');
    ul.innerHTML = '';
    for (const it of items) {
      const li = document.createElement('li');
      li.innerHTML = '<button type="button"><i></i><strong></strong><span></span></button>';
      li.querySelector('strong').textContent = it.name;
      li.querySelector('span').textContent = it.hint;
      li.firstChild.onclick = () => onSelect(it);
      ul.appendChild(li);
      it.li = li;
    }
    $('#count').textContent = `0/${items.length}`;
  }
  markFound(item, found, total) {
    item.li.classList.add('found');
    item.li.querySelector('i').textContent = '✓';
    item.li.querySelector('span').textContent = item.fact;
    $('#count').textContent = `${found}/${total}`;
  }

  toast(title, text, seconds = 5) {
    const el = $('#toast');
    el.innerHTML = '<b></b><span></span>';
    el.firstChild.textContent = title;
    el.lastChild.textContent = text;
    el.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.remove('show'), seconds * 1000);
  }

  sync() {
    for (const [b, get] of this.toggles) b.setAttribute('aria-pressed', String(get()));
    for (const [id, b] of this.weatherButtons) b.setAttribute('aria-pressed', String(id === this.app.atmosphere.weather));
    for (const [id, b] of this.viewButtons) b.classList.toggle('on', id === this.app.currentView);
    for (const [id, b] of this.rides) b.classList.toggle('on', id === this.app.riding);
  }

  update(camera, width, height) {
    const h = this.app.atmosphere.hour;
    const hh = Math.floor(h) % 24, mm = Math.floor((h % 1) * 60);
    const text = `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'AM' : 'PM'}`;
    if (this.clock.value !== text) this.clock.value = text;
    if (document.activeElement !== this.slider) this.slider.value = h;
    const show = this.app.showLabels;
    const placed = [];
    for (const l of this.labels) {
      if (!show) {
        l.el.hidden = true;
        continue;
      }
      this.v.copy(l.p).project(camera);
      const x = (this.v.x * 0.5 + 0.5) * width, y = (-this.v.y * 0.5 + 0.5) * height;
      let ok = this.v.z < 1 && x > 40 && x < width - 40 && y > 30 && y < height - 30;
      // thin out labels that would pile on top of each other
      if (ok && placed.some(([px, py]) => Math.abs(px - x) < 120 && Math.abs(py - y) < 26)) ok = false;
      l.el.hidden = !ok;
      if (ok) {
        placed.push([x, y]);
        l.el.style.transform = `translate(${clamp(x, 0, width).toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, calc(-100% - 14px))`;
      }
    }
  }
}
