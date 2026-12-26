import {
  CAMERA_PRESETS,
  CameraPresetId,
  DioramaStateSnapshot,
  LANDMARKS,
  LandmarkId,
  LightingMood,
} from '../types';
import { DioramaEngine } from '../scene/DioramaEngine';

export class HudController {
  private root: HTMLElement;
  private engine: DioramaEngine;
  private guideOpen = false;
  private hintDismissed = false;

  private presetButtons = new Map<CameraPresetId, HTMLButtonElement>();
  private moodButtons = new Map<LightingMood, HTMLButtonElement>();
  private weatherBtn!: HTMLButtonElement;
  private soundBtn!: HTMLButtonElement;
  private pauseBtn!: HTMLButtonElement;
  private guideBtn!: HTMLButtonElement;
  private guideDrawer!: HTMLElement;
  private postcardEl!: HTMLElement;
  private hintEl!: HTMLElement;

  constructor(root: HTMLElement, engine: DioramaEngine) {
    this.root = root;
    this.engine = engine;
    this.renderShell();
    this.engine.subscribe((state) => this.sync(state));

    // Gently dismiss intro hint on first pointer interaction on canvas
    const dismiss = () => {
      if (this.hintDismissed) return;
      this.hintDismissed = true;
      this.hintEl.classList.add('is-hidden');
      window.removeEventListener('pointerdown', dismiss);
    };
    window.addEventListener('pointerdown', dismiss);
  }

  private renderShell(): void {
    this.root.innerHTML = '';

    // 1. Editorial Title Plaque (Top-Left)
    const titleBlock = document.createElement('header');
    titleBlock.className = 'hud-title-card';
    titleBlock.innerHTML = `
      <div class="hud-kicker">The Miniature American City</div>
      <h1 class="hud-city-name">New Orleans</h1>
      <div class="hud-city-sub">Louisiana · The French Quarter &amp; Mississippi Riverfront</div>
    `;
    this.root.appendChild(titleBlock);

    // 2. Top-Right Utility Controls (Audio, Pause, Landmarks Guide)
    const topRight = document.createElement('div');
    topRight.className = 'hud-top-actions';

    this.soundBtn = this.makeButton('hud-icon-btn', 'Sound Off', () => this.engine.toggleAudio());
    this.soundBtn.setAttribute('aria-label', 'Toggle procedural ambient sound');

    this.pauseBtn = this.makeButton('hud-icon-btn', 'Pause', () => this.engine.togglePause());
    this.pauseBtn.setAttribute('aria-label', 'Pause or resume miniature animation');

    this.guideBtn = this.makeButton('hud-icon-btn', 'Landmarks', () => {
      this.guideOpen = !this.guideOpen;
      this.guideDrawer.classList.toggle('is-open', this.guideOpen);
      this.guideBtn.classList.toggle('is-active', this.guideOpen);
    });

    topRight.append(this.soundBtn, this.pauseBtn, this.guideBtn);
    this.root.appendChild(topRight);

    // 3. Collapsible Landmarks Discovery Drawer
    this.guideDrawer = document.createElement('aside');
    this.guideDrawer.className = 'hud-guide-drawer';
    const guideTitle = document.createElement('div');
    guideTitle.className = 'hud-guide-header';
    guideTitle.innerHTML = `
      <span>Click to Visit &amp; Trigger Surprises</span>
    `;
    this.guideDrawer.appendChild(guideTitle);

    const guideList = document.createElement('div');
    guideList.className = 'hud-guide-list';
    for (const id of Object.keys(LANDMARKS) as LandmarkId[]) {
      const lm = LANDMARKS[id];
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'hud-guide-item';
      item.innerHTML = `
        <span class="hud-guide-name">${lm.name}</span>
        <span class="hud-guide-action">${lm.actionLabel} →</span>
      `;
      item.addEventListener('click', () => {
        this.engine.focusLandmark(id, true);
        this.guideOpen = false;
        this.guideDrawer.classList.remove('is-open');
        this.guideBtn.classList.remove('is-active');
      });
      guideList.appendChild(item);
    }
    this.guideDrawer.appendChild(guideList);
    this.root.appendChild(this.guideDrawer);

    // 4. Landmark Postcard Tooltip (appears when clicking a landmark)
    this.postcardEl = document.createElement('section');
    this.postcardEl.className = 'hud-postcard';
    this.root.appendChild(this.postcardEl);

    // 5. Subtle Interaction Hint Pill (fades away after first drag/click)
    this.hintEl = document.createElement('div');
    this.hintEl.className = 'hud-hint-pill';
    this.hintEl.textContent = 'Drag to orbit · Scroll to zoom · Right-drag to pan · Click landmarks for surprises';
    this.root.appendChild(this.hintEl);

    // 6. Compact Floating Control Dock (Bottom-Center)
    const dock = document.createElement('nav');
    dock.className = 'hud-dock';
    dock.setAttribute('aria-label', 'Diorama camera and atmosphere controls');

    // Group A: Camera Presets
    const camGroup = document.createElement('div');
    camGroup.className = 'hud-dock-group';
    for (const preset of CAMERA_PRESETS) {
      const btn = this.makeButton('hud-pill', preset.label, () => this.engine.selectCameraPreset(preset.id));
      this.presetButtons.set(preset.id, btn);
      camGroup.appendChild(btn);
    }

    const sep1 = document.createElement('div');
    sep1.className = 'hud-sep';

    // Group B: Lighting Moods
    const moodGroup = document.createElement('div');
    moodGroup.className = 'hud-dock-group';
    const moods: { id: LightingMood; label: string }[] = [
      { id: 'morning', label: 'Morning' },
      { id: 'golden', label: 'Golden Hour' },
      { id: 'night', label: 'Jazz Night' },
    ];
    for (const m of moods) {
      const btn = this.makeButton('hud-pill', m.label, () => this.engine.setMood(m.id));
      this.moodButtons.set(m.id, btn);
      moodGroup.appendChild(btn);
    }

    const sep2 = document.createElement('div');
    sep2.className = 'hud-sep';

    // Group C: Weather Toggle
    const weatherGroup = document.createElement('div');
    weatherGroup.className = 'hud-dock-group';
    this.weatherBtn = this.makeButton('hud-pill hud-weather-pill', 'Sunshower', () => {
      const next = this.engine.getStateSnapshot().weather === 'clear' ? 'rain' : 'clear';
      this.engine.setWeather(next);
    });
    weatherGroup.appendChild(this.weatherBtn);

    dock.append(camGroup, sep1, moodGroup, sep2, weatherGroup);
    this.root.appendChild(dock);
  }

  private makeButton(className: string, text: string, onClick: () => void): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = className;
    btn.textContent = text;
    btn.addEventListener('click', onClick);
    return btn;
  }

  private sync(state: DioramaStateSnapshot): void {
    // Sync camera presets
    for (const [id, btn] of this.presetButtons) {
      btn.classList.toggle('is-active', state.activePreset === id);
    }

    // Sync lighting moods
    for (const [id, btn] of this.moodButtons) {
      btn.classList.toggle('is-active', state.mood === id);
    }

    // Sync weather toggle
    this.weatherBtn.classList.toggle('is-active', state.weather === 'rain');
    this.weatherBtn.textContent = state.weather === 'rain' ? 'Sunshower: On' : 'Bayou Sunshower';

    // Sync sound & pause buttons
    this.soundBtn.classList.toggle('is-active', state.audioEnabled);
    this.soundBtn.textContent = state.audioEnabled ? 'Sound On' : 'Sound Off';

    this.pauseBtn.classList.toggle('is-active', state.paused);
    this.pauseBtn.textContent = state.paused ? 'Resume' : 'Pause';

    // Sync selected landmark postcard
    if (state.selectedLandmark) {
      const lm = state.selectedLandmark;
      this.postcardEl.innerHTML = `
        <div class="hud-postcard-top">
          <div>
            <div class="hud-postcard-sub">${lm.subtitle}</div>
            <h2 class="hud-postcard-title">${lm.name}</h2>
          </div>
          <button type="button" class="hud-close-btn" aria-label="Close landmark card">&times;</button>
        </div>
        <p class="hud-postcard-desc">${lm.description}</p>
        <div class="hud-postcard-actions">
          <button type="button" class="hud-action-btn">${lm.actionLabel}</button>
        </div>
      `;
      this.postcardEl.querySelector('.hud-close-btn')?.addEventListener('click', () => {
        this.engine.clearLandmarkSelection();
      });
      this.postcardEl.querySelector('.hud-action-btn')?.addEventListener('click', () => {
        this.engine.triggerLandmarkSurprise(lm.id);
      });
      this.postcardEl.classList.add('is-visible');
    } else {
      this.postcardEl.classList.remove('is-visible');
    }
  }
}
