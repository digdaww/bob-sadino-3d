import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [21.2, 'golden'],
  [26.6, 'day'],
  [48.6, 'golden'],
  [51.4, 'day'],
];

export const INTERIOR = {
  shots: ['hydro'] as string[],
  centre: [0, -1.2] as [number, number],
  pool: [0, 0.9, -1.2] as [number, number, number],
  lamp: [0, 2.35, -1.2] as [number, number, number],
  lampPt: [0, 2.28, -1.2] as [number, number, number],
  cool: [0, 2.2, -1.2] as [number, number, number],
  warm: [0, 2.7, -1.2] as [number, number, number],
};

/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
