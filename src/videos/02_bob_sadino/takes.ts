import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  eggTable: [[0.55, 0.5, 7.1], 0.7],
  crashedCar: [[2.2, 0.7, 10.4], 1.7],
  brickPile: [[0.75, 0.4, 6.7], 0.7],
  hydroRack: [[0.0, 1.0, -2.5], 1.2],
  kemSign: [[0.0, 3.85, 4.28], 1.8],
};

export const TAKES: Take[] = [
  {
    name: 'quit',
    why: 'Bob in suit strides out and shrugs off corporate life',
    keys: [
      K(R.quit, 'bobSuit', 'FS', 20, 6, 48, {push: 1.08, settle: [0.06, 0.35]}),
      K(R.quit + 1.6, 'bobSuit', 'MCU', -18, 4, 42, {move: 'arc', dur: 0.9, push: 1.08}),
    ],
  },
  {
    name: 'shorts',
    why: 'Snap reveal of Bob in denim shorts with egg baskets',
    keys: [
      K(R.shorts, 'bobSadino', 'FS', -18, 8, 50, {push: 1.1, settle: [0.08, 0.3]}),
      K(R.shorts + 1.7, 'bobSadino', 'MS', 16, 4, 42, {move: 'arc', dur: 0.75, push: 1.08}),
    ],
  },
  {
    name: 'car',
    why: 'Dynamic dolly alongside Bob driving his luxury car',
    keys: [
      K(R.car, 'bobSadino', 'MS', 14, 10, 52, {push: 1.06, track: 0, occOK: true}),
      K(R.car + 2.0, 'bobSadino', 'MS', -14, 6, 46, {move: 'pullpush', dur: 0.9, push: 1.1, occOK: true}),
    ],
  },
  {
    name: 'crash',
    why: 'Dutch-angle shock at the crashed smoking car and broke Bob',
    keys: [
      K(R.crash, ['bobSadino', 'crashedCar'], 'FS', -28, 10, 52, {roll: -6, push: 1.05, settle: [0.08, 0.3], occOK: true}),
      K(R.crash + 2.2, 'bobSadino', 'MCU', -16, 4, 42, {move: 'arc', dur: 0.9, roll1: 0, push: 1.08, occOK: true}),
    ],
  },
  {
    name: 'brick',
    why: 'Hard labor as bricklayer for Rp 100 a day',
    keys: [
      K(R.brick, ['bobSadino', 'man'], 'FS', 18, 8, 48, {push: 1.06}),
      K(R.brick + 2.4, 'bobSadino', 'MCU', -18, 6, 42, {move: 'pullpush', dur: 0.85, push: 1.1}),
    ],
  },
  {
    name: 'despair',
    why: 'Golden-hour slump on chair',
    keys: [
      K(R.despair, 'bobSadino', 'MS', 22, 6, 44, {push: 1.12, settle: [0.06, 0.3]}),
    ],
  },
  {
    name: 'idea',
    why: 'Friend rushes in with lightbulb moment',
    keys: [
      K(R.idea, ['youngman', 'bobSadino'], 'FS', -14, 7, 50, {push: 1.06}),
      K(R.idea + 1.4, 'bobSadino', 'MCU', 16, 4, 42, {move: 'arc', dur: 0.7, push: 1.1}),
    ],
  },
  {
    name: 'opportunity',
    why: 'Bob sees the egg & chicken opportunity',
    keys: [
      K(R.opportunity, 'bobSadino', 'MCU', -16, 5, 42, {push: 1.05}),
      K(R.opportunity + 1.5, ['bobSadino', 'eggTable'], 'FS', 18, 10, 48, {move: 'pullpush', dur: 0.9, push: 1.08}),
    ],
  },
  {
    name: 'door2door',
    why: 'Fast dolly tracking Bob walking door-to-door in Kemang',
    keys: [
      K(R.door2door, 'bobSadino', 'MS', 14, 6, 46, {push: 1.08}),
      K(R.door2door + 1.5, 'bobSadino', 'MS', -16, 6, 44, {move: 'dolly', dur: 0.9, push: 1.08}),
    ],
  },
  {
    name: 'mocked',
    why: 'Locals laughing at him, arc to Bob standing firm',
    keys: [
      K(R.mocked, ['shopper2', 'preacher'], 'MS', -18, 6, 44, {push: 1.06}),
      K(R.mocked + 1.2, 'bobSadino', 'MCU', 16, 4, 42, {move: 'arc', dur: 0.65, push: 1.1}),
    ],
  },
  {
    name: 'expats',
    why: 'Expats rush in to buy all his eggs',
    keys: [
      K(R.expats, ['bobSadino', 'rancher', 'youngwoman'], 'FS', 14, 8, 54, {push: 1.06, settle: [0.06, 0.3]}),
      K(R.expats + 2.5, 'bobSadino', 'MS', -16, 5, 44, {move: 'arc', dur: 0.9, push: 1.1}),
    ],
  },
  {
    name: 'explode',
    why: 'Business explodes with carts and cheering crowd',
    keys: [
      K(R.explode, ['bobSadino', 'man', 'woman'], 'FS', -16, 10, 56, {roll: 5, push: 1.1, settle: [0.08, 0.25]}),
      K(R.explode + 1.8, 'bobSadino', 'MCU', 16, 4, 42, {move: 'pullpush', dur: 0.75, roll1: 0, push: 1.12}),
    ],
  },
  {
    name: 'hydro',
    why: 'Inside store: hydroponic greens and meat crates',
    keys: [
      K(R.hydro, ['bobSadino', 'hydroRack'], 'MS', 16, 6, 48, {push: 1.08}),
      K(R.hydro + 1.4, ['bobSadino', 'youngwoman'], 'MS', -16, 6, 44, {move: 'dolly', dur: 0.8, push: 1.08}),
    ],
  },
  {
    name: 'kemchicks',
    why: 'Grand Kem Chicks supermarket exterior with busy carts',
    keys: [
      K(R.kemchicks, ['bobSadino', 'kemSign'], 'FS', 12, 8, 52, {push: 1.06, settle: [0.06, 0.3]}),
      K(R.kemchicks + 1.4, ['bobSadino', 'shopper', 'shopper2'], 'WS', -14, 12, 56, {move: 'pullpush', dur: 0.85, push: 1.05}),
    ],
  },
  {
    name: 'president',
    why: 'Bob in shorts proudly meeting the President with camera flashes',
    keys: [
      K(R.president, ['bobSadino', 'presiden'], 'FS', 12, 6, 48, {push: 1.08, settle: [0.06, 0.3]}),
      K(R.president + 2.2, ['bobSadino', 'presiden'], 'MS', -14, 5, 44, {move: 'arc', dur: 0.9, push: 1.1}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: R.crash, a: 0.9, z: 0.25},
  {t: R.explode, a: 0.85, z: 0.2},
];

export const WHIPS: Whip[] = [
  {t: R.shorts, s: 1},
  {t: R.idea, s: -1},
  {t: R.expats, s: 1},
  {t: R.kemchicks, s: -1},
];

export const FLASHES: Flash[] = [
  {t: R.shorts, a: 0.45},
  {t: R.crash, a: 0.65},
  {t: R.explode, a: 0.55},
  {t: R.president + 0.4, a: 0.75},
  {t: R.president + 1.8, a: 0.65},
  {t: R.president + 3.2, a: 0.7},
];
