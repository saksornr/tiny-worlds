export type MoodKey = 'morning' | 'day' | 'golden' | 'night';

export interface MoodConfig {
  key: MoodKey;
  label: string;
  chineseLabel: string;
  caption: string;
  skyTop: string;
  skyHorizon: string;
  skyBottom: string;
  fogColor: string;
  fogDensity: number;
  sunPos: [number, number, number];
  sunColor: string;
  sunIntensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  fillColor: string;
  fillIntensity: number;
  rimColor: string;
  rimIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  exposure: number;
  bloomStrength: number;
  bloomThreshold: number;
  lanternGlow: number;
  windowGlow: number;
  moonVisibility: number;
  starsVisibility: number;
  fireflyVisibility: number;
  skyLanternAutoRate: number;
  waterShallow: string;
  waterDeep: string;
  waterSunSpec: string;
  waterFoam: string;
  tableColor: string;
  tableRoughness: number;
  cloudColor: string;
}

export const MOODS: Record<MoodKey, MoodConfig> = {
  morning: {
    key: 'morning',
    label: 'Morning Mist',
    chineseLabel: '晨雾',
    caption: 'Morning Mist · 晨雾 — Pale pearl dawn over tranquil waters',
    skyTop: '#7ea8b8',
    skyHorizon: '#e9ede6',
    skyBottom: '#c9d1cb',
    fogColor: '#dce4df',
    fogDensity: 0.0115,
    sunPos: [26, 20, -14],
    sunColor: '#fff2de',
    sunIntensity: 2.35,
    hemiSky: '#d4e8ee',
    hemiGround: '#8b8373',
    hemiIntensity: 1.15,
    fillColor: '#c3dbe4',
    fillIntensity: 0.65,
    rimColor: '#fff4e0',
    rimIntensity: 0.55,
    ambientColor: '#d0dde0',
    ambientIntensity: 0.25,
    exposure: 1.05,
    bloomStrength: 0.18,
    bloomThreshold: 0.92,
    lanternGlow: 0.55,
    windowGlow: 0.45,
    moonVisibility: 0.08,
    starsVisibility: 0.0,
    fireflyVisibility: 0.08,
    skyLanternAutoRate: 0.0,
    waterShallow: '#5d9f94',
    waterDeep: '#245258',
    waterSunSpec: '#fff6e2',
    waterFoam: '#eef6f2',
    tableColor: '#2d3431',
    tableRoughness: 0.72,
    cloudColor: '#f6f8f5',
  },
  day: {
    key: 'day',
    label: 'Daylight',
    chineseLabel: '晴昼',
    caption: 'Daylight · 晴昼 — Crisp celadon sky & shimmering koi caustics',
    skyTop: '#5690b8',
    skyHorizon: '#d9ebf0',
    skyBottom: '#b8c8cc',
    fogColor: '#d4e5ea',
    fogDensity: 0.007,
    sunPos: [20, 32, 16],
    sunColor: '#fff9ef',
    sunIntensity: 3.1,
    hemiSky: '#bce0f2',
    hemiGround: '#7f7865',
    hemiIntensity: 1.12,
    fillColor: '#b8d7e8',
    fillIntensity: 0.58,
    rimColor: '#d9efff',
    rimIntensity: 0.42,
    ambientColor: '#d2e2e8',
    ambientIntensity: 0.2,
    exposure: 1.02,
    bloomStrength: 0.14,
    bloomThreshold: 0.95,
    lanternGlow: 0.25,
    windowGlow: 0.15,
    moonVisibility: 0.0,
    starsVisibility: 0.0,
    fireflyVisibility: 0.0,
    skyLanternAutoRate: 0.0,
    waterShallow: '#48a69a',
    waterDeep: '#1b5a68',
    waterSunSpec: '#fffdf2',
    waterFoam: '#f3fbfa',
    tableColor: '#36322c',
    tableRoughness: 0.68,
    cloudColor: '#ffffff',
  },
  golden: {
    key: 'golden',
    label: 'Golden Hour',
    chineseLabel: '暮金',
    caption: 'Golden Hour · 暮金 — Amber light kissing upturned jade eaves',
    skyTop: '#314461',
    skyHorizon: '#e99c62',
    skyBottom: '#2d2320',
    fogColor: '#8d6552',
    fogDensity: 0.0082,
    sunPos: [-28, 12.5, 16],
    sunColor: '#ffb56c',
    sunIntensity: 3.25,
    hemiSky: '#ffba85',
    hemiGround: '#4a382c',
    hemiIntensity: 0.85,
    fillColor: '#6985b2',
    fillIntensity: 0.68,
    rimColor: '#ffcb88',
    rimIntensity: 0.9,
    ambientColor: '#5e463a',
    ambientIntensity: 0.24,
    exposure: 1.06,
    bloomStrength: 0.34,
    bloomThreshold: 0.82,
    lanternGlow: 1.75,
    windowGlow: 1.45,
    moonVisibility: 0.22,
    starsVisibility: 0.15,
    fireflyVisibility: 0.55,
    skyLanternAutoRate: 0.08,
    waterShallow: '#3d7d74',
    waterDeep: '#153540',
    waterSunSpec: '#ffd48a',
    waterFoam: '#f2dfcc',
    tableColor: '#211915',
    tableRoughness: 0.56,
    cloudColor: '#ffd7b0',
  },
  night: {
    key: 'night',
    label: 'Lantern Night',
    chineseLabel: '灯夜',
    caption: 'Lantern Night · 灯夜 — Jade moonlight, fireflies & drifting wish lanterns',
    skyTop: '#081124',
    skyHorizon: '#1c2f4f',
    skyBottom: '#0b1019',
    fogColor: '#121d33',
    fogDensity: 0.009,
    sunPos: [18, 25, -24],
    sunColor: '#a8c6f0',
    sunIntensity: 1.45,
    hemiSky: '#3b5882',
    hemiGround: '#241a14',
    hemiIntensity: 0.55,
    fillColor: '#364d78',
    fillIntensity: 0.45,
    rimColor: '#90b6f0',
    rimIntensity: 0.72,
    ambientColor: '#1e283c',
    ambientIntensity: 0.35,
    exposure: 1.12,
    bloomStrength: 0.52,
    bloomThreshold: 0.68,
    lanternGlow: 3.1,
    windowGlow: 2.55,
    moonVisibility: 1.0,
    starsVisibility: 1.0,
    fireflyVisibility: 1.0,
    skyLanternAutoRate: 0.45,
    waterShallow: '#1d4f58',
    waterDeep: '#091e2b',
    waterSunSpec: '#b7d4ff',
    waterFoam: '#7ba4b8',
    tableColor: '#0e1116',
    tableRoughness: 0.5,
    cloudColor: '#3a4e6d',
  },
};
