import {RoundedBox} from '@react-three/drei';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NH48_X, localToWorld, FEEDER_CURVE_PTS } from '../../data/layoutGeometry';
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
      // The outer southbound lane is reserved for arriving and departing cars.
      { off: 2.35, dir: 1, outer: false },
      { off: -2.35, dir: -1, outer: false },
      { off: -5.2, dir: -1, outer: true },
    ];
    specs.forEach((sp, li) => {
      for (let i = 0; i < 5; i++) {
        list.push({
          laneX: NH48_X + sp.off,
          dir: sp.dir,
          speed: sp.outer ? 8.6 : 11.7+li,
          offset: (i / 5) * 200 - 98 + li*11,
          isTruck: sp.outer && i % 3 === 0,
          color: FLEET[(i + li * 2) % FLEET.length],
        });
      }
    });
    return list;
  }, []);

  // One continuous left-hand route. Sample both lanes from the same centreline as
  // the road mesh, turn through the gate, then loop around the end of the median.
  const route=useMemo(()=>{
    const feeder=new THREE.CatmullRomCurve3(FEEDER_CURVE_PTS.map(([x,z])=>new THREE.Vector3(x,0,z)));
    const lane=(side:number)=>Array.from({length:52},(_,i)=>{
      const t=.93*i/51, p=feeder.getPointAt(t), d=feeder.getTangentAt(t);
      return [p.x+side*d.z*1.06,p.z-side*d.x*1.06];
    });
    const highway=NH48_X+5.2;
    const points=[
      [highway,-112],[highway,-10],[highway,1],[highway+.45,3.6],[-81.4,4.8],
      ...lane(-1).reverse(),[-52,-42.45],[-12,-42.45],[-3,-42.45],[0,-41.9],[1.55,-40],[1.75,-37],
      [1.75,-30],[1.75,44],[1.75,55.8],[1.25,57.05],[0,57.55],[-1.25,57.05],[-1.75,55.8],
      [-1.75,44],[-1.75,-30],[-1.75,-37],[-2.25,-39],[-4,-40],[-12,-40.05],[-52,-40.05],
      ...lane(1),[-81.45,7.1],[highway+.32,8.4],[highway,11],[highway,22],[highway,112]
    ];
    const path=new THREE.CatmullRomCurve3(points.map(([x,z])=>new THREE.Vector3(x,0,z)));
    path.arcLengthDivisions=2400;
    const samples=path.getSpacedPoints(3200);
    let elapsed=0;
    const frames=samples.map((p,i)=>{
      const prev=samples[Math.max(0,i-1)],next=samples[Math.min(samples.length-1,i+1)];
      const dx=next.x-prev.x,dz=next.z-prev.z;
      const bend=Math.min(Math.hypot(p.x+81,p.z-6),Math.hypot(p.x,p.z+41),Math.hypot(p.x,p.z-57));
      const cruise=p.x< -82?9:p.x< -5?6.7:4.9;
      const speed=2.1+(cruise-2.1)*THREE.MathUtils.smoothstep(bend,2,14);
      elapsed+=p.distanceTo(prev)/speed;
      return {t:elapsed,x:p.x,z:p.z,yaw:Math.atan2(dx,dz)};
    });
    return {frames,elapsed};
  },[]);
  const spineCars=['#faf8f2','#c04427','#d5dfec','#1f5374','#fffcf5','#d7aa52','#9c3432','#e3edf5'];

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
    spineCars.forEach((_, i) => {
      const g=spineRefs.current[i];
      if(!g)return;
      const {frames,elapsed}=route;
      const time=(t+2+i*elapsed/spineCars.length)%elapsed;
      let lo=0,hi=frames.length-1;
      while(hi-lo>1){
        const mid=(lo+hi)>>1;
        if(frames[mid].t<=time)lo=mid;else hi=mid;
      }
      const a=frames[lo],b=frames[hi],k=(time-a.t)/(b.t-a.t);
      const x=a.x+(b.x-a.x)*k,z=a.z+(b.z-a.z)*k;
      const yaw=a.yaw+(THREE.MathUtils.euclideanModulo(b.yaw-a.yaw+Math.PI,2*Math.PI)-Math.PI)*k;
      const dx=Math.sin(yaw),dz=Math.cos(yaw);
      const front=getTerrainHeight(x+dx,z+dz),rear=getTerrainHeight(x-dx,z-dz);
      g.rotation.set(-Math.atan2(front-rear,2),yaw,0,'YXZ');
      g.position.set(x,(front+rear)/2+(x< -82?.115:.16),z);
      const [wx,wy,wz]=localToWorld(x,z,g.position.y);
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

        >
          <mesh position={[0,.273,1.242]}>
            <boxGeometry args={[.58,.123,.065]}/><meshStandardMaterial color="#25292a" metalness={.6}/>
          </mesh>
          <mesh position={[0,.015,0]} rotation={[-Math.PI/2,0,0]}>
            <planeGeometry args={[1.1,2.3]}/><meshBasicMaterial color="#101918" transparent opacity={.38} depthWrite={false}/>
          </mesh>
          <RoundedBox args={[1.17,.39,2.54]} radius={.13} smoothness={2} position={[0,.36,0]} castShadow receiveShadow>
            <meshStandardMaterial color={c} roughness={.22} metalness={.48} envMapIntensity={1.4}/>
          </RoundedBox>
          <RoundedBox args={[1.04,.47,1.61]} radius={.21} smoothness={2} position={[0,.58,-.12]} castShadow>
            <meshStandardMaterial color="#283237" roughness={.12} metalness={.74}/>
          </RoundedBox>
          <RoundedBox args={[.94,.082,1.24]} radius={.04} position={[0,.802,-.12]}><meshStandardMaterial color={c}/></RoundedBox>
          {[-1,1].map(side=><group key={side}>
            {[-.85,.82].map(z=><group key={z} position={[side*.553,.194,z]} rotation={[0,0,Math.PI/2]}>
             <mesh><cylinderGeometry args={[.195,.195,.135,20]}/><meshStandardMaterial color="#161719"/></mesh>
             <mesh><cylinderGeometry args={[.124,.124,.146,10]}/><meshStandardMaterial color="#aaa9a4" metalness={.82}/></mesh>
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
