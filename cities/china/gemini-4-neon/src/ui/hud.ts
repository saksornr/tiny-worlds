import * as THREE from 'three';
import {
  CAMERA_PRESETS,
  LANDMARKS,
  LandmarkInfo,
  MOOD_PRESETS,
  MoodId,
  WeatherId,
} from '../scene/config';
import { hasSystemCjkFont } from '../scene/cjkSupport';

export interface HudCallbacks {
  onSelectCameraPreset: (presetId: string) => void;
  onSelectMood: (moodId: MoodId) => void;
  onTimeSliderChange: (time: number) => void;
  onToggleCycle: () => boolean;
  onSelectWeather: (weather: WeatherId) => void;
  onReleaseLanterns: () => void;
  onToggleAudio: () => boolean;
  onToggleAutoRotate: () => boolean;
  onSelectLandmark: (landmark: LandmarkInfo) => void;
  onTriggerLandmarkAction: (landmarkId: string) => void;
}

export interface HudController {
  updateTimeDisplay: (timeOfDay: number) => void;
  updatePinsProjection: (camera: THREE.Camera, width: number, height: number) => void;
  showLandmarkCard: (landmark: LandmarkInfo) => void;
  hideLandmarkCard: () => void;
  setActiveViewpoint: (id: string | null) => void;
  setActiveMood: (mood: MoodId | null) => void;
  setActiveWeather: (weather: WeatherId) => void;
}

function formatClock(hour: number): string {
  const h = ((hour % 24) + 24) % 24;
  const hh = Math.floor(h);
  const mm = Math.floor((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function describeMoodForHour(hour: number, cjk: boolean): string {
  const h = ((hour % 24) + 24) % 24;
  if (h >= 5.2 && h < 8.2) return cjk ? 'Misty Dawn · 雾都晨曦' : 'Misty Dawn · Wudu Morning';
  if (h >= 8.2 && h < 17.0) return cjk ? 'Mountain Day · 山城晴岚' : 'Mountain Day · Clear Cliffs';
  if (h >= 17.0 && h < 19.6) return cjk ? 'Golden Dusk · 两江暮色' : 'Golden Dusk · Two Rivers Sunset';
  return cjk ? 'Neon Mist Night · 山城夜色' : 'Neon Mist Night · Illuminated Cliffs';
}

export function createHud(callbacks: HudCallbacks): HudController {
  const cjk = hasSystemCjkFont();

  const citySealEl = document.getElementById('city-seal')!;
  const cityCnEl = document.getElementById('city-cn')!;
  const cityDividerEl = document.getElementById('city-divider')!;
  const citySubEl = document.getElementById('city-sub')!;
  const statusTimeEl = document.getElementById('status-time')!;
  const statusMoodEl = document.getElementById('status-mood')!;
  const viewpointsBar = document.getElementById('viewpoints-bar')!;
  const moodBar = document.getElementById('mood-bar')!;
  const weatherBar = document.getElementById('weather-bar')!;
  const timeSlider = document.getElementById('time-slider') as HTMLInputElement;
  const btnCycle = document.getElementById('btn-cycle')!;
  const btnLanterns = document.getElementById('btn-lanterns')!;
  const btnPins = document.getElementById('btn-pins')!;
  const btnAudio = document.getElementById('btn-audio')!;
  const audioIconOff = document.getElementById('audio-icon-off')!;
  const audioIconOn = document.getElementById('audio-icon-on')!;
  const btnAutoRotate = document.getElementById('btn-autorotate')!;
  const pinsLayer = document.getElementById('pins-layer')!;

  const cardEl = document.getElementById('landmark-card')!;
  const cardClose = document.getElementById('landmark-close')!;
  const cardKicker = document.getElementById('card-kicker')!;
  const cardCn = document.getElementById('card-cn')!;
  const cardEn = document.getElementById('card-en')!;
  const cardDesc = document.getElementById('card-desc')!;
  const cardFact = document.getElementById('card-fact')!;
  const cardAction = document.getElementById('card-action')!;

  // Gracefully adapt title typography when CJK fonts are available vs unavailable
  if (cjk) {
    citySealEl.textContent = '渝';
    citySubEl.textContent = 'THE MINIATURE 8D MOUNTAIN CITY · 山城微缩';
  } else {
    cityCnEl.classList.add('hidden-cjk');
    cityDividerEl.classList.add('hidden-cjk');
    cityCnEl.parentElement?.classList.add('en-only');
    citySubEl.textContent = 'THE MINIATURE 8D MOUNTAIN CITY · DIORAMA';
  }

  let activeLandmarkId: string | null = null;
  let pinsVisible = true;

  // --- Camera Viewpoint Pills ---
  const viewpointBtns = new Map<string, HTMLButtonElement>();
  for (const preset of CAMERA_PRESETS) {
    const btn = document.createElement('button');
    btn.className = 'dock-btn' + (preset.id === 'overview' ? ' active' : '');
    btn.innerHTML = cjk
      ? `<span class="cn-mini">${preset.labelCn}</span><span>${preset.labelEn}</span>`
      : `<span>${preset.labelEn}</span>`;
    btn.addEventListener('click', () => {
      callbacks.onSelectCameraPreset(preset.id);
    });
    viewpointsBar.appendChild(btn);
    viewpointBtns.set(preset.id, btn);
  }

  // --- Lighting Mood Presets ---
  const moodBtns = new Map<MoodId, HTMLButtonElement>();
  const moodList: MoodId[] = ['dawn', 'day', 'dusk', 'night'];
  for (const mId of moodList) {
    const m = MOOD_PRESETS[mId];
    const btn = document.createElement('button');
    btn.className = 'dock-btn' + (mId === 'dusk' ? ' active' : '');
    btn.textContent = m.labelEn;
    btn.title = cjk ? m.labelCn : m.labelEn;
    btn.addEventListener('click', () => {
      callbacks.onSelectMood(mId);
    });
    moodBar.appendChild(btn);
    moodBtns.set(mId, btn);
  }

  // --- Weather Mode Pills ---
  const weatherBtns = new Map<WeatherId, HTMLButtonElement>();
  const weatherOptions: { id: WeatherId; label: string }[] = [
    { id: 'clear', label: 'Clear' },
    { id: 'mist', label: cjk ? 'Mist 雾' : 'Mist' },
    { id: 'rain', label: cjk ? 'Rain 雨' : 'Rain' },
  ];
  for (const w of weatherOptions) {
    const btn = document.createElement('button');
    btn.className = 'dock-btn' + (w.id === 'mist' ? ' active' : '');
    btn.textContent = w.label;
    btn.addEventListener('click', () => {
      callbacks.onSelectWeather(w.id);
    });
    weatherBar.appendChild(btn);
    weatherBtns.set(w.id, btn);
  }

  // --- Time Scrubber & Play/Pause Cycle ---
  timeSlider.addEventListener('input', () => {
    const val = parseFloat(timeSlider.value);
    callbacks.onTimeSliderChange(val);
  });

  btnCycle.addEventListener('click', () => {
    const running = callbacks.onToggleCycle();
    btnCycle.textContent = running ? '❚❚' : '▶';
    btnCycle.classList.toggle('active', running);
  });

  // --- Top-Right Utility Toggles ---
  btnLanterns.addEventListener('click', () => {
    callbacks.onReleaseLanterns();
  });

  btnPins.addEventListener('click', () => {
    pinsVisible = !pinsVisible;
    pinsLayer.classList.toggle('hidden', !pinsVisible);
    btnPins.classList.toggle('active', pinsVisible);
  });

  btnAudio.addEventListener('click', () => {
    const on = callbacks.onToggleAudio();
    btnAudio.classList.toggle('active', on);
    audioIconOff.classList.toggle('hidden-svg', on);
    audioIconOn.classList.toggle('hidden-svg', !on);
  });

  btnAutoRotate.addEventListener('click', () => {
    const on = callbacks.onToggleAutoRotate();
    btnAutoRotate.classList.toggle('active', on);
  });

  // --- Landmark Card Actions ---
  cardClose.addEventListener('click', () => {
    hideLandmarkCard();
  });

  cardAction.addEventListener('click', () => {
    if (activeLandmarkId) {
      callbacks.onTriggerLandmarkAction(activeLandmarkId);
    }
  });

  // --- Floating 3D-Projected Landmark Pins ---
  const pinElements: {
    info: LandmarkInfo;
    el: HTMLButtonElement;
    worldPos: THREE.Vector3;
  }[] = [];

  for (const lm of LANDMARKS) {
    const el = document.createElement('button');
    el.className = 'landmark-pin';
    const pinLabel = cjk ? lm.cn : lm.en.split('&')[0].trim();
    el.innerHTML = `<span class="pin-dot"></span><span class="pin-cn">${pinLabel}</span>`;
    el.title = lm.en;
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      callbacks.onSelectLandmark(lm);
    });
    pinsLayer.appendChild(el);
    pinElements.push({
      info: lm,
      el,
      worldPos: new THREE.Vector3(...lm.pinPosition),
    });
  }

  const showLandmarkCard = (lm: LandmarkInfo) => {
    activeLandmarkId = lm.id;
    cardKicker.textContent = lm.kicker;
    if (cjk) {
      cardCn.textContent = lm.cn;
      cardEn.textContent = lm.en;
    } else {
      cardCn.textContent = lm.en;
      cardEn.textContent = '';
    }
    cardDesc.textContent = lm.description;
    cardFact.textContent = lm.fact;
    cardAction.textContent = lm.actionLabel;
    cardEl.classList.remove('hidden');

    for (const p of pinElements) {
      p.el.classList.toggle('active', p.info.id === lm.id);
    }
  };

  const hideLandmarkCard = () => {
    activeLandmarkId = null;
    cardEl.classList.add('hidden');
    for (const p of pinElements) {
      p.el.classList.remove('active');
    }
  };

  const projVec = new THREE.Vector3();

  return {
    showLandmarkCard,
    hideLandmarkCard,
    setActiveViewpoint(id) {
      viewpointBtns.forEach((btn, key) => {
        btn.classList.toggle('active', key === id);
      });
    },
    setActiveMood(mood) {
      moodBtns.forEach((btn, key) => {
        btn.classList.toggle('active', key === mood);
      });
    },
    setActiveWeather(weather) {
      weatherBtns.forEach((btn, key) => {
        btn.classList.toggle('active', key === weather);
      });
    },
    updateTimeDisplay(timeOfDay) {
      statusTimeEl.textContent = formatClock(timeOfDay);
      statusMoodEl.textContent = describeMoodForHour(timeOfDay, cjk);
      if (document.activeElement !== timeSlider) {
        timeSlider.value = (((timeOfDay % 24) + 24) % 24).toFixed(2);
      }
    },
    updatePinsProjection(camera, width, height) {
      if (!pinsVisible) return;
      for (const p of pinElements) {
        projVec.copy(p.worldPos).project(camera);
        const visible =
          projVec.z < 1 &&
          projVec.x > -1.04 &&
          projVec.x < 1.04 &&
          projVec.y > -1.04 &&
          projVec.y < 1.04;
        if (!visible) {
          p.el.style.display = 'none';
          continue;
        }
        p.el.style.display = 'flex';
        const sx = (projVec.x * 0.5 + 0.5) * width;
        const sy = (-projVec.y * 0.5 + 0.5) * height;
        p.el.style.left = `${sx.toFixed(1)}px`;
        p.el.style.top = `${sy.toFixed(1)}px`;
      }
    },
  };
}
