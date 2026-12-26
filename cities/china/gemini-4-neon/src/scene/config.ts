export const DIORAMA = {
  HALF_W: 26,
  HALF_D: 20,
  WIDTH: 52,
  DEPTH: 40,
  WATER_Y: 0.0,
  RIVERBED_Y: -1.65,
  PLINTH_TOP_Y: -1.65,
  PLINTH_BOTTOM_Y: -3.55,
} as const;

export type MoodId = 'dawn' | 'day' | 'dusk' | 'night';
export type WeatherId = 'clear' | 'mist' | 'rain';

export interface CameraPreset {
  id: string;
  labelEn: string;
  labelCn: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface LandmarkInfo {
  id: string;
  cn: string;
  en: string;
  kicker: string;
  pinPosition: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  description: string;
  fact: string;
  actionLabel: string;
}

export const MOOD_PRESETS: Record<
  MoodId,
  {
    id: MoodId;
    labelEn: string;
    labelCn: string;
    time: number;
    statusLabel: string;
  }
> = {
  dawn: {
    id: 'dawn',
    labelEn: 'Misty Dawn',
    labelCn: '雾都晨曦',
    time: 6.4,
    statusLabel: 'Misty Dawn · 雾都晨曦',
  },
  day: {
    id: 'day',
    labelEn: 'Mountain Day',
    labelCn: '山城晴岚',
    time: 13.5,
    statusLabel: 'Mountain Day · 山城晴岚',
  },
  dusk: {
    id: 'dusk',
    labelEn: 'Golden Dusk',
    labelCn: '两江暮色',
    time: 18.65,
    statusLabel: 'Golden Dusk · 两江暮色',
  },
  night: {
    id: 'night',
    labelEn: 'Neon Night',
    labelCn: '山城夜色',
    time: 21.4,
    statusLabel: 'Neon Mist Night · 山城夜色',
  },
};

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'overview',
    labelEn: 'Overview',
    labelCn: '全景',
    position: [36.5, 28.5, 42.5],
    target: [0.5, 4.6, -0.5],
  },
  {
    id: 'hongyadong',
    labelEn: 'Hongyadong',
    labelCn: '洪崖洞',
    position: [-2.2, 7.8, -14.0],
    target: [3.6, 5.2, -3.2],
  },
  {
    id: 'liziba',
    labelEn: 'Liziba Rail',
    labelCn: '李子坝',
    position: [-20.2, 8.8, -17.8],
    target: [-13.8, 7.6, -2.2],
  },
  {
    id: 'chaotianmen',
    labelEn: 'Chaotianmen',
    labelCn: '朝天门',
    position: [37.5, 17.5, 15.2],
    target: [13.8, 8.4, 0.2],
  },
  {
    id: 'oldquarter',
    labelEn: 'Hotpot Alley',
    labelCn: '山城老巷',
    position: [-2.4, 10.6, 17.2],
    target: [0.4, 5.4, 6.4],
  },
  {
    id: 'cableway',
    labelEn: 'Cableway',
    labelCn: '长江索道',
    position: [-4.8, 11.8, 24.8],
    target: [8.6, 5.4, 13.0],
  },
  {
    id: 'viaduct',
    labelEn: '8D Overpass',
    labelCn: '立交盘道',
    position: [-29.5, 14.5, 20.5],
    target: [-14.8, 5.0, 5.4],
  },
];

export const LANDMARKS: LandmarkInfo[] = [
  {
    id: 'hongyadong',
    cn: '洪崖洞',
    en: 'Hongyadong',
    kicker: 'BAYU STILTED CLIFF COMPLEX',
    pinPosition: [2.4, 10.6, -3.5],
    cameraPosition: [-2.2, 7.8, -14.0],
    cameraTarget: [3.6, 5.2, -3.2],
    description:
      'An 11-story traditional Bayu Diaojiaolou stilted complex clinging straight to the Jialing cliff face. Step off the 1st-floor riverside street, ride the elevator to the 11th floor, and walk straight out onto another busy city avenue.',
    fact: '1F & 11F are both street level',
    actionLabel: 'Glow Lanterns',
  },
  {
    id: 'liziba',
    cn: '李子坝轻轨站',
    en: 'Liziba Monorail',
    kicker: '8D TRANSIT MARVEL · LINE 2',
    pinPosition: [-14.0, 15.8, -2.2],
    cameraPosition: [-14.0, 7.5, -14.8],
    cameraTarget: [-14.0, 7.1, -2.2],
    description:
      'Chongqing Rail Transit Line 2 glides along the mountainside viaduct and passes directly through floors 6 to 8 of a 19-story residential tower—engineered simultaneously with noise-damping mounts while crowds watch from the deck below.',
    fact: 'Monorail through Floors 6–8',
    actionLabel: 'Camera Flashes',
  },
  {
    id: 'raffles',
    cn: '朝天门 · 来福士',
    en: 'Chaotianmen & Raffles City',
    kicker: 'TWO-RIVER CONFLUENCE PROW',
    pinPosition: [16.8, 17.6, 0.4],
    cameraPosition: [37.5, 17.5, 15.2],
    cameraTarget: [13.8, 8.4, 0.2],
    description:
      'At Yuzhong Peninsula’s eastern prow, the jade-emerald Jialing River meets the amber silt-rich Yangtze in a visible "Yuanyang Hotpot" swirl beneath Raffles City’s curved sails and the horizontal Crystal skybridge.',
    fact: 'Emerald Jialing × Amber Yangtze',
    actionLabel: 'Release Lanterns',
  },
  {
    id: 'qiansimen',
    cn: '千厮门大桥',
    en: 'Qiansimen Bridge',
    kicker: 'SPINDLE CABLE-STAYED BRIDGE',
    pinPosition: [8.6, 15.2, -10.2],
    cameraPosition: [18.5, 12.2, -18.5],
    cameraTarget: [7.8, 7.2, -7.8],
    description:
      'Framed immediately beside Hongyadong, this double-deck single-pylon shuttle-shaped bridge carries bright yellow "Yellow Ferrari" taxis across the Jialing River straight into a mountain tunnel beneath Jiefangbei.',
    fact: 'Single-tower shuttle pylon',
    actionLabel: 'Bridge Pulse',
  },
  {
    id: 'hotpot',
    cn: '山城老巷 · 九宫格火锅',
    en: 'Old Alley & Nine-Grid Hotpot',
    kicker: 'EVERYDAY CHONGQING LIFE',
    pinPosition: [0.8, 7.2, 6.8],
    cameraPosition: [-1.5, 9.2, 15.8],
    cameraTarget: [0.5, 5.2, 6.6],
    description:
      'Beneath gnarled Huangjue banyan trees gripping mossy stone walls, locals gather around bubbling nine-grid red-oil hotpots, slurp Chongqing Xiaomian on plastic stools, clack mahjong tiles, and climb steep stone steps.',
    fact: 'Banyan roots · Stools · Steam',
    actionLabel: 'Stoke Hotpot',
  },
  {
    id: 'cableway',
    cn: '长江索道',
    en: 'Yangtze River Cableway',
    kicker: 'THE AERIAL BUS OF CHONGQING',
    pinPosition: [8.8, 8.6, 13.5],
    cameraPosition: [-3.2, 10.8, 22.8],
    cameraTarget: [8.8, 5.6, 13.4],
    description:
      'Opened in 1987 as a commuter lifeline across the mighty Yangtze River, two retro red-and-cream aerial cabins glide smoothly on twin steel catenary cables between Yuzhong cliff and Nan’an south bank.',
    fact: 'Aerial commuter crossing since 1987',
    actionLabel: 'Follow Cabin',
  },
  {
    id: 'jiefangbei',
    cn: '解放碑',
    en: 'Jiefangbei Monument',
    kicker: 'HEART OF YUZHONG RIDGE',
    pinPosition: [3.0, 15.8, 1.5],
    cameraPosition: [12.5, 16.5, 11.2],
    cameraTarget: [3.0, 10.6, 1.5],
    description:
      'Perched high atop the central ridge directly above Hongyadong’s roof street, the octagonal clock monument anchors Chongqing’s bustling hilltop pedestrian square.',
    fact: 'Chimes on the hour above the cliffs',
    actionLabel: 'Focus Plaza',
  },
];
