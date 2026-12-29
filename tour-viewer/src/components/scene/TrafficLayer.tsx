import {RoundedBox} from '@react-three/drei';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import { NH48_X, localToWorld } from '../../data/layoutGeometry';
import { getTerrainHeight } from '../../data/terrainHeight';
import { useAuroraStore } from '../../store/useAuroraStore';

interface Vehicle {
  laneX: number;
  dir: 1 | -1;
  speed: number;
  offset: number;
  isTruck: boolean;
  color: string;
}

const FLEET = ['#e5e7eb', '#334155', '#1e3a5f', '#7f3326', '#9ca3af', '#c9a66b'];

/**
 * Animated highway & boulevard vehicles driving on the LEFT side (India road convention).
 */
export function TrafficLayer() {
  const mood = useAuroraStore((s) => s.mood);
  const refs = useRef<Array<THREE.Group | null>>([]);
  const spineRefs = useRef<Array<THREE.Group | null>>([]);

  // India drives on the LEFT:
  // Heading +Z (south): left carriageway is +X (+2.4, +5.2)
  // Heading -Z (north): left carriageway is -X (-2.4, -5.2)
  const vehicles = useMemo<Vehicle[]>(() => {
    const list: Vehicle[] = [];
    const specs: Array<{ off: number; dir: 1 | -1; outer: boolean }> = [
      { off: 5.2, dir: 1, outer: true },
      { off: 2.35, dir: 1, outer: false },
      { off: -2.35, dir: -1, outer: false },
      { off: -5.2, dir: -1, outer: true },
    ];
    specs.forEach((sp, li) => {
      for (let i = 0; i < 5; i++) {
        list.push({
          laneX: NH48_X + sp.off,
          dir: sp.dir,
          speed: sp.outer ? 7.8 + (i % 3) * 1.1 : 12.2 + (i % 2) * 2.0,
          offset: (i / 5) * 196 - 98,
          isTruck: sp.outer && i % 3 === 0,
          color: FLEET[(i + li * 2) % FLEET.length],
        });
      }
    });
    return list;
  }, []);

  const spineCars = useMemo(
    () => [
      { x: 1.75, dir: 1 as const, speed: 5.0, offset: -18, color: '#f1f5f9' },
      { x: -1.75, dir: -1 as const, speed: 4.8, offset: 26, color: '#334155' },
    ],
    []
  );

  const calm=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  useFrame(({ clock, camera }) => {
    const t = calm?0:clock.getElapsedTime();
    vehicles.forEach((v, i) => {
      const g = refs.current[i];
      if (!g) return;
      let z = v.offset + t * v.speed * v.dir;
      z = ((((z + 100) % 200) + 200) % 200) - 100;
      g.position.set(v.laneX, getTerrainHeight(v.laneX, z) + 0.12, z);
    });
    spineCars.forEach((c, i) => {
      const g = spineRefs.current[i];
      if (!g) return;
      let z = c.offset + t * c.speed * c.dir;
      z = ((((z + 32) % 86) + 86) % 86) - 32;
      g.position.set(c.x, getTerrainHeight(c.x, z) + 0.16, z);
      const [wx,wy,wz]=localToWorld(c.x,z,g.position.y);
      g.visible=Math.hypot(camera.position.x-wx,camera.position.y-wy,camera.position.z-wz)>4.5;
    });
  });

  const headI = mood === 'night' ? 3.8 : mood === 'golden' ? 1.6 : 0.15;
  const tailI = mood === 'night' ? 3.0 : mood === 'golden' ? 1.2 : 0.2;

  return (
    <group>
      {vehicles.map((v, i) => (
        <group
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          rotation={[0, v.dir === 1 ? 0 : Math.PI, 0]}
        >
          {/* Wheels */}
          {[-0.62, 0.62].map((wx) =>
            (v.isTruck ? [-1.75, 1.55] : [-0.9, 0.9]).map((wz) => (
              <mesh key={`${wx}-${wz}`} position={[wx, 0.22, wz]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.22, 0.22, 0.16, 10]} />
                <meshStandardMaterial color="#1f2428" roughness={0.9} />
              </mesh>
            ))
          )}
          {/* Lower body */}
          <mesh position={[0, 0.44, 0]} castShadow>
            <boxGeometry args={[1.38, 0.42, v.isTruck ? 4.8 : 2.95]} />
            <meshStandardMaterial color={v.color} roughness={0.34} metalness={0.42} />
          </mesh>
          {v.isTruck ? (
            <>
              <mesh position={[0, 1.38, -0.68]} castShadow>
                <boxGeometry args={[1.48, 1.62, 3.35]} />
                <meshStandardMaterial color={i % 2 === 0 ? '#d8d2c3' : '#c07a49'} roughness={0.68} />
              </mesh>
              <mesh position={[0, 1.05, 1.82]} castShadow>
                <boxGeometry args={[1.36, 0.98, 1.1]} />
                <meshStandardMaterial color={v.color} roughness={0.38} metalness={0.4} />
              </mesh>
            </>
          ) : (
            <mesh position={[0, 0.84, -0.1]} castShadow>
              <boxGeometry args={[1.18, 0.48, 1.68]} />
              <meshStandardMaterial color="#1f2b33" roughness={0.14} metalness={0.7} />
            </mesh>
          )}
          {[-0.44, 0.44].map((sx) => (
            <group key={sx}>
              <mesh position={[sx, 0.56, v.isTruck ? 2.42 : 1.5]}>
                <boxGeometry args={[0.26, 0.1, 0.06]} />
                <meshStandardMaterial color="#fff8e0" emissive="#ffe8ad" emissiveIntensity={headI} toneMapped={false} />
              </mesh>
              <mesh position={[sx, 0.56, v.isTruck ? -2.42 : -1.5]}>
                <boxGeometry args={[0.26, 0.1, 0.06]} />
                <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={tailI} toneMapped={false} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {spineCars.map((c, i) => (
        <group
          key={`sp-${i}`}
          ref={(el) => {
            spineRefs.current[i] = el;
          }}
          rotation={[0, c.dir === 1 ? 0 : Math.PI, 0]}
        >
          <RoundedBox args={[1.17,.39,2.54]} radius={.13} smoothness={2} position={[0,.36,0]} castShadow receiveShadow>
            <meshStandardMaterial color={c.color} roughness={.32} metalness={.36}/>
          </RoundedBox>
          <RoundedBox args={[1.04,.47,1.61]} radius={.21} smoothness={2} position={[0,.58,-.12]} castShadow>
            <meshStandardMaterial color="#283237" roughness={.12} metalness={.74}/>
          </RoundedBox>
          <RoundedBox args={[.94,.082,1.24]} radius={.04} position={[0,.802,-.12]}><meshStandardMaterial color={c.color}/></RoundedBox>
          {[-1,1].map(side=><group key={side}>
            {[-.85,.82].map(z=><group key={z} position={[side*.553,.194,z]} rotation={[0,0,Math.PI/2]}>
             <mesh><cylinderGeometry args={[.195,.195,.135,20]}/><meshStandardMaterial color="#161719"/></mesh>
             <mesh><cylinderGeometry args={[.12,.12,.14,16]}/><meshStandardMaterial color="#aaa9a4" metalness={.82}/></mesh>
            </group>)}
            {[-1,1].map(end=><mesh key={end} position={[side*.36,.413,1.257*end]}>
              <boxGeometry args={[.31,.069,.051]}/><meshStandardMaterial color={end>0?'#efe5bf':'#8e1513'} emissive={end>0?'#ffefce':'#cf1e09'} emissiveIntensity={mood==='night'?2:.3}/>
            </mesh>)}
          </group>)}
          <mesh position={[0,.32,-1.28]}><boxGeometry args={[.34,.10,.02]}/><meshStandardMaterial color="#ebe4d4"/></mesh>
        </group>
      ))}
    </group>
  );
}
