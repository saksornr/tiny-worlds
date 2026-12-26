import * as THREE from 'three';

export type LightingMood = 'morning' | 'golden' | 'night';
export type WeatherMode = 'clear' | 'rain';
export type CameraPresetId = 'overview' | 'jackson' | 'cafe' | 'royal' | 'riverfront';

export type LandmarkId =
  | 'cathedral'
  | 'jackson-square'
  | 'pontalba'
  | 'cafe-du-monde'
  | 'steamboat'
  | 'streetcar'
  | 'second-line'
  | 'royal-jazz';

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface LandmarkInfo {
  id: LandmarkId;
  name: string;
  subtitle: string;
  description: string;
  actionLabel: string;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface UpdateContext {
  time: number;
  dt: number;
  mood: LightingMood;
  nightFactor: number; // 0 = morning, ~0.35 = golden hour, 1 = night
  morningFactor: number; // 1 = morning, 0 = otherwise
  goldenFactor: number; // 1 = golden, 0 = otherwise
  rainFactor: number; // 0 = clear, 1 = rain
  sunDirection: THREE.Vector3;
  steamboatX: number;
  tugX: number;
  streetcarX: number;
}

export interface DioramaStateSnapshot {
  mood: LightingMood;
  weather: WeatherMode;
  activePreset: CameraPresetId | null;
  paused: boolean;
  speedMultiplier: number;
  audioEnabled: boolean;
  selectedLandmark: LandmarkInfo | null;
}

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'overview',
    label: 'Overview',
    position: [31, 23, 52],
    target: [0, 0.4, 2.0],
  },
  {
    id: 'jackson',
    label: 'Jackson Square',
    position: [13.5, 11.2, 14.8],
    target: [0, 2.2, -2.5],
  },
  {
    id: 'cafe',
    label: 'Café du Monde',
    position: [23.5, 8.2, 24.5],
    target: [12.8, 1.4, 14.6],
  },
  {
    id: 'royal',
    label: 'Royal Street',
    position: [-14.5, 8.8, -5.2],
    target: [1.5, 2.0, -16.8],
  },
  {
    id: 'riverfront',
    label: 'Mississippi',
    position: [-18, 10.5, 37.5],
    target: [1.5, 0.8, 20.5],
  },
];

export const LANDMARKS: Record<LandmarkId, LandmarkInfo> = {
  cathedral: {
    id: 'cathedral',
    name: 'St. Louis Cathedral',
    subtitle: 'Chartres Street · Founded 1727',
    description:
      'The triple slate-blue spires of America’s oldest continuously active cathedral anchor the skyline of the Vieux Carré, flanked by the Spanish Colonial Cabildo and Presbytère.',
    actionLabel: 'Release Doves',
    cameraPos: [9.5, 11.0, 7.5],
    cameraTarget: [0, 4.2, -8.5],
  },
  'jackson-square': {
    id: 'jackson-square',
    name: 'Jackson Square',
    subtitle: 'Place d’Armes · Heart of the Quarter',
    description:
      'Live oaks draped with Spanish moss shelter open-air portrait artists, tarot readers, and brass street trios around the bronze equestrian monument and wrought-iron fence gallery.',
    actionLabel: 'Encore Jazz',
    cameraPos: [10.5, 9.5, 12.2],
    cameraTarget: [0, 1.2, 2.4],
  },
  pontalba: {
    id: 'pontalba',
    name: 'Pontalba Buildings',
    subtitle: 'St. Peter & St. Ann Streets · 1850',
    description:
      'Twin red-brick rowhouses framing Jackson Square—among the oldest apartment buildings in the United States, wrapped in intricate black cast-iron lace galleries and lush fern baskets.',
    actionLabel: 'Toss Mardi Gras Beads',
    cameraPos: [-5.5, 8.2, 13.5],
    cameraTarget: [-13.5, 3.0, 2.4],
  },
  'cafe-du-monde': {
    id: 'cafe-du-monde',
    name: 'Café du Monde',
    subtitle: 'Decatur Street · Original French Market Stand',
    description:
      'Under its unmistakable green-and-white striped pavilion, waiters serve hot chicory café au lait and mountains of powdered-sugar beignets around the clock.',
    actionLabel: 'Fresh Beignet Steam',
    cameraPos: [21.5, 7.6, 21.8],
    cameraTarget: [13.2, 1.3, 13.9],
  },
  steamboat: {
    id: 'steamboat',
    name: 'Steamboat Natchez',
    subtitle: 'Mississippi River · Sternwheeler',
    description:
      'A classic red-and-white Mississippi sternwheeler churning muddy river water with its bright crimson paddlewheel while its twin smokestacks puff warm curls of steam.',
    actionLabel: 'Sound Steam Whistle',
    cameraPos: [-12.0, 9.2, 33.0],
    cameraTarget: [0, 1.8, 21.6],
  },
  streetcar: {
    id: 'streetcar',
    name: 'Riverfront Heritage Streetcar',
    subtitle: 'Line 2 · Moonwalk & French Market',
    description:
      'Clattering along steel rails beneath overhead catenary wires, the crimson streetcar connects Canal Street to Café du Monde and the Old Mint with a brass bell chime.',
    actionLabel: 'Ring Brass Bell',
    cameraPos: [18.0, 7.2, 25.0],
    cameraTarget: [8.0, 1.2, 16.7],
  },
  'second-line': {
    id: 'second-line',
    name: 'Second Line Brass Parade',
    subtitle: 'Royal Street Promenade',
    description:
      'Led by a parasol-twirling Grand Marshal, a jubilant brass band of sousaphone, trombone, trumpet, and snare drum leads dancing followers waving white handkerchiefs.',
    actionLabel: 'Strike Up Confetti!',
    cameraPos: [-11.0, 7.8, -6.5],
    cameraTarget: [0, 1.4, -15.6],
  },
  'royal-jazz': {
    id: 'royal-jazz',
    name: 'Royal Street Creole Row',
    subtitle: 'French Quarter Galleries & Jazz Clubs',
    description:
      'Pastel ochre, blush, mint, and terracotta townhouses lined with flickering gas lanterns, louvered shutters, hanging bougainvillea, and glowing vintage neon jazz signs.',
    actionLabel: 'Toss Balcony Beads',
    cameraPos: [14.5, 8.8, -5.8],
    cameraTarget: [1.5, 3.0, -20.5],
  },
};

export function tagLandmark(object: THREE.Object3D, landmarkId: LandmarkId): void {
  object.userData.landmarkId = landmarkId;
  object.traverse((child) => {
    child.userData.landmarkId = landmarkId;
  });
}
