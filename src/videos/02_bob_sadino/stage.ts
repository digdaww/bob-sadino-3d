import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, carOn, seatOf} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  shot: string;
  lf: number;
};

// Background pedestrians walking cleanly behind main action (z = 4.9..5.3)
function addBgWalkers(P: PersonP[], f: number) {
  const x1 = -16 + ((f * 0.045) % 32);
  const x2 = 16 - ((f * 0.038) % 32);
  P.push({who: 'shopper', p: [x1, 0, 4.5], act: 'walk', expr: 'neutral', bg: true, pace: 1.2, dir: 1});
  P.push({who: 'shopper2', p: [x2, 0, 5.3], act: 'walk', expr: 'neutral', bg: true, pace: 1.1, dir: -1});
}

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const C: CartP[] = [];
  const Mt: MeterP[] = [];
  const things: Things = {};

  // Parked cars far enough from center (x = +-14) so they never block central sidewalk shots
  K.push(
    {p: [-14.0, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [14.0, 0, 9.45], ry: Math.PI, col: '#4a6b53'},
  );
  if (s.name !== 'car' && s.name !== 'crash' && s.name !== 'president') {
    const tx = -26 + ((f * 0.22) % 52);
    const tx2 = 26 - ((f * 0.19) % 52);
    K.push({p: [tx, 0, 11.7], ry: 0, col: '#d0532f', spin: f * 0.5});
    K.push({p: [tx2, 0, 14.4], ry: Math.PI, col: '#3a5f8a', spin: f * 0.45});
  }

  switch (s.name) {
    case 'quit': {
      const bx = Math.min(0.2, -1.5 + lf * 0.022);
      const bz = Math.min(7.1, 5.2 + lf * 0.025);
      P.push({
        who: 'bobSuit',
        p: [bx, 0, bz],
        ...seq(lf, [
          [0, 'walk', 'neutral'],
          [38, 'present', 'smug'],
          [68, 'shrug', 'proud'],
        ]),
        talk: true,
        gaze: 'cam',
        pace: 1.4,
      });
      P.push({who: 'shopper2', p: [-2.0, 0, 6.4], act: 'point', expr: 'shock', gaze: [bx, 1, bz]});
      addBgWalkers(P, f);
      break;
    }

    case 'shorts': {
      P.push({
        who: 'bobSadino',
        p: [0.0, 0, 7.1],
        ...seq(lf, [
          [0, 'cheer', 'grin'],
          [32, 'present', 'proud'],
          [68, 'proud', 'happy'],
        ]),
        talk: true,
        basket: true,
        gaze: 'cam',
      });
      P.push({who: 'woman', p: [-1.4, 0, 6.6], act: 'wave', expr: 'surprised'});
      P.push({who: 'kid', p: [1.4, 0, 6.7], act: 'bounce', expr: 'happy', pace: 1.4});
      addBgWalkers(P, f);
      break;
    }

    case 'car': {
      const lux = carOn(
        [
          [0, 10.5, 11.7],
          [123, -9.5, 11.7],
        ],
        lf,
        '#b82828',
        Math.PI,
        'bobSadino'
      );
      K.push(lux);
      const seat = seatOf(lux, 1);
      P.push({who: 'bobSadino', p: seat, act: 'idle', expr: 'proud', inCar: true, talk: true, gaze: 'cam'});
      P.push({who: 'youngman', p: [1.8, 0, 6.8], act: 'wave', expr: 'happy'});
      P.push({who: 'youngwoman', p: [-2.2, 0, 6.8], act: 'point', expr: 'surprised'});
      K.push({p: [-14 + lf * 0.25, 0, 16.95], ry: 0, col: '#e6b83a', spin: lf * 0.6});
      break;
    }

    case 'crash': {
      // Crashed luxury car at y=0, angled into curb
      K.push({p: [2.2, 0, 10.4], ry: Math.PI + 0.35, col: '#b82828', spin: 0});
      P.push({
        who: 'bobSadino',
        p: [-0.8, 0, 7.1],
        ...seq(lf, [
          [0, 'slump', 'shock'],
          [45, 'shrug', 'sad'],
          [100, 'tired', 'worried'],
        ]),
        talk: true,
        sweat: true,
        gaze: 'cam',
      });
      P.push({who: 'cop', p: [-2.1, 0, 6.8], act: 'point', expr: 'worried'});
      P.push({who: 'man', p: [0.6, 0, 6.7], act: 'shrug', expr: 'sad'});
      addBgWalkers(P, f);
      break;
    }

    case 'brick': {
      const bx = -0.3 + Math.sin(lf * 0.08) * 0.45;
      P.push({
        who: 'bobSadino',
        p: [bx, 0, 7.0],
        ...seq(lf, [
          [0, 'push', 'tired'],
          [45, 'flex', 'sad'],
          [95, 'shrug', 'worried'],
        ]),
        talk: true,
        sweat: true,
        gaze: 'cam',
      });
      P.push({who: 'man', p: [-1.8, 0, 6.8], act: 'pull', expr: 'tired', pace: 1.3});
      things.coins = [{p: [0.35, 1.3, 7.1], n: 1, t: (lf % 40) / 40}];
      addBgWalkers(P, f);
      break;
    }

    case 'despair': {
      P.push({
        who: 'bobSadino',
        p: [0, 0, 6.8],
        ...seq(lf, [
          [0, 'slump', 'sad'],
          [30, 'tired', 'sad'],
        ]),
        sit: true,
        sweat: true,
        talk: true,
        gaze: 'cam',
      });
      things.table = {p: [0, 0, 6.8], k: 0, chairs: [0]};
      break;
    }

    case 'idea': {
      const fx = Math.min(-0.85, -2.3 + lf * 0.055);
      P.push({
        who: 'youngman',
        p: [fx, 0, 6.9],
        ...seq(lf, [
          [0, 'walk', 'happy'],
          [26, 'point', 'grin'],
        ]),
        pointUp: true,
        pace: 1.5,
      });
      P.push({
        who: 'bobSadino',
        p: [0.55, 0, 7.0],
        ...seq(lf, [
          [0, 'tired', 'sad'],
          [24, 'eureka', 'surprised'],
          [50, 'cheer', 'happy'],
        ]),
        talk: true,
        gaze: 'cam',
      });
      things.bulb = {p: [0.55, 2.35, 7.0], k: Math.min(1, Math.max(0, (lf - 20) / 14))};
      addBgWalkers(P, f);
      break;
    }

    case 'opportunity': {
      P.push({
        who: 'bobSadino',
        p: [-0.2, 0, 7.0],
        ...seq(lf, [
          [0, 'present', 'proud'],
          [45, 'point', 'grin'],
          [85, 'cheer', 'happy'],
        ]),
        talk: true,
        gaze: 'cam',
      });
      P.push({who: 'magee', p: [1.4, 0, 6.7], act: 'think', expr: 'surprised'});
      addBgWalkers(P, f);
      break;
    }

    case 'door2door': {
      const bx = -2.8 + lf * 0.065;
      P.push({
        who: 'bobSadino',
        p: [bx, 0, 7.1],
        act: 'walk',
        expr: 'happy',
        basket: true,
        talk: true,
        pace: 1.6,
        dir: 1,
        gaze: 'cam',
      });
      P.push({who: 'woman', p: [-1.2, 0, 5.4], act: 'wave', expr: 'neutral'});
      P.push({who: 'grandma', p: [1.8, 0, 5.4], act: 'idle', expr: 'smug'});
      addBgWalkers(P, f);
      break;
    }

    case 'mocked': {
      P.push({
        who: 'bobSadino',
        p: [-0.9, 0, 7.1],
        ...seq(lf, [
          [0, 'tired', 'sad'],
          [35, 'cross', 'neutral'],
        ]),
        basket: true,
        talk: true,
        gaze: 'cam',
      });
      P.push({who: 'shopper2', p: [0.8, 0, 6.8], act: 'point', expr: 'grin', gaze: [-0.9, 1, 7.1]});
      P.push({who: 'preacher', p: [1.9, 0, 7.2], act: 'point', expr: 'smug', gaze: [-0.9, 1, 7.1]});
      P.push({who: 'woman', p: [0.4, 0, 6.0], act: 'shrug', expr: 'smug', gaze: [-0.9, 1, 7.1]});
      break;
    }

    case 'expats': {
      const ex1 = Math.max(1.05, 3.0 - lf * 0.045);
      const ex2 = Math.min(-1.05, -2.8 + lf * 0.045);
      P.push({
        who: 'bobSadino',
        p: [0.0, 0, 7.1],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [45, 'cheer', 'grin'],
          [110, 'bounce', 'proud'],
        ]),
        talk: true,
        basket: true,
        gaze: 'cam',
      });
      P.push({who: 'rancher', p: [ex1, 0, 6.9], ...seq(lf, [[0, 'walk', 'happy'], [45, 'cheer', 'grin']]), pace: 1.5});
      P.push({who: 'youngwoman', p: [ex2, 0, 6.7], ...seq(lf, [[0, 'walk', 'happy'], [45, 'present', 'happy']]), basket: true, pace: 1.4});
      P.push({who: 'goldman', p: [1.5, 0, 5.9], act: 'walk', expr: 'grin', pace: 1.3});
      C.push({p: [ex1 + 0.65, 0, 7.2], ry: Math.PI, fill: 1, spin: lf * 0.3});
      things.coins = [{p: [0.2, 1.4, 7.0], n: 5, t: (lf % 35) / 35}];
      addBgWalkers(P, f);
      break;
    }

    case 'explode': {
      P.push({
        who: 'bobSadino',
        p: [0.0, 0, 7.2],
        ...seq(lf, [
          [0, 'cheer', 'grin'],
          [40, 'flex', 'proud'],
          [75, 'bounce', 'grin'],
        ]),
        talk: true,
        gaze: 'cam',
      });
      const cx1 = Math.min(-1.25, -2.6 + lf * 0.03);
      const cx2 = Math.max(1.25, 2.6 - lf * 0.03);
      C.push({p: [cx1, 0, 6.5], ry: 0, fill: 1, spin: lf * 0.4});
      C.push({p: [cx2, 0, 6.5], ry: Math.PI, fill: 1, spin: lf * 0.4});
      P.push({who: 'man', p: [cx1 - 0.55, 0, 6.5], act: 'push', expr: 'happy', hold: {p: [cx1, 0, 6.5], ry: 0, id: 0, k: 1}});
      P.push({who: 'woman', p: [cx2 + 0.55, 0, 6.5], act: 'push', expr: 'grin', hold: {p: [cx2, 0, 6.5], ry: Math.PI, id: 1, k: 1}});
      P.push({who: 'kid', p: [-0.9, 0, 5.8], act: 'cheer', expr: 'happy', pace: 1.5});
      break;
    }

    case 'hydro': {
      const bx = -0.9 + lf * 0.02;
      P.push({
        who: 'bobSadino',
        p: [bx, 0, -1.1],
        ...seq(lf, [
          [0, 'walk', 'proud'],
          [28, 'present', 'grin'],
          [56, 'point', 'happy'],
        ]),
        talk: true,
        gaze: 'cam',
      });
      const cartX = Math.max(0.8, 1.8 - lf * 0.02);
      C.push({p: [cartX, 0, -0.7], ry: Math.PI, fill: 1, spin: lf * 0.35});
      P.push({who: 'youngwoman', p: [cartX + 0.55, 0, -0.7], act: 'push', expr: 'happy', hold: {p: [cartX, 0, -0.7], ry: Math.PI, id: 0, k: 1}});
      P.push({who: 'woman', p: [-1.9, 0, -1.9], act: 'present', expr: 'happy'});
      break;
    }

    case 'kemchicks': {
      P.push({
        who: 'bobSadino',
        p: [0.0, 0, 7.1],
        ...seq(lf, [
          [0, 'proud', 'grin'],
          [35, 'wave', 'happy'],
          [65, 'cheer', 'proud'],
        ]),
        talk: true,
        gaze: 'cam',
      });
      const c1 = Math.min(-1.25, -2.8 + lf * 0.035);
      const c2 = Math.max(1.25, 2.8 - lf * 0.035);
      C.push({p: [c1, 0, 6.4], ry: 0, fill: 1, spin: lf * 0.4});
      C.push({p: [c2, 0, 6.4], ry: Math.PI, fill: 1, spin: lf * 0.4});
      P.push({who: 'shopper', p: [c1 - 0.55, 0, 6.4], act: 'push', expr: 'happy', hold: {p: [c1, 0, 6.4], ry: 0, id: 0, k: 1}});
      P.push({who: 'shopper2', p: [c2 + 0.55, 0, 6.4], act: 'push', expr: 'grin', hold: {p: [c2, 0, 6.4], ry: Math.PI, id: 1, k: 1}});
      P.push({who: 'kid', p: [1.1, 0, 5.7], act: 'bounce', expr: 'happy'});
      break;
    }

    case 'president': {
      P.push({
        who: 'bobSadino',
        p: [-0.65, 0, 7.0],
        ...seq(lf, [
          [0, 'proud', 'grin'],
          [40, 'present', 'happy'],
          [85, 'cheer', 'grin'],
        ]),
        talk: true,
        gaze: 'cam',
      });
      P.push({
        who: 'presiden',
        p: [0.75, 0, 7.0],
        ...seq(lf, [
          [0, 'wave', 'happy'],
          [45, 'proud', 'grin'],
          [90, 'cheer', 'happy'],
        ]),
        gaze: [-0.65, 1, 7.0],
      });
      P.push({who: 'cop', p: [2.0, 0, 6.3], act: 'idle', expr: 'proud'});
      P.push({who: 'woman', p: [-2.0, 0, 6.3], act: 'wave', expr: 'happy'});
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: C,
    extra: [],
    cars: K,
    meters: Mt,
    things,
    clock: 9 + f / 30 / 60,
    nStoryCars: K.length,
    shot: s.name,
    lf,
  };
}
