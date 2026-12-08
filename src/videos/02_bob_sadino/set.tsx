import React, {useMemo} from 'react';
import * as THREE from 'three';
import {type Tod, lookToon} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car, ThingsView} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {
  voice: '02_bob_sadino/voice.wav',
  bed: null,
};

export const useSetData = () => useMats();

const INK = '#241726';
const mInk = new THREE.MeshBasicMaterial({color: INK, side: THREE.BackSide});
const toon = (col: string) => lookToon(col);

function Outlined({geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1], pad = 1.07}: {
  geo: THREE.BufferGeometry; mat: THREE.Material;
  pos?: [number, number, number]; rot?: [number, number, number]; scale?: [number, number, number]; pad?: number;
}) {
  return (
    <group position={pos} rotation={rot} scale={scale}>
      <mesh geometry={geo} material={mat} castShadow receiveShadow />
      <mesh geometry={geo} material={mInk} scale={[pad, pad, pad]} />
    </group>
  );
}

// Animated 3D Chicken in flat toon + ink style
function Chicken({pos, ry = 0, phase = 0}: {pos: [number, number, number]; ry?: number; phase?: number}) {
  const bob = Math.abs(Math.sin(phase)) * 0.08;
  const peck = Math.max(0, Math.sin(phase * 0.7)) * 0.45;
  const flap = Math.sin(phase * 2.2) * 0.35;
  const bodyGeo = useMemo(() => new THREE.SphereGeometry(0.16, 12, 10), []);
  const headGeo = useMemo(() => new THREE.SphereGeometry(0.09, 10, 8), []);
  const coneGeo = useMemo(() => new THREE.ConeGeometry(0.035, 0.09, 6), []);
  const wingGeo = useMemo(() => new THREE.BoxGeometry(0.04, 0.12, 0.16), []);
  const combGeo = useMemo(() => new THREE.BoxGeometry(0.03, 0.06, 0.09), []);
  const mWhite = useMemo(() => toon('#fbf6ea'), []);
  const mBeak = useMemo(() => toon('#f2a629'), []);
  const mRed = useMemo(() => toon('#d03a2f'), []);

  return (
    <group position={[pos[0], pos[1] + bob, pos[2]]} rotation={[0, ry, 0]}>
      <Outlined geo={bodyGeo} mat={mWhite} pos={[0, 0.18, 0]} scale={[1.0, 0.85, 1.25]} />
      <group position={[0, 0.28, 0.14]} rotation={[peck, 0, 0]}>
        <Outlined geo={headGeo} mat={mWhite} pos={[0, 0.05, 0]} />
        <Outlined geo={combGeo} mat={mRed} pos={[0, 0.14, 0]} />
        <Outlined geo={coneGeo} mat={mBeak} pos={[0, 0.04, 0.1]} rot={[Math.PI / 2, 0, 0]} />
      </group>
      <Outlined geo={wingGeo} mat={mWhite} pos={[0.15, 0.2, 0]} rot={[0, 0, -0.3 + flap]} />
      <Outlined geo={wingGeo} mat={mWhite} pos={[-0.15, 0.2, 0]} rot={[0, 0, 0.3 - flap]} />
    </group>
  );
}

// 3D Crate of Eggs
function EggCrate({pos, scale = 1}: {pos: [number, number, number]; scale?: number}) {
  const boxGeo = useMemo(() => new THREE.BoxGeometry(0.56, 0.22, 0.42), []);
  const eggGeo = useMemo(() => new THREE.SphereGeometry(0.055, 10, 8), []);
  const mWood = useMemo(() => toon('#c9945a'), []);
  const mEgg = useMemo(() => toon('#f4dfc0'), []);
  const eggs: [number, number][] = [
    [-0.18, -0.1], [-0.06, -0.1], [0.06, -0.1], [0.18, -0.1],
    [-0.18, 0.02], [-0.06, 0.02], [0.06, 0.02], [0.18, 0.02],
    [-0.18, 0.13], [-0.06, 0.13], [0.06, 0.13], [0.18, 0.13],
  ];
  return (
    <group position={pos} scale={[scale, scale, scale]}>
      <Outlined geo={boxGeo} mat={mWood} pos={[0, 0.11, 0]} />
      {eggs.map(([ex, ez], i) => (
        <Outlined key={i} geo={eggGeo} mat={mEgg} pos={[ex, 0.24, ez]} scale={[1, 1.3, 1]} />
      ))}
    </group>
  );
}

// Rising cartoon smoke puffs for crashed car
function SmokePuffs({pos, lf}: {pos: [number, number, number]; lf: number}) {
  const puffGeo = useMemo(() => new THREE.SphereGeometry(0.22, 10, 8), []);
  const mSmoke = useMemo(() => toon('#cfd4dc'), []);
  return (
    <group position={pos}>
      {[0, 1, 2, 3].map((i) => {
        const t = ((lf * 0.04 + i * 0.25) % 1);
        const y = t * 1.9;
        const x = Math.sin(t * 5 + i) * 0.25;
        const s = 0.5 + t * 1.1;
        return <Outlined key={i} geo={puffGeo} mat={mSmoke} pos={[x, y, 0]} scale={[s, s, s]} />;
      })}
    </group>
  );
}

// Brick stack for tukang batu shot
function BrickStack({pos}: {pos: [number, number, number]}) {
  const brickGeo = useMemo(() => new THREE.BoxGeometry(0.32, 0.14, 0.18), []);
  const mBrick = useMemo(() => toon('#b84b34'), []);
  const coords: [number, number, number][] = [
    [0, 0.07, 0], [0.35, 0.07, 0], [0.7, 0.07, 0],
    [0.16, 0.22, 0], [0.51, 0.22, 0],
    [0.34, 0.37, 0],
    [0.05, 0.07, 0.22], [0.4, 0.07, 0.22], [0.22, 0.22, 0.22],
  ];
  return (
    <group position={pos}>
      {coords.map((c, i) => <Outlined key={i} geo={brickGeo} mat={mBrick} pos={c} />)}
    </group>
  );
}

// Hydroponic PVC vegetable racks & meat crates for interior 'hydro' shot
function HydroponicAndMeat({lf}: {lf: number}) {
  const pipeGeo = useMemo(() => new THREE.CylinderGeometry(0.07, 0.07, 2.2, 10), []);
  const leafGeo = useMemo(() => new THREE.SphereGeometry(0.11, 8, 8), []);
  const postGeo = useMemo(() => new THREE.BoxGeometry(0.08, 1.4, 0.08), []);
  const meatGeo = useMemo(() => new THREE.BoxGeometry(0.35, 0.18, 0.24), []);
  const mPipe = useMemo(() => toon('#f4f6f8'), []);
  const mGreen = useMemo(() => toon('#3ea84d'), []);
  const mMeat = useMemo(() => toon('#c9403e'), []);
  const sway = Math.sin(lf * 0.1) * 0.04;

  return (
    <group>
      {/* Hydroponic rack */}
      <group position={[0, 0, -2.5]}>
        <Outlined geo={postGeo} mat={mPipe} pos={[-1.05, 0.7, 0]} />
        <Outlined geo={postGeo} mat={mPipe} pos={[1.05, 0.7, 0]} />
        {[0.55, 0.95, 1.35].map((y, r) => (
          <group key={r} position={[0, y, 0]}>
            <Outlined geo={pipeGeo} mat={mPipe} rot={[0, 0, Math.PI / 2]} />
            {[-0.8, -0.4, 0, 0.4, 0.8].map((lx, c) => (
              <Outlined key={c} geo={leafGeo} mat={mGreen} pos={[lx, 0.12 + sway * (c % 2 ? 1 : -1), 0]} scale={[1.2, 1.0, 1.2]} />
            ))}
          </group>
        ))}
      </group>
      {/* Meat crates */}
      <group position={[-1.8, 0, -1.3]}>
        <Outlined geo={meatGeo} mat={mMeat} pos={[0, 0.45, 0]} />
        <Outlined geo={meatGeo} mat={mMeat} pos={[0.42, 0.45, 0]} />
      </group>
    </group>
  );
}

// Grand KEM CHICKS signboard above storefront
function KemChicksSign() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 256;
    const g = c.getContext('2d')!;
    g.fillStyle = '#f2b234';
    g.fillRect(0, 0, 1024, 256);
    g.lineWidth = 18;
    g.strokeStyle = INK;
    g.strokeRect(9, 9, 1006, 238);
    g.fillStyle = '#c82e29';
    g.font = '900 135px "Archivo Black", Impact, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('KEM CHICKS', 512, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  const boardGeo = useMemo(() => new THREE.BoxGeometry(5.2, 1.3, 0.24), []);
  const mSign = useMemo(() => new THREE.MeshBasicMaterial({map: tex}), [tex]);
  return <Outlined geo={boardGeo} mat={mSign} pos={[0, 3.85, 4.28]} />;
}

// Presidential Red Carpet & Indonesian Merah-Putih Flag
function PresidentStage({lf}: {lf: number}) {
  const carpetGeo = useMemo(() => new THREE.BoxGeometry(3.4, 0.04, 2.2), []);
  const poleGeo = useMemo(() => new THREE.CylinderGeometry(0.03, 0.03, 2.6, 8), []);
  const flagGeo = useMemo(() => new THREE.BoxGeometry(0.95, 0.3, 0.03), []);
  const mRed = useMemo(() => toon('#c82e29'), []);
  const mWhite = useMemo(() => toon('#f8f6f0'), []);
  const mGold = useMemo(() => toon('#e8b838'), []);
  const wave = Math.sin(lf * 0.18) * 0.08;
  return (
    <group>
      <Outlined geo={carpetGeo} mat={mRed} pos={[0, 0.02, 7.0]} />
      <group position={[1.55, 0, 6.2]}>
        <Outlined geo={poleGeo} mat={mGold} pos={[0, 1.3, 0]} />
        <group rotation={[0, wave, 0]}>
          <Outlined geo={flagGeo} mat={mRed} pos={[0.48, 2.35, 0]} />
          <Outlined geo={flagGeo} mat={mWhite} pos={[0.48, 2.05, 0]} />
        </group>
      </group>
    </group>
  );
}

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

export const SetBefore: React.FC<P> = ({d, f, st, cam, tod}) => (
  <>
    <Set m={d} f={f} />
    <Town tod={tod} />
    <StreetClock hours={st.clock} />
    {st.cars.map((c, i) => <Car key={i} c={c} />)}
    <ThingsView t={st.things} f={f} cam={cam} />

    {st.shot === 'shorts' && (
      <>
        <EggCrate pos={[0.65, 0, 7.15]} scale={1.15} />
        <EggCrate pos={[-0.7, 0, 7.25]} scale={1.0} />
        <Chicken pos={[0.95, 0, 6.7]} ry={-0.6} phase={st.lf * 0.25} />
      </>
    )}

    {st.shot === 'crash' && <SmokePuffs pos={[1.9, 0.9, 9.8]} lf={st.lf} />}

    {st.shot === 'brick' && <BrickStack pos={[0.75, 0, 6.7]} />}

    {st.shot === 'idea' && (
      <>
        <Chicken pos={[0.9, 0, 6.6]} ry={-0.8} phase={st.lf * 0.3} />
        <Chicken pos={[-0.3, 0, 6.5]} ry={0.7} phase={st.lf * 0.25 + 1} />
      </>
    )}

    {st.shot === 'opportunity' && (
      <>
        <EggCrate pos={[0.55, 0, 7.1]} scale={1.2} />
        <EggCrate pos={[0.55, 0.28, 7.1]} scale={1.1} />
        <Chicken pos={[-1.0, 0, 6.8]} ry={0.6} phase={st.lf * 0.28} />
        <Chicken pos={[1.2, 0, 6.6]} ry={-0.5} phase={st.lf * 0.22 + 2} />
        <Chicken pos={[0.1, 0, 6.3]} ry={0.2} phase={st.lf * 0.3 + 4} />
      </>
    )}

    {st.shot === 'expats' && (
      <>
        <EggCrate pos={[0.65, 0, 7.2]} scale={1.15} />
        <EggCrate pos={[-0.75, 0, 7.2]} scale={1.15} />
      </>
    )}

    {st.shot === 'explode' && (
      <>
        <EggCrate pos={[0.8, 0, 7.2]} scale={1.2} />
        <EggCrate pos={[0.8, 0.3, 7.2]} scale={1.15} />
        <EggCrate pos={[0.8, 0.58, 7.2]} scale={1.1} />
        <EggCrate pos={[-0.85, 0, 7.2]} scale={1.2} />
        <EggCrate pos={[-0.85, 0.3, 7.2]} scale={1.15} />
      </>
    )}

    {st.shot === 'hydro' && <HydroponicAndMeat lf={st.lf} />}

    {(st.shot === 'kemchicks' || st.shot === 'explode') && <KemChicksSign />}

    {st.shot === 'president' && <PresidentStage lf={st.lf} />}
  </>
);

export const SetAfter: React.FC<P> = () => null;
