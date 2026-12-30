import {leafLight} from '../../utils/canopy';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import plan from '../../data/illustration.json';
import { ROAD_SEGMENTS, NH48_X, PERIMETER_TREE_COORDS, WEST_PARKS } from '../../data/layoutGeometry';
import { getTerrainHeight } from '../../data/terrainHeight';
import type { AssetTexturePack } from '../../utils/textures';
import { useAuroraStore } from '../../store/useAuroraStore';

interface FoliageAndLightsProps {
  textures: AssetTexturePack;
}

interface TreePlacement {
  x: number;
  y: number;
  z: number;
  s: number;
  rot: number;
  species: 0 | 1; // 0 = lush broadleaf, 1 = airy acacia hillside
}

function seededRand(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Builds an organic branching tree trunk prototype (curved main bole + 4 forked limbs).
 */
function buildBranchingTrunkGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const mainCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.2, 0),
    new THREE.Vector3(0.08, 1.0, -0.05),
    new THREE.Vector3(-0.04, 2.2, 0.08),
    new THREE.Vector3(0.06, 3.1, 0.0),
  ]);
  parts.push(new THREE.TubeGeometry(mainCurve, 7, 0.19, 6, false));

  const branches: Array<[number, number, number, number, number, number, number]> = [
    [0.02, 1.8, 0.02, 1.25, 3.1, 0.9, 0.09],
    [-0.02, 2.0, 0.04, -1.15, 3.25, 0.85, 0.085],
    [0.0, 2.15, -0.02, 0.45, 3.45, -1.25, 0.08],
    [0.04, 2.35, 0.0, -0.75, 3.55, -0.95, 0.075],
  ];
  branches.forEach(([x0, y0, z0, x1, y1, z1, r]) => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x0, y0, z0),
      new THREE.Vector3((x0 + x1) * 0.52, (y0 + y1) * 0.55 + 0.18, (z0 + z1) * 0.52),
      new THREE.Vector3(x1, y1, z1),
    ]);
    parts.push(new THREE.TubeGeometry(c, 5, r, 5, false));
  });

  // Normalize non-indexed before merging
  const nonIndexed = parts.map((g) => g.toNonIndexed());
  const merged = mergeGeometries(nonIndexed, false);
  parts.forEach((g) => g.dispose());
  nonIndexed.forEach((g) => g.dispose());
  if (!merged) return new THREE.CylinderGeometry(0.14, 0.28, 3.1, 7);
  merged.computeVertexNormals();
  return merged;
}

/**
 * Builds a rich multi-card alpha-tested botanical crown (crossed & cupped organic twig planes around forked branch tips).
 */
function buildCrownClusterGeo(seed: number, cardsPerTree: number): THREE.BufferGeometry {
  const rng = seededRand(seed);
  const parts: THREE.BufferGeometry[] = [];
  const airy=seed===202;
  const anchors: Array<[number, number, number, number]> = [
    [0, 3.85, 0, 2.3],
    [1.15, 3.25, 0.85, 1.95],
    [-1.1, 3.3, 0.78, 1.9],
    [0.45, 3.45, -1.15, 1.9],
    [-0.75, 3.55, -0.88, 1.85],
    [0.15, 4.35, -0.15, 1.75],
  ];

  for (let k=0;k<6;k++){
    const yaw=k*2.4;
    const r=(airy?2.34:1.69)*(.72+.37*rng());
    anchors.push([r*Math.cos(yaw),2.69+rng()*.93,r*Math.sin(yaw),1.45+rng()*.42]);
  }
  const countPerAnchor = Math.max(2, Math.round(cardsPerTree / anchors.length));
  anchors.forEach(([ax, ay, az, sz]) => {
    for (let i = 0; i < countPerAnchor; i++) {
      const plane = new THREE.PlaneGeometry(sz * (1.08 + rng() * .51), sz * (1.1 + rng() * 0.46), 1, 2);
      // Cup the foliage card gently for 3D volume at grazing angles
      const p = plane.attributes.position as THREE.BufferAttribute;
      for (let k = 0; k < p.count; k++) {
        const px = p.getX(k);
        const py = p.getY(k);
        // Offset tips and curl the outer sprays to break up identical canopy edges.
        p.setX(k,px*(py>0?.84:1)+.076*Math.sin(ay*3+py));
        p.setZ(k, -(px * px + py * py) * 0.14 + .075*Math.sin(az*4+px*3));
      }
      plane.computeVertexNormals();
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(
          rng()*1.7-.85,
          (i / countPerAnchor) * Math.PI + rng() * 0.65,
          rng() * 0.6 - 0.3
        )
      );
      m.compose(
        new THREE.Vector3(ax + (rng() - 0.5) * 0.55, (airy?ay*.71+.98:ay) + (rng() - 0.5) * 0.74, az + (rng() - 0.5) * 0.55),
        q,
        new THREE.Vector3(1, 1, 1)
      );
      plane.applyMatrix4(m);
      parts.push(plane.toNonIndexed());
      plane.dispose();
    }
  });

  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  if (!merged) return new THREE.PlaneGeometry(2.4, 2.4);
  merged.computeVertexNormals();
  return merged;
}

/**
 * Builds a single curved pinnate palm frond crown (12 arched blades around top of trunk).
 */
function buildPalmCrownGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  // Graceful outward-arching royal/areca palm fronds (not upright shuttlecocks!)
  const tiers = [
    { count: 11, pitch: 0.02, len: 3.15, wid: 1.05, drop: 1.85, yawOff: 0 },
    { count: 8, pitch: 0.42, len: 2.55, wid: 0.92, drop: 1.15, yawOff: 0.36 },
  ];
  tiers.forEach(({ count, pitch, len, wid, drop, yawOff }) => {
    for (let i = 0; i < count; i++) {
      const blade = new THREE.PlaneGeometry(wid, len, 2, 6);
      const p = blade.attributes.position as THREE.BufferAttribute;
      for (let k = 0; k < p.count; k++) {
        const px = p.getX(k);
        const py = p.getY(k) + len / 2;
        const t = Math.min(1,Math.max(0,py / len));
        // Arch gently upward near base then gracefully droop outward & downward
        const archLift = Math.sin(t * Math.PI * .85)*.56 - Math.pow(t,1.9)*drop*(1+.27*Math.sin(i*2.2));
        const outDist = py * Math.cos(pitch);
        const yVal = py * Math.sin(pitch) + archLift;
        p.setXYZ(k, px+Math.sin(i*3.52)*t*t*.41, yVal-Math.abs(px)*.48, outDist - Math.abs(px)*.14);
      }
      blade.computeVertexNormals();
      const qYaw = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        (i / count) * Math.PI * 2 + yawOff
      );
      const m = new THREE.Matrix4().compose(
        new THREE.Vector3(0, 0, 0),
        qYaw,
        new THREE.Vector3(1, 1, 1)
      );
      blade.applyMatrix4(m);
      parts.push(blade.toNonIndexed());
      blade.dispose();
    }
  });
  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  if (!merged) return new THREE.PlaneGeometry(2, 2);
  merged.computeVertexNormals();
  return merged;
}

/**
 * Builds a small crossed flowering shrub cluster for the central boulevard planter median.
 */
function buildShrubGeo(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 3; i++) {
    const p = new THREE.PlaneGeometry(1.15, 0.95);
    p.translate(0, 0.42, 0);
    p.rotateY((i / 3) * Math.PI);
    parts.push(p.toNonIndexed());
    p.dispose();
  }
  const merged = mergeGeometries(parts, false);
  parts.forEach((g) => g.dispose());
  return merged || new THREE.PlaneGeometry(1, 1);
}

export function FoliageAndLights({ textures }: FoliageAndLightsProps) {
  const mood = useAuroraStore((s) => s.mood);
  const resolvedQuality = useAuroraStore((s) => s.resolvedQuality);

  const trunkRef = useRef<THREE.InstancedMesh | null>(null);
  const broadRef = useRef<THREE.InstancedMesh | null>(null);
  const acaciaRef = useRef<THREE.InstancedMesh | null>(null);
  const palmTrunkRef = useRef<THREE.InstancedMesh | null>(null);
  const palmCrownRef = useRef<THREE.InstancedMesh | null>(null);
  const shrubRef = useRef<THREE.InstancedMesh | null>(null);
  const poleRef = useRef<THREE.InstancedMesh | null>(null);
  const armRef = useRef<THREE.InstancedMesh | null>(null);
  const bulbRef = useRef<THREE.InstancedMesh | null>(null);
  const utilPoleRef = useRef<THREE.InstancedMesh | null>(null);

  const trunkGeo = useMemo(() => buildBranchingTrunkGeo(), []);
  const cardsPerTree = resolvedQuality === 'ultra' ? 60 : resolvedQuality === 'balanced' ? 36 : 24;
  const broadGeo = useMemo(() => buildCrownClusterGeo(101, cardsPerTree), [cardsPerTree]);
  const acaciaGeo = useMemo(() => buildCrownClusterGeo(202, Math.max(10, cardsPerTree - 2)), [cardsPerTree]);
  const palmCrownGeo = useMemo(() => buildPalmCrownGeo(), []);
  const shrubGeo = useMemo(() => buildShrubGeo(), []);

  useEffect(
    () => () => {
      trunkGeo.dispose();
      broadGeo.dispose();
      acaciaGeo.dispose();
      palmCrownGeo.dispose();
      shrubGeo.dispose();
    },
    [trunkGeo, broadGeo, acaciaGeo, palmCrownGeo, shrubGeo]
  );

  const { allTrees, broadList, acaciaList, palms, shrubs, lamps, utilPoles } = useMemo(() => {
    const r = seededRand(2026);
    const trees: TreePlacement[] = [];
    const palmList: Array<{ x: number; y: number; z: number; s: number; rot: number }> = [];
    const shrubList: Array<{ x: number; y: number; z: number; s: number; rot: number }> = [];

    const lots=plan.filter(p=>p.kind==='plot');
    function nearLot(x:number,z:number,radius:number) {
      return lots.some(p=>Math.abs(x-p.u)<p.w/2+radius && Math.abs(z-p.v)<p.l/2+radius);
    }
    // Allow space for the entire crown and the view across the near verge.
    function onAccess(x:number,z:number) {
      if(Math.abs(x)<11&&z< -42&&z> -89)return true;
      if(Math.abs(x-NH48_X)<12) return true;
      if(x>-72 && x<57 && Math.abs(z+41.2)<9) return true;
      if(x < -49 && x > -85 && z > -47 && z < 22) return true;
      return false;
    }
    const addTree = (x: number, z: number, s: number, species?: 0 | 1) => {
      if(onAccess(x,z)||nearLot(x,z,3.5*s+.25)) return;
      if(z>64 && z<86 && x>7 && x<38)return;
      trees.push({
        x,
        y: getTerrainHeight(x, z),
        z,
        s,
        rot: r() * Math.PI * 2,
        species: species ?? (r() > 0.45 ? 0 : 1),
      });
    };
    const addPalm = (x: number, z: number, s: number) => {
      if(onAccess(x,z)||nearLot(x,z,3.5*s+.25)) return;
      palmList.push({ x, y: getTerrainHeight(x, z), z, s, rot: r() * Math.PI * 2 });
    };

    // Perimeter trees framing the enclave
    PERIMETER_TREE_COORDS.forEach(([x, z, s], i) => addTree(x, z, s * 1.05, i % 2 === 0 ? 0 : 1));

    // West park corners (keep walkways clear)
    WEST_PARKS.forEach((p) => {
      [
        [-p.w * 0.34, -p.l * 0.34],
        [p.w * 0.34, -p.l * 0.34],
        [-p.w * 0.34, p.l * 0.34],
        [p.w * 0.34, p.l * 0.34],
      ].forEach(([ox, oz], idx) => {
        if (idx % 2 === 0) addTree(p.u + ox, p.v + oz, 0.85, 0);
        else addPalm(p.u + ox, p.v + oz, 0.82);
      });
    });

    // Plot 99 — Planned Garden Park trees & shrubs (outside gazebo & walkways)
    [
      [14.5, 34.0, 1.0],
      [27.8, 34.2, 0.96],
      [14.6, 44.5, 0.98],
      [27.6, 44.4, 0.94],
    ].forEach(([x, z, s]) => addTree(x, z, s, 0));
    [
      [16.8, 35.8, 0.85],
      [25.6, 42.8, 0.88],
    ].forEach(([x, z, s]) => addPalm(x, z, s));

    // Plot 100 — Clubhouse palms cleanly OUTSIDE the stone podium [5.3..28.3, 50.1..62.3]!
    [
      [4.1, 51.0, 0.92],
      [4.1, 61.8, 0.9],
      [29.8, 51.4, 0.96],
      [29.8, 61.2, 0.94],
      [6.4, 63.8, 0.72],
      [28.6, 63.8, 0.75],
    ].forEach(([x, z, s]) => addPalm(x, z, s));

    // 18m Boulevard planter median bougainvillea / flowering rose shrubs & young palms (matching oct-central-median-rose-garden.jpg!)
    const medSpans: Array<[number, number]> = [
      [-30.5, -10.5],
      [-4.5, 21.5],
      [29.5, 53.5],
    ];
    medSpans.forEach(([z0, z1]) => {
      for (let z = z0; z <= z1; z += 1.65) {
        shrubList.push({ x: (r() - 0.5) * 0.14, y: getTerrainHeight(0, z) + 0.34, z, s: 0.72 + r() * 0.25, rot: r() * Math.PI });
      }
      addPalm(0, (z0 + z1) / 2, 0.52);
    });

    // Dense natural Dharwad hillside & valley tree lines (matching drone-1/2/3-poster.jpg!)
    const outerCount = resolvedQuality === 'ultra' ? 190 : resolvedQuality === 'balanced' ? 120 : 65;
    for (let i = 0; i < outerCount; i++) {
      const a = (i / outerCount) * Math.PI * 2 + (r() - 0.5) * 0.16;
      const dist = 68 + r() * 125;
      const x = Math.cos(a) * dist;
      const z = Math.sin(a) * dist;
      if (x < -76 && x > -100) continue; // Keep NH-48 clear
      if (x > -60 && x < 40 && z > -48 && z < 66) continue; // Keep enclave clear
      if (Math.hypot(x - 44, z + 22) < 9) continue; // Keep overhead water tank clear
      if (i % 7 === 0) addPalm(x, z, 0.9 + r() * 0.45);
      else addTree(x, z, 1.05 + r() * 0.85);
    }

    // Irregular copses outside the plotted land, avoiding the feeder, tank and highway.
    const density = resolvedQuality === 'lite' ? 3 : resolvedQuality === 'balanced' ? 7 : 11;
    for(let i=0;i<54;i++){
      const angle=i*2.39996;
      const radius=60+32*r();
      const cx=Math.cos(angle)*radius-5, cz=Math.sin(angle)*radius+9;
      for(let j=0;j<density;j++){
        const x=cx+(r()-.5)*20,z=cz+(r()-.5)*14;
        if(x< -75 || (x>-61&&x<39&&z>-49&&z<69) ||
           (x< -55&&Math.abs(x+74+.24*z)<5) || Math.hypot(x-45,z+22)<12)continue;
        addTree(x,z,.56+r()*1.23,i%4===0?1:0);
      }
    }

    // Mixed tree belts framing the approach, with a clear sight line on both roads.
    const beltCount=resolvedQuality==='lite'?46:resolvedQuality==='balanced'?100:155;
    for(let i=0;i<beltCount;i++) {
      const x=i%3===0 ? -100-r()*16 : i%3===1 ? -75+r()*17 : -58+r()*100;
      const z=i%3===2 ? -50-r()*12 : -65+r()*106;
      if(onAccess(x,z)) continue;
      if(i%11===0) addPalm(x,z,.86+r()*.38);
      else addTree(x,z,.65+r()*.85,i%4===0?1:0);
    }
    // Illustration only. Plant in the gaps alongside streets, never through a lot or junction.
    const clear=(x:number,z:number,margin:number)=>
      !ROAD_SEGMENTS.some(a=>Math.abs(a.u-x)<a.w/2+.025&&Math.abs(a.v-z)<a.l/2+.025)&&
      !plan.some(a=>Math.abs(a.u-x)<a.w/2+margin&&Math.abs(a.v-z)<a.l/2+margin);
    const spacing=resolvedQuality==='lite'?6.4:4.6;
    for(const street of ROAD_SEGMENTS){
      if(street.isHighway)continue;
      const vertical=street.l>street.w;
      const run=vertical?street.l:street.w;
      const verge=(vertical?street.w:street.l)*.5+.11;
      for(const side of [-1,1])for(let t=-run/2+1.3;t<run/2-1;t+=spacing+.75*r()){
        const x=street.u+(vertical?side*verge:t),z=street.v+(vertical?t:side*verge);
        if(!clear(x,z,.04)||Math.abs(z+32)<2||onAccess(x,z))continue;
        const scale=.22+r()*.15;
        if(street.isBoulevard||r()>.8)addPalm(x,z,scale+.08);
        else addTree(x,z,scale);
        for(const dx of [-.3,0,.3]){
          const sx=x+(vertical?0:dx),sz=z+(vertical?dx:0);
          if(clear(sx,sz,.65))shrubList.push({x:sx,y:getTerrainHeight(sx,sz)+.13,z:sz,s:.32+r()*.21,rot:r()*Math.PI});
        }
      }
    }
    // Grouped evergreen screens with clear breaks for the access road and view corridors.
    for(let i=0;i<(resolvedQuality==='lite'?90:160);i++){
      const side=i%3;
      const x=side===0?36+r()*10:side===1?-56-r()*7:-50+r()*90;
      const z=side===2?66+r()*8:-33+r()*95;
      if(onAccess(x,z)||!clear(x,z,1.5)||Math.hypot(x-44,z+22)<8)continue;
      addTree(x,z,.62+r()*.77);
    }
    // Galvanized dual-arm boulevard LED streetlamps inside median
    const lampCoords: Array<{ x: number; y: number; z: number; h: number }> = [];
    [-26, -15, 0, 12, 34, 48].forEach((z) => {
      lampCoords.push({ x: 0, y: getTerrainHeight(0, z) + 0.3, z, h: 4.1 });
    });
    // NH-48 median gantry lamps
    for (let z = -90; z <= 90; z += 18) {
      lampCoords.push({ x: NH48_X, y: getTerrainHeight(NH48_X, z) + 0.22, z, h: 5.2 });
    }

    // Subtle Indian roadside utility poles seated cleanly on road kerbs (never inside plots!)
    const utilCoords: Array<{ x: number; y: number; z: number }> = [];
    [-12, 4, 20, 38].forEach((z) => {
      utilCoords.push({ x: 9.75, y: getTerrainHeight(9.75, z), z });
      utilCoords.push({ x: -9.6, y: getTerrainHeight(-9.6, z), z });
    });

    return {
      allTrees: trees,
      broadList: trees.filter((t) => t.species === 0),
      acaciaList: trees.filter((t) => t.species === 1),
      palms: palmList,
      shrubs: shrubList,
      lamps: lampCoords,
      utilPoles: utilCoords.filter(p=>!nearLot(p.x,p.z,.6)),
    };
  }, [resolvedQuality]);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const tints = [
      new THREE.Color('#dce1ae'),
      new THREE.Color('#e7d591'),
      new THREE.Color('#b4c797'),
      new THREE.Color('#cece8c'),
    ];

    allTrees.forEach((tr, i) => {
      if (trunkRef.current) {
        dummy.position.set(tr.x, tr.y, tr.z);
        dummy.rotation.set(0, tr.rot, 0);
        dummy.scale.set(tr.s, tr.s*(.76+.44*Math.sin(tr.rot)**2), tr.s*(.8+.3*Math.cos(tr.rot)**2));
        dummy.updateMatrix();
        trunkRef.current.setMatrixAt(i, dummy.matrix);
      }
    });
    if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true;

    broadList.forEach((tr, i) => {
      if (broadRef.current) {
        dummy.position.set(tr.x, tr.y, tr.z);
        dummy.rotation.set(0, tr.rot, 0);
        dummy.scale.set(tr.s, tr.s*(.76+.44*Math.sin(tr.rot)**2), tr.s*(.8+.3*Math.cos(tr.rot)**2));
        dummy.updateMatrix();
        broadRef.current.setMatrixAt(i, dummy.matrix);
        broadRef.current.setColorAt(i, tints[i % tints.length].clone().multiplyScalar(.87+.24*Math.sin(tr.rot*21)**2));
      }
    });
    if (broadRef.current) {
      broadRef.current.instanceMatrix.needsUpdate = true;
      if (broadRef.current.instanceColor) broadRef.current.instanceColor.needsUpdate = true;
    }

    acaciaList.forEach((tr, i) => {
      if (acaciaRef.current) {
        dummy.position.set(tr.x, tr.y, tr.z);
        dummy.rotation.set(0, tr.rot, 0);
        dummy.scale.set(tr.s, tr.s*(.76+.44*Math.sin(tr.rot)**2), tr.s*(.8+.3*Math.cos(tr.rot)**2));
        dummy.updateMatrix();
        acaciaRef.current.setMatrixAt(i, dummy.matrix);
        acaciaRef.current.setColorAt(i, tints[(i + 1) % tints.length].clone().multiplyScalar(.81+.33*Math.cos(tr.rot*13)**2));
      }
    });
    if (acaciaRef.current) {
      acaciaRef.current.instanceMatrix.needsUpdate = true;
      if (acaciaRef.current.instanceColor) acaciaRef.current.instanceColor.needsUpdate = true;
    }

    palms.forEach((p, i) => {
      if (palmTrunkRef.current) {
        dummy.position.set(p.x, p.y + 2.4 * p.s, p.z);
        dummy.rotation.set(0.045, p.rot, 0.035);
        dummy.scale.set(p.s, p.s, p.s);
        dummy.updateMatrix();
        palmTrunkRef.current.setMatrixAt(i, dummy.matrix);
      }
      if (palmCrownRef.current) {
        dummy.position.set(p.x + 0.12 * p.s, p.y + 4.8 * p.s, p.z);
        dummy.rotation.set(0, p.rot, 0);
        dummy.scale.set(p.s, p.s, p.s);
        dummy.updateMatrix();
        palmCrownRef.current.setMatrixAt(i, dummy.matrix);
      }
    });
    if (palmTrunkRef.current) palmTrunkRef.current.instanceMatrix.needsUpdate = true;
    if (palmCrownRef.current) palmCrownRef.current.instanceMatrix.needsUpdate = true;

    shrubs.forEach((sh, i) => {
      if (shrubRef.current) {
        dummy.position.set(sh.x, sh.y, sh.z);
        dummy.rotation.set(0, sh.rot, 0);
        dummy.scale.set(sh.s, sh.s, sh.s);
        dummy.updateMatrix();
        shrubRef.current.setMatrixAt(i, dummy.matrix);
      }
    });
    if (shrubRef.current) shrubRef.current.instanceMatrix.needsUpdate = true;

    let bulbIdx = 0;
    lamps.forEach((l, i) => {
      if (poleRef.current) {
        dummy.position.set(l.x, l.y + l.h / 2, l.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(0.075, l.h, 0.075);
        dummy.updateMatrix();
        poleRef.current.setMatrixAt(i, dummy.matrix);
      }
      if (armRef.current) {
        dummy.position.set(l.x, l.y + l.h, l.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(l.h > 4.5 ? 2.8 : 1.75, 0.08, 0.08);
        dummy.updateMatrix();
        armRef.current.setMatrixAt(i, dummy.matrix);
      }
      for (const sx of [-1, 1]) {
        if (bulbRef.current) {
          dummy.position.set(l.x + sx * (l.h > 4.5 ? 1.32 : 0.82), l.y + l.h - 0.06, l.z);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(0.46, 0.09, 0.22);
          dummy.updateMatrix();
          bulbRef.current.setMatrixAt(bulbIdx++, dummy.matrix);
        }
      }
    });
    if (poleRef.current) poleRef.current.instanceMatrix.needsUpdate = true;
    if (armRef.current) armRef.current.instanceMatrix.needsUpdate = true;
    if (bulbRef.current) bulbRef.current.instanceMatrix.needsUpdate = true;

    utilPoles.forEach((u, i) => {
      if (utilPoleRef.current) {
        dummy.position.set(u.x, u.y + 2.25, u.z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(0.09, 4.5, 0.09);
        dummy.updateMatrix();
        utilPoleRef.current.setMatrixAt(i, dummy.matrix);
      }
    });
    if (utilPoleRef.current) utilPoleRef.current.instanceMatrix.needsUpdate = true;
    // The initial render can cache the unit mesh at the origin. Refit after instancing
    // so a portrait camera aimed at the highway still renders the outer woodland.
    for(const ref of [trunkRef,broadRef,acaciaRef,palmTrunkRef,palmCrownRef,shrubRef,poleRef,armRef,bulbRef,utilPoleRef]){
      ref.current?.computeBoundingSphere();
    }
  }, [allTrees, broadList, acaciaList, palms, shrubs, lamps, utilPoles]);

  const calm=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  // Subtle living breeze sway (skipped in lite tier)
  useFrame(({ clock }) => {
    if (calm||resolvedQuality === 'lite') return;
    const t = clock.getElapsedTime();
    if(acaciaRef.current)acaciaRef.current.position.z=Math.sin(t*.92)*.055;
    if(shrubRef.current)shrubRef.current.position.x=Math.sin(t*1.1)*.018;
    if (broadRef.current) {
      broadRef.current.position.x = Math.sin(t * 0.65) * 0.045;
      broadRef.current.position.z = Math.cos(t * 0.48) * 0.03;
    }
    if (palmCrownRef.current) {
      palmCrownRef.current.position.x = Math.sin(t * 0.82) * 0.065;
    }
  });

  // Batch terrain-following contact shadows into one mesh, even on the lite tier.
  const contacts=useMemo(()=>{
    const verts:number[]=[],uv:number[]=[],idx:number[]=[];
    for(const tree of [...allTrees,...palms]){
      const i=verts.length/3;
      for(const [a,b] of [[-1,-1],[-1,1],[1,1],[1,-1]]){
        const x=tree.x+a*tree.s*2.45,z=tree.z+b*tree.s*2.45;
        verts.push(x,getTerrainHeight(x,z)+.08,z);uv.push(a,b)
      }
      idx.push(i,i+1,i+2,i,i+2,i+3);
    }
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(idx);
    return geo;
  },[allTrees,palms]);
  useEffect(()=>()=>contacts.dispose(),[contacts]);
  const lampIntensity = mood === 'night' ? 3.2 : mood === 'golden' ? 1.45 : 0.1;

  return (
    <group>
      <mesh geometry={contacts}>
        <shaderMaterial transparent depthWrite={false}
          vertexShader="varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
          fragmentShader="varying vec2 v; void main(){gl_FragColor=vec4(.012,.017,.007,.4*(1.-smoothstep(.0,.97,length(v))));}"/>
      </mesh>
      {/* Organic Multi-Branching Tree Trunks (CC0 bark_brown_02 PBR!) */}
      <instancedMesh
        ref={trunkRef}
        args={[trunkGeo, undefined, allTrees.length]}
        castShadow={resolvedQuality !== 'lite'}
      >
        <meshStandardMaterial
          map={textures.barkDiff}
          normalMap={textures.barkNor}
          color="#6e5a48"
          roughness={0.94}
        />
      </instancedMesh>

      {/* Lush Alpha-Tested Broadleaf Foliage Cards */}
      <instancedMesh
        ref={broadRef}
        args={[broadGeo, undefined, broadList.length]}
        castShadow={resolvedQuality !== 'lite'}
        receiveShadow
      >
        <meshStandardMaterial
          map={textures.broadleafCard}
          alphaTest={0.29} onBeforeCompile={leafLight}
          side={THREE.DoubleSide}
          roughness={0.78}
        />
      </instancedMesh>

      {/* Airy Dharwad Hillside Acacia / Tamarind Foliage Cards */}
      <instancedMesh
        ref={acaciaRef}
        args={[acaciaGeo, undefined, acaciaList.length]}
        castShadow={resolvedQuality === 'ultra'}
        receiveShadow
      >
        <meshStandardMaterial
          map={textures.acaciaCard}
          alphaTest={0.29} onBeforeCompile={leafLight}
          side={THREE.DoubleSide}
          roughness={0.8}
        />
      </instancedMesh>

      {/* Royal / Areca Palms (Curved Pinnate Alpha-Cutout Fronds!) */}
      <instancedMesh
        ref={palmTrunkRef}
        args={[undefined, undefined, palms.length]}
        castShadow={resolvedQuality !== 'lite'}
      >
        <cylinderGeometry args={[0.11, 0.21, 5.0, 7]} />
        <meshStandardMaterial map={textures.barkDiff} color="#8c7f70" roughness={0.92} />
      </instancedMesh>
      <instancedMesh
        ref={palmCrownRef}
        args={[palmCrownGeo, undefined, palms.length]}
        castShadow={resolvedQuality !== 'lite'}
      >
        <meshStandardMaterial
          map={textures.palmFrondCard}
          alphaTest={0.38} onBeforeCompile={leafLight} color="#bbb79b"
          side={THREE.DoubleSide}
          roughness={0.72}
        />
      </instancedMesh>

      {/* Flowering Rose / Bougainvillea Boulevard Planter Shrubs */}
      <instancedMesh ref={shrubRef} args={[shrubGeo, undefined, shrubs.length]}>
        <meshStandardMaterial
          map={textures.bougainvilleaCard}
          alphaTest={0.4}
          side={THREE.DoubleSide}
          roughness={0.8}
        />
      </instancedMesh>

      {/* Galvanized Dual-Arm Boulevard & Highway Streetlamps */}
      <instancedMesh ref={poleRef} args={[undefined, undefined, lamps.length]}>
        <cylinderGeometry args={[0.85, 1.2, 1, 7]} />
        <meshStandardMaterial color="#64748b" roughness={0.42} metalness={0.72} />
      </instancedMesh>
      <instancedMesh ref={armRef} args={[undefined, undefined, lamps.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#475569" roughness={0.4} metalness={0.75} />
      </instancedMesh>
      <instancedMesh ref={bulbRef} args={[undefined, undefined, lamps.length * 2]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#fff9e6"
          emissive="#ffdfa0"
          emissiveIntensity={lampIntensity}
          toneMapped={false}
        />
      </instancedMesh>

      {/* Subtle Roadside Utility Poles */}
      <instancedMesh ref={utilPoleRef} args={[undefined, undefined, utilPoles.length]}>
        <cylinderGeometry args={[0.7, 1.0, 1, 6]} />
        <meshStandardMaterial color="#8c8a85" roughness={0.8} />
      </instancedMesh>

      {/* Warm Boulevard Night/Golden Lighting Pools */}
      {mood !== 'day' && resolvedQuality !== 'lite' && (
        <>
          <pointLight
            position={[0, getTerrainHeight(0, -24) + 5.2, -24]}
            color="#ffdba1"
            intensity={mood === 'night' ? 32 : 10}
            distance={26}
            decay={2}
          />
          <pointLight
            position={[0, getTerrainHeight(0, 10) + 5.2, 10]}
            color="#ffdba1"
            intensity={mood === 'night' ? 28 : 8}
            distance={26}
            decay={2}
          />
          <pointLight
            position={[0, getTerrainHeight(0, 44) + 5.2, 44]}
            color="#ffdba1"
            intensity={mood === 'night' ? 28 : 8}
            distance={26}
            decay={2}
          />
        </>
      )}
    </group>
  );
}
