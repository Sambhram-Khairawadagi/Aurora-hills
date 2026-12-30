import type { CameraPresetId } from '../types/aurora';

/**
 * Coordinate transformation documentation:
 * Source plot layout coordinates (u, v, w, l) come from the existing schematic masterplan.
 * Empirical audit against PDF/developer plot areas:
 *   - Plot 21  (216 sqm): schematic 3.297 × 3.150 = 10.39 u² -> ~4.56 m/unit
 *   - Plot 112 (108 sqm): schematic 2.850 × 1.367 =  3.90 u² -> ~5.27 m/unit
 *   - Plot 347 (135 sqm, N15·S15·E9·W9 m): 1.844 × 2.850 = 5.26 u² -> ~5.07 m/unit
 * Nominal approximate scale: 1 scene unit ≈ 4.9 m (non-uniform schematic fitting; NOT survey DXF).
 * World alignment: layout rotates -7° around Y to match site orientation, compass offset +55° CW.
 */
export const SCENE_UNIT_TO_METERS_APPROX = 4.9;
export const LAYOUT_ROTATION_DEG = -7;
export const LAYOUT_ROTATION_RAD = (-7 * Math.PI) / 180;
export const NORTH_COMPASS_OFFSET_DEG = 55;

export interface RoadSegment {
  u: number;
  v: number;
  w: number;
  l: number;
  isHighway?: boolean;
  isBoulevard?: boolean;
  vertical?: boolean;
  label?: string;
  widthMeters?: number;
}

export const ROAD_SEGMENTS: RoadSegment[] = [
  // North 30.0m Widened Master Plan-II Highway
  { u: -4, v: -41.2, w: 118, l: 7.6, isHighway: true, label: '30.0m North Master Plan-II Road', widthMeters: 30 },
  // 18.0m Central Spine Boulevard (with planted flowering median & dual-arm lamps)
  { u: 0, v: 12.35, w: 6.4, l: 100.5, vertical: true, isBoulevard: true, label: '18.0m Central Boulevard', widthMeters: 18 },
  // North boundary 9.0m service lanes
  { u: -16.0, v: -34.7, w: 25.5, l: 2.2, widthMeters: 9 },
  { u: 17.6, v: -34.7, w: 28.5, l: 2.2, widthMeters: 9 },
  // East Zone horizontal 9.0m service roads
  { u: 17.6, v: -25.3, w: 28.5, l: 2.7, widthMeters: 9 },
  { u: 17.6, v: -15.1, w: 28.5, l: 3.8, widthMeters: 9 },
  { u: 20.6, v: -6.1, w: 19.2, l: 2.1, widthMeters: 9 },
  { u: 20.6, v: 1.9, w: 19.2, l: 2.1, widthMeters: 9 },
  { u: 20.6, v: 9.9, w: 19.2, l: 2.1, widthMeters: 9 },
  { u: 20.6, v: 17.9, w: 19.2, l: 2.1, widthMeters: 9 },
  { u: 17.6, v: 26.5, w: 28.5, l: 2.8, widthMeters: 9 },
  { u: 17.6, v: 48.35, w: 28.5, l: 2.9, widthMeters: 9 },
  // East Zone vertical 9.0m service road
  { u: 10.85, v: 24.0, w: 2.4, l: 77.0, vertical: true, widthMeters: 9 },
  // West Zone horizontal 9.0m service roads
  { u: -16.5, v: -25.3, w: 26.5, l: 2.7, widthMeters: 9 },
  { u: -21.0, v: -15.1, w: 36.0, l: 3.8, widthMeters: 9 },
  { u: -18.5, v: -6.1, w: 15.8, l: 2.1, widthMeters: 9 },
  { u: -26.0, v: 1.9, w: 30.8, l: 2.1, widthMeters: 9 },
  { u: -26.0, v: 9.9, w: 30.8, l: 2.1, widthMeters: 9 },
  { u: -26.0, v: 17.9, w: 30.8, l: 2.1, widthMeters: 9 },
  { u: -29.0, v: 26.5, w: 52.0, l: 2.8, widthMeters: 9 },
  { u: -29.0, v: 35.8, w: 37.5, l: 3.1, widthMeters: 9 },
  // West Zone vertical 9.0m service roads
  { u: -10.25, v: 16.5, w: 1.45, l: 61.0, vertical: true, widthMeters: 9 },
  { u: -25.35, v: 42.0, w: 2.0, l: 11.8, vertical: true, widthMeters: 9 },
];

export const WEST_PARKS = [
  { id: 'west-park-1', u: -30.6, v: -6.2, w: 8.8, l: 13.6, label: 'West Park 1' },
  { id: 'west-park-2', u: -44.8, v: 14.0, w: 6.8, l: 21.0, label: 'West Park 2' },
  { id: 'west-park-3', u: -52.0, v: 35.6, w: 6.8, l: 14.2, label: 'West Park 3' },
];

export const OUTER_BOUNDARY_PTS: Array<[number, number]> = [
  [-31.2, -34.0],
  [32.6, -34.0],
  [32.6, 48.0],
  [29.4, 62.8],
  [4.2, 62.8],
  [-4.2, 48.8],
  [-25.5, 48.8],
  [-55.5, 43.2],
  [-55.5, 24.5],
  [-49.0, 2.0],
  [-36.2, -14.0],
  [-31.2, -34.0],
];

export const FEEDER_CURVE_PTS: Array<[number, number]> = [
  [-60, -41.2],
  [-63, -41.2],
  [-66, -39.5],
  [-69.5, -32.5],
  [-72.5, -21],
  [-75.5, -8],
  [-78.5, 4],
  [-80.4, 7.5],
  [-82.6, 8.2],
];

export const NH48_X = -88;
export const ENTRANCE_POS: [number, number] = [0, -35.8];
// Iconic hilltop cream/yellow overhead water reservoir seen in oct-hilltop-water-reservoir-boulevard.jpg
export const WATER_TANK_POS: [number, number] = [44, -22];
export const SITE_OFFICE_POS: [number, number] = [-6.2, -32.2];

export const CAMERA_PRESETS: Record<
  Exclude<CameraPresetId, 'tour'>,
  { label: string; pos: [number, number, number]; look: [number, number, number] }
> = {
  iso: { label: 'Overview', pos: [48, 62, 102], look: [-4, 1.5, 10] },
  overview: { label: 'Masterplan', pos: [-6, 148, 6], look: [-6, 0, 5] },
  entrance: { label: 'Entrance', pos: [14, 10.5, -58], look: [0, 3.2, -26] },
  clubhouse: { label: 'Clubhouse', pos: [19, 11.5, 77.2], look: [9.6, 5.96, 58.4] },
  park: { label: 'Park', pos: [36, 18, 20], look: [21, 1.5, 39] },
  nh48: { label: 'NH 48 access', pos: [-50, 85, 58], look: [-43, 0, -23] },
  ridge: { label: 'Water Tank', pos: [24, 21, -50], look: [44, 10, -22] },
  street: { label: 'Street View', pos: [-1.4, 2.8, -28], look: [0.5, 2.2, 22] },
};

// Authored cinematic intro inspired by actual drone footage (smooth, restrained, ~26s)
export const TOUR_WAYPOINTS: Array<{
  pos: [number, number, number];
  look: [number, number, number];
}> = [
  { pos: [-78, 38, -82], look: [0, 2, -14] },
  { pos: [16, 13, -58], look: [0, 3.2, -28] },
  { pos: [2.2, 5.2, -24], look: [0, 2.5, 26] },
  { pos: [38, 26, 22], look: [18, 2, 42] },
  { pos: [36, 18, 80], look: [16, 2.5, 56] },
  { pos: [-44, 34, 62], look: [-8, 1.5, 8] },
  { pos: [44, 54, 86], look: [-6, 1.5, 6] },
];

export const PERIMETER_TREE_COORDS: Array<[number, number, number]> = [
  [-37, -30, 1.15],
  [-34, -22, 1.05],
  [-39, -14, 1.2],
  [-44, -4, 1.25],
  [-52, 14, 1.2],
  [-57, 26, 1.1],
  [-49, 49, 1.25],
  [-35, 52, 1.15],
  [-18, 53, 1.1],
  [-8, 55, 1.15],
  [36, -31, 1.3],
  [37, -18, 1.15],
  [37, -5, 1.2],
  [36, 12, 1.3],
  [37, 26, 1.15],
  [36, 42, 1.28],
  [33, 56, 1.2],
  [-22, -48, 1.22],
  [-4, -49, 1.18],
  [22, -48, 1.22],
  [44, -47, 1.15],
];

export function localToWorld(u: number, v: number, y = 0): [number, number, number] {
  const c = Math.cos(LAYOUT_ROTATION_RAD);
  const s = Math.sin(LAYOUT_ROTATION_RAD);
  return [u * c + v * s, y, -u * s + v * c];
}
