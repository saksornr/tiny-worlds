/* ------------------------------------------------------------------ */
/*  UI — chips, info card, toast, tooltip, mood buttons, loading       */
/* ------------------------------------------------------------------ */
import { LANDMARKS, LANDMARK_BY_ID, MOODS } from './config.js';

export function createUI(handlers = {}) {
  const $ = (id) => document.getElementById(id);
  const chipsEl = $('chips');
  const infoCard = $('info-card');
  const infoKicker = $('info-kicker');
  const infoZh = $('info-zh');
  const infoEn = $('info-en');
  const infoTagline = $('info-tagline');
  const infoDesc = $('info-desc');
  const infoFact = $('info-fact');
  const infoExtra = $('info-extra');
  const tipEl = $('tooltip');
  const tipZh = $('tip-zh');
  const tipEn = $('tip-en');
  const toastEl = $('toast');
  const loadingEl = $('loading');
  const loadingFill = $('loading-bar-fill');
  const loadingStatus = $('loading-status');
  const orbitBtn = $('btn-orbit');
  const soundBtn = $('btn-sound');
  const fireBtn = $('btn-fireworks');
  const moodBtns = Array.from(document.querySelectorAll('.mood-btn'));

  const chipMap = new Map();
  let toastTimer = 0;
  let activeId = null;
  let cardOpen = false;

  /* ---------------- tour chips ---------------- */
  if (chipsEl) {
    chipsEl.innerHTML = '';
    for (const lm of LANDMARKS) {
      if (lm.hidden) continue;
      const btn = document.createElement('button');
      btn.className = 'chip' + (lm.id === 'hotpot' ? ' hot' : '');
      btn.type = 'button';
      btn.dataset.id = lm.id;
      btn.setAttribute('aria-label', `${lm.zh} ${lm.en}`);
      const span = document.createElement('span');
      span.textContent = lm.zh;
      const small = document.createElement('small');
      small.textContent = lm.en;
      btn.append(span, small);
      btn.addEventListener('click', () => {
        if (handlers.onChip) handlers.onChip(lm.id);
      });
      chipsEl.appendChild(btn);
      chipMap.set(lm.id, btn);
    }
  }

  // let a vertical mouse wheel scroll the chip strip horizontally
  if (chipsEl) {
    chipsEl.addEventListener('wheel', (ev) => {
      if (chipsEl.scrollWidth <= chipsEl.clientWidth + 1) return;
      const d = Math.abs(ev.deltaY) > Math.abs(ev.deltaX) ? ev.deltaY : ev.deltaX;
      if (!d) return;
      chipsEl.scrollLeft += d;
      ev.preventDefault();
    }, { passive: false });
  }

  function setActiveChip(id) {
    activeId = id;
    for (const [cid, el] of chipMap) el.classList.toggle('active', cid === id);
    if (id && chipMap.has(id)) {
      const el = chipMap.get(id);
      const scroller = chipsEl;
      if (scroller && scroller.scrollTo) {
        const left = el.offsetLeft - (scroller.clientWidth - el.offsetWidth) / 2;
        scroller.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
    }
  }

  /* ---------------- info card ---------------- */
  function showInfo(id) {
    const lm = LANDMARK_BY_ID[id];
    if (!lm) return;
    if (infoKicker) infoKicker.textContent = lm.id === 'overview' ? '山城全景 · OVERVIEW' : lm.id === 'hotel' ? '隐藏彩蛋 · SECRET SPOT' : '山城地标 · LANDMARK';
    if (infoZh) infoZh.textContent = lm.zh;
    if (infoEn) infoEn.textContent = lm.en;
    if (infoTagline) infoTagline.textContent = lm.tagline;
    if (infoDesc) infoDesc.textContent = lm.desc;
    if (infoFact) infoFact.textContent = lm.fact;
    if (infoExtra) infoExtra.textContent = lm.id === 'hotel' ? '山城茶馆 · 点击别处继续探索' : '点击场景中的地标，继续探索山城';
    if (infoCard) {
      infoCard.classList.add('open');
      infoCard.setAttribute('aria-hidden', 'false');
    }
    cardOpen = true;
    setActiveChip(id === 'hotel' ? null : id);
  }

  function hideInfo() {
    if (!cardOpen) return;
    cardOpen = false;
    if (infoCard) {
      infoCard.classList.remove('open');
      infoCard.setAttribute('aria-hidden', 'true');
    }
    if (activeId) setActiveChip(null);
  }

  const closeBtn = $('info-close');
  if (closeBtn) closeBtn.addEventListener('click', () => { hideInfo(); if (handlers.onCloseInfo) handlers.onCloseInfo(); });

  /* ---------------- tooltip ---------------- */
  function showTooltip(id, clientX, clientY) {
    if (!id) return hideTooltip();
    let zh = id, en = '';
    if (id === 'hotpot') { zh = '九宫格火锅 · 点我翻滚'; en = 'Click the hotpot'; }
    else if (id === 'hotel') { zh = '山城茶馆'; en = lmEn('hotel'); }
    else {
      const lm = LANDMARK_BY_ID[id];
      if (!lm) return hideTooltip();
      zh = lm.zh; en = lm.en;
    }
    if (tipZh) tipZh.textContent = zh;
    if (tipEn) tipEn.textContent = en;
    if (tipEl) {
      const w = tipEl.offsetWidth || 180;
      const x = Math.min(window.innerWidth - w / 2 - 10, Math.max(w / 2 + 10, clientX));
      const y = Math.max(70, clientY - 6);
      tipEl.style.left = `${x}px`;
      tipEl.style.top = `${y}px`;
      tipEl.classList.add('show');
    }
  }
  function lmEn(id) { return LANDMARK_BY_ID[id]?.en || ''; }
  function hideTooltip() {
    if (tipEl) tipEl.classList.remove('show');
  }

  /* ---------------- toast ---------------- */
  function showToast(zh, en = '', duration = 3400) {
    if (!toastEl) return;
    toastEl.innerHTML = '';
    const a = document.createElement('span'); a.className = 'toast-zh'; a.textContent = zh;
    const b = document.createElement('span'); b.className = 'toast-en'; b.textContent = en;
    toastEl.append(a, b);
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), duration);
  }

  /* ---------------- mood / toggles ---------------- */
  for (const btn of moodBtns) {
    btn.addEventListener('click', () => {
      const key = btn.dataset.mood;
      if (key && handlers.onMood) handlers.onMood(key);
    });
  }
  function setMoodActive(key) {
    for (const b of moodBtns) b.classList.toggle('active', b.dataset.mood === key);
  }
  function setOrbit(on) {
    if (orbitBtn) orbitBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  function setSound(on) {
    if (soundBtn) soundBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  if (orbitBtn) orbitBtn.addEventListener('click', () => { if (handlers.onToggleOrbit) handlers.onToggleOrbit(); });
  if (soundBtn) soundBtn.addEventListener('click', () => { if (handlers.onToggleSound) handlers.onToggleSound(); });
  if (fireBtn) fireBtn.addEventListener('click', () => { if (handlers.onFireworks) handlers.onFireworks(); });

  /* ---------------- loading ---------------- */
  function setLoading(progress, status) {
    if (loadingFill) loadingFill.style.width = `${Math.max(0, Math.min(1, progress)) * 100}%`;
    if (loadingStatus && status) loadingStatus.textContent = status;
  }
  function finishLoading() {
    setLoading(1, '山城已就绪');
    if (loadingEl) {
      window.setTimeout(() => loadingEl.classList.add('loaded'), 260);
      window.setTimeout(() => { loadingEl.style.display = 'none'; }, 1500);
    }
  }

  /* ---------------- keyboard shortcuts ---------------- */
  window.addEventListener('keydown', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    const tag = (ev.target && ev.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const k = ev.key.toLowerCase();
    if (k === '1' && handlers.onMood) handlers.onMood('dawn');
    else if (k === '2' && handlers.onMood) handlers.onMood('dusk');
    else if (k === '3' && handlers.onMood) handlers.onMood('night');
    else if (k === 'f' && handlers.onFireworks) handlers.onFireworks();
    else if (k === 'escape') { hideInfo(); if (handlers.onCloseInfo) handlers.onCloseInfo(); }
  });

  return {
    showInfo, hideInfo, showTooltip, hideTooltip, showToast,
    setMoodActive, setOrbit, setSound, setActiveChip, setLoading, finishLoading,
    get cardOpen() { return cardOpen; },
    get activeId() { return activeId; },
  };
}
