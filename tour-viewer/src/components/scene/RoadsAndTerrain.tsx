import {asphalt,Kerbs} from './RoadFinish';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  FEEDER_CURVE_PTS,
  NH48_X,
  OUTER_BOUNDARY_PTS,
  ROAD_SEGMENTS,
  type RoadSegment,
} from '../../data/layoutGeometry';
import { getTerrainHeight } from '../../data/terrainHeight';
import type { AssetTexturePack } from '../../utils/textures';
import { useAuroraStore } from '../../store/useAuroraStore';

interface RoadsAndTerrainProps {
  textures: AssetTexturePack;
}

/**
 * Builds a subdivided ribbon/slab mesh whose top conforms accurately to getTerrainHeight(u, v).
 */
function buildConformingRoadGeo(
  u: number,
  v: number,
  w: number,
  l: number,
  yOffset: number,
  segW: number,
  segL: number
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(w, l, segW, segL);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const lx = pos.getX(i) + u;
    const lz = pos.getZ(i) + v;
    pos.setXYZ(i, lx, getTerrainHeight(lx, lz) + yOffset, lz);
    // World-scale consistent UV tiling so aggregate doesn't stretch on long vs short roads
    uv.setXY(i, lx / 10, lz / 10);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildFeederGeo(
  points: THREE.Vector3[],
  width: number,
  yOffset: number,
  lateralOffset = 0
): THREE.BufferGeometry {
  const pts: number[] = [];
  const uvs: number[] = [];
  const idx: number[] = [];
  let accum = 0;
  points.forEach((p, i) => {
    if (i > 0) accum += p.distanceTo(points[i - 1]);
    const next = points[Math.min(i + 1, points.length - 1)];
    const prev = points[Math.max(i - 1, 0)];
    const dir = next.clone().sub(prev).normalize();
    for (const [k, t] of [
      [0, lateralOffset - width / 2],
      [1, lateralOffset + width / 2],
    ] as Array<[number, number]>) {
      const wx = p.x + t * dir.z;
      const wz = p.z - t * dir.x;
      const wy = getTerrainHeight(wx, wz) + yOffset;
      pts.push(wx, wy, wz);
      uvs.push(k, accum / 10);
    }
    if (i > 0) {
      const n = i * 2;
      // Cross the tangent with the lateral vector so the top faces up.
      idx.push(n - 2, n, n - 1, n, n + 1, n - 1);
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function hash2(x: number, z: number): number {
  const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

function fbm(x: number, z: number): number {
  let val = 0;
  let amp = 0.5;
  let freq = 0.025;
  for (let o = 0; o < 3; o++) {
    const xi = Math.floor(x * freq);
    const zi = Math.floor(z * freq);
    const xf = x * freq - xi;
    const zf = z * freq - zi;
    const u = xf * xf * (3 - 2 * xf);
    const w = zf * zf * (3 - 2 * zf);
    const a = hash2(xi, zi);
    const b = hash2(xi + 1, zi);
    const c = hash2(xi, zi + 1);
    const d = hash2(xi + 1, zi + 1);
    val += amp * (a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w);
    freq *= 2.05;
    amp *= 0.5;
  }
  return val;
}

export function RoadsAndTerrain({ textures }: RoadsAndTerrainProps) {
  const mood = useAuroraStore((s) => s.mood);
  const viewMode = useAuroraStore((s) => s.viewMode);
  const resolvedQuality = useAuroraStore((s) => s.resolvedQuality);
  const dashRef = useRef<THREE.InstancedMesh | null>(null);
  const nhDashRef = useRef<THREE.InstancedMesh | null>(null);
  const fencePostRef = useRef<THREE.InstancedMesh | null>(null);
  const fenceRailRef = useRef<THREE.InstancedMesh | null>(null);

  // Terrain mesh with rich Dharwad lateritic red soil + natural agricultural field vertex blending
  const terrainGeo = useMemo(() => {
    const segs = resolvedQuality === 'ultra' ? 208 : resolvedQuality === 'balanced' ? 168 : 124;
    const geo = new THREE.PlaneGeometry(540, 540, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);

    const colLaterite = new THREE.Color('#a45a3c'); // Rich Dharwad reddish-brown lateritic soil
    const colDrySoil = new THREE.Color('#c2916c'); // Sunlit dry sandy laterite
    const colMeadow = new THREE.Color('#659344'); // Lush Deccan hillside olive green
    const colFieldDark = new THREE.Color('#396235'); // Forested ridge & green crop fields
    const colFieldPale = new THREE.Color('#91af54'); // Sunlit dry meadow grass
    const colRock = new THREE.Color('#9c8772'); // Exposed ridge rock cut
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getTerrainHeight(x, z);
      pos.setY(i, y);

      const n = fbm(x, z);
      const n2 = fbm(x + 120, z - 85);

      const inEnclave = x > -56 && x < 34 && z > -38 && z < 64;
      const inEnclaveMargin = x > -62 && x < 42 && z > -46 && z < 70;
      const onTankRidge = Math.hypot(x - 45, z + 22) < 13;

      if (inEnclave) {
        tmp.copy(colLaterite).lerp(colDrySoil, Math.max(0, n - 0.32) * 1.15).lerp(colMeadow,.5+n2*.28);
        if (n2 > 0.54) {
          tmp.lerp(colFieldDark, (n2 - 0.54) * 1.16);
        }
      } else if (onTankRidge) {
        tmp.copy(colRock).lerp(colLaterite, 0.38 + n * 0.32);
      } else if (inEnclaveMargin) {
        tmp.copy(colFieldDark).lerp(colMeadow, 0.44 + n * 0.52);
      } else {
        // Lush green Dharwad valley hills & subtle agricultural patchwork (drone-1/2-poster.jpg!)
        const patch = Math.sin(x * 0.042) * Math.cos(z * 0.038);
        if (patch > 0.52 && n2 > 0.56) {
          tmp.copy(colMeadow).lerp(colFieldPale, .67);
        } else if (patch < -0.1) {
          tmp.copy(colFieldDark).lerp(colMeadow, n * 0.85);
        } else {
          tmp.copy(colMeadow).lerp(colFieldPale, n * 0.85);
        }
        if (y > 6) {
          tmp.lerp(colFieldDark, Math.min(0.6, (y - 6) / 14));
        }
      }

      // Keep the plot soil and rock cuts exposed, blending into grass at the irregular site edge.
      if(inEnclave && ((x < -33 && z < -17) || (x < -43 && z < 1) ||
         (x < -48 && z < 21) || (x < -28 && z > 46) || (x<0 && z>51))) {
        tmp.copy(colFieldDark).lerp(colMeadow,.35+n*.6);
      }
      const falloff=THREE.MathUtils.smoothstep(Math.hypot(x,z),92,202);
      const ridge=THREE.MathUtils.smoothstep(Math.abs(z),115,184);
      if(ridge>0)pos.setY(i,y+ridge*falloff*(9+8*Math.sin(x*.041+z*.016)+6*n));
      if(!inEnclave)tmp.lerp(colDrySoil,.14*(1+Math.cos(x*.23+z*.18+n*4)));
      tmp.multiplyScalar(.94+.14*n2);
      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, [resolvedQuality]);

  // Ground-conforming road asphalt + kerb/shoulder geometries
  const roadGeos = useMemo(() => {
    return ROAD_SEGMENTS.map((r: RoadSegment) => {
      const segW = Math.max(2, Math.round(r.w / 3));
      const segL = Math.max(2, Math.round(r.l / 3));
      const surface=buildConformingRoadGeo(r.u,r.v,r.w,r.l,r.isBoulevard?.154:r.vertical?.15:.145,segW,segL);
      const {position,uv}=surface.attributes;
      for(let k=0;k<position.count;k++) uv.setX(k,r.vertical?r.w/2-Math.abs(position.getX(k)-r.u):r.l/2-Math.abs(position.getZ(k)-r.v));
      return {
        road:r,
        asphalt:surface,
        kerb: buildConformingRoadGeo(r.u, r.v, r.w + 0.55, r.l + 0.55, 0.115, segW, segL),
        shoulder: buildConformingRoadGeo(r.u, r.v, r.w + 1.55, r.l + 1.55, 0.075, segW, segL),
      };
    });
  }, []);

  // Boulevard chamfered central planter median (matching oct-central-median-rose-garden.jpg!)
  const medianGeos = useMemo(() => {
    const sections = [
      { v: -20.5, l: 22 },
      { v: 8.5, l: 28 },
      { v: 41.5, l: 26 },
    ];
    return sections.map((s) => ({
      curb: buildConformingRoadGeo(0, s.v, 0.92, s.l, 0.34, 2, 10),
      soil: buildConformingRoadGeo(0, s.v, 0.68, s.l - 0.35, 0.36, 2, 10),
    }));
  }, []);

  // NH-48 divided national highway + feeder curve
  const nhGeos = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      FEEDER_CURVE_PTS.map(([x, z]) => new THREE.Vector3(x, 0, z))
    );
    const pts = curve.getSpacedPoints(96);
    return {
      shoulder: buildConformingRoadGeo(NH48_X, 0, 17.5, 220, 0.05, 4, 48),
      asphalt: buildConformingRoadGeo(NH48_X, 0, 14.4, 220, 0.11, 4, 48),
      median: buildConformingRoadGeo(NH48_X, 0, 1.25, 220, 0.25, 2, 48),
      feeder: buildFeederGeo(pts, 4.8, 0.164),
      leftLine: buildFeederGeo(pts.slice(5,-4), .09, .182, -2.14),
      rightLine: buildFeederGeo(pts.slice(5,-4), .09, .182, 2.14),
      feederShoulder: buildFeederGeo(pts, 6.2, 0.085),
    };
  }, []);

  // Subtle architectural masterplan outer boundary line (non-neon!)
  const boundaryLine = useMemo(() => {
    const pts = OUTER_BOUNDARY_PTS.map(([x, z]) => new THREE.Vector3(x, getTerrainHeight(x, z) + 0.28, z));
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: '#f7f4ed',
      transparent: true,
      opacity: 0.45,
    });
    return new THREE.Line(geo, mat);
  }, []);

  // Subtle dashed centerlines on major roads only (real Indian site roads have clean unstriped or sparse dashes)
  const dashMatrices = useMemo(() => {
    const list: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    ROAD_SEGMENTS.forEach((r) => {
      if (!r.isHighway && !r.isBoulevard) return;
      if (r.vertical) {
        for (let z = r.v - r.l * 0.46; z < r.v + r.l * 0.46; z += 4.5) {
          if (Math.abs(z - -20.5) < 11.5 || Math.abs(z - 8.5) < 14.5 || Math.abs(z - 41.5) < 13.5) continue;
          dummy.position.set(r.u, getTerrainHeight(r.u, z) + 0.165, z);
          dummy.rotation.set(-Math.PI / 2, 0, 0);
          dummy.scale.set(0.14, 1.8, 1);
          dummy.updateMatrix();
          list.push(dummy.matrix.clone());
        }
      } else {
        for (let x = r.u - r.w * 0.46; x < r.u + r.w * 0.46; x += 4.8) {
          dummy.position.set(x, getTerrainHeight(x, r.v) + 0.165, r.v);
          dummy.rotation.set(-Math.PI / 2, 0, 0);
          dummy.scale.set(2.0, 0.14, 1);
          dummy.updateMatrix();
          list.push(dummy.matrix.clone());
        }
      }
    });
    return list;
  }, []);

  const nhDashMatrices = useMemo(() => {
    const list: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    for (const side of [-1, 1]) {
      for (let z = -102; z < 104; z += 5.5) {
        const x = NH48_X + side * 3.7;
        dummy.position.set(x, getTerrainHeight(x, z) + 0.13, z);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.scale.set(0.12, 2.5, 1);
        dummy.updateMatrix();
        list.push(dummy.matrix.clone());
      }
    }
    return list;
  }, []);

  // Perimeter horizontal-rail frontage fence matching welcome-gate-sunset.jpg!
  const { fencePosts, fenceRails } = useMemo(() => {
    const posts: THREE.Matrix4[] = [];
    const rails: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    const spans: Array<[number, number]> = [
      [-31.5, -4.4],
      [4.4, 32.5],
    ];
    spans.forEach(([x0, x1]) => {
      const z = -36.1;
      for (let x = x0; x <= x1; x += 2.6) {
        const y = getTerrainHeight(x, z);
        dummy.position.set(x, y + 0.72, z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(0.12, 1.38, 0.12);
        dummy.updateMatrix();
        posts.push(dummy.matrix.clone());
      }
      const len = x1 - x0;
      const cx = (x0 + x1) / 2;
      const cy = getTerrainHeight(cx, z);
      for (const ry of [0.42, 0.78, 1.14]) {
        dummy.position.set(cx, cy + ry, z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(len, 0.08, 0.06);
        dummy.updateMatrix();
        rails.push(dummy.matrix.clone());
      }
    });
    return { fencePosts: posts, fenceRails: rails };
  }, []);

  useEffect(() => {
    if (dashRef.current) {
      dashMatrices.forEach((m, i) => dashRef.current!.setMatrixAt(i, m));
      dashRef.current.instanceMatrix.needsUpdate = true;
      dashRef.current.computeBoundingSphere();
    }
    if (nhDashRef.current) {
      nhDashMatrices.forEach((m, i) => nhDashRef.current!.setMatrixAt(i, m));
      nhDashRef.current.instanceMatrix.needsUpdate = true;
      nhDashRef.current.computeBoundingSphere();
    }
    if (fencePostRef.current) {
      fencePosts.forEach((m, i) => fencePostRef.current!.setMatrixAt(i, m));
      fencePostRef.current.instanceMatrix.needsUpdate = true;
      fencePostRef.current.computeBoundingSphere();
    }
    if (fenceRailRef.current) {
      fenceRails.forEach((m, i) => fenceRailRef.current!.setMatrixAt(i, m));
      fenceRailRef.current.instanceMatrix.needsUpdate = true;
      fenceRailRef.current.computeBoundingSphere();
    }
  }, [dashMatrices, nhDashMatrices, fencePosts, fenceRails]);

  useEffect(() => {
    return () => {
      terrainGeo.dispose();
      roadGeos.forEach((r) => {
        r.asphalt.dispose();
        r.kerb.dispose();
        r.shoulder.dispose();
      });
      medianGeos.forEach((m) => {
        m.curb.dispose();
        m.soil.dispose();
      });
      Object.values(nhGeos).forEach((g) => g.dispose());
      boundaryLine.geometry.dispose();
      (boundaryLine.material as THREE.Material).dispose();
    };
  }, [terrainGeo, roadGeos, medianGeos, nhGeos, boundaryLine]);

  // Natural charcoal-slate tint multiplied over Poly Haven asphalt_02 diffuse (never pure black!)
  const asphaltTint = mood === 'night' ? '#6a7078' : mood === 'golden' ? '#c7c6c2' : '#ceccc6';

  return (
    <group>
      {/* Realistic Dharwad Lateritic Hillside Terrain with CC0 PBR normal + roughness + vertex color blending */}
      <mesh geometry={terrainGeo} receiveShadow>
        <meshStandardMaterial
          vertexColors
          onBeforeCompile={shader=>{
            shader.uniforms.turfMap={value:textures.grassDiff};
            shader.fragmentShader='uniform sampler2D turfMap;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
              vec3 earth = texture2D(map, vMapUv * 1.7).rgb;
              vec3 grass = texture2D(turfMap, vMapUv * 1.9).rgb;
              float grain = texture2D(turfMap, vMapUv * .27).g;
              float edge = smoothstep(-.08,.055,vColor.g - vColor.r + (grain-.25)*.18);
              diffuseColor.rgb *= mix(vec3(dot(earth,vec3(.34,.5,.16)))*1.9+.1, vec3(dot(grass,vec3(.27,.56,.17))*2.8+.32), edge);
            `);
          }}
          map={textures.lateriteDiff}
          normalMap={textures.lateriteNor}
          normalScale={new THREE.Vector2(0.55, 0.55)}
          roughnessMap={textures.lateriteRough}
          roughness={0.96}
          metalness={0}
        />
      </mesh>

      <Kerbs textures={textures}/>
      {/* Enclave Roads (crushed-gravel shoulder + cream concrete kerb + real asphalt_02 PBR!) */}
      {roadGeos.map((rg, idx) => (
        <group key={idx}>
          <mesh geometry={rg.shoulder} receiveShadow>
            <meshStandardMaterial
              map={textures.gravelDiff}
              normalMap={textures.gravelNor}
              normalScale={new THREE.Vector2(0.45, 0.45)}
              color="#c89f7e"
              roughness={0.96}
            />
          </mesh>
          <mesh geometry={rg.kerb} receiveShadow>
            <meshStandardMaterial
              map={textures.paverDiff}
              color="#dfd9cb"
              roughness={0.86}
            />
          </mesh>
          <mesh geometry={rg.asphalt} receiveShadow>
            <meshStandardMaterial onBeforeCompile={asphalt}
              map={textures.asphaltDiff}
              normalMap={textures.asphaltNor}
              normalScale={new THREE.Vector2(0.75, 0.75)}
              roughnessMap={textures.asphaltRough}
              color={asphaltTint}
              roughness={0.88}
              metalness={0.04}
            />
          </mesh>
        </group>
      ))}

      {/* 18m Boulevard Chamfered Concrete Planter Median */}
      {medianGeos.map((m, i) => (
        <group key={`med-${i}`}>
          <mesh geometry={m.curb} receiveShadow castShadow>
            <meshStandardMaterial map={textures.paverDiff} color="#b4aca0" roughness={0.84} />
          </mesh>
          <mesh geometry={m.soil} receiveShadow>
            <meshStandardMaterial
              map={textures.lateriteDiff}
              color="#9a5234"
              roughness={0.96}
            />
          </mesh>
        </group>
      ))}

      {/* Subtle Road Centerline Dashes */}
      <instancedMesh ref={dashRef} args={[undefined, undefined, dashMatrices.length]}>
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial color="#e8e2ce" roughness={0.78} />
      </instancedMesh>

      {/* NH-48 / NH-67 Divided Highway & Natural Feeder Approach */}
      <group>
        <mesh geometry={nhGeos.shoulder} receiveShadow>
          <meshStandardMaterial map={textures.gravelDiff} color="#b9aa90" roughness={0.94} />
        </mesh>
        <mesh geometry={nhGeos.asphalt} receiveShadow>
          <meshStandardMaterial
            map={textures.asphaltDiff}
            normalMap={textures.asphaltNor}
            roughnessMap={textures.asphaltRough}
            color={asphaltTint}
            roughness={0.86}
          />
        </mesh>
        <mesh geometry={nhGeos.median} receiveShadow>
          <meshStandardMaterial color="#586e42" roughness={0.94} />
        </mesh>
        <mesh geometry={nhGeos.feederShoulder} receiveShadow>
          <meshStandardMaterial map={textures.gravelDiff} color="#c0a587" roughness={0.95} />
        </mesh>
        <mesh geometry={nhGeos.feeder} receiveShadow>
          <meshStandardMaterial
            map={textures.asphaltDiff}
            normalMap={textures.asphaltNor}
            color={asphaltTint}
            roughness={0.88}
          />
        </mesh>
        <mesh geometry={nhGeos.leftLine} receiveShadow><meshStandardMaterial color="#f3ecce" /></mesh>
        <mesh geometry={nhGeos.rightLine} receiveShadow><meshStandardMaterial color="#f3ecce" /></mesh>
        <instancedMesh ref={nhDashRef} args={[undefined, undefined, nhDashMatrices.length]}>
          <planeGeometry args={[1, 1]} />
          <meshStandardMaterial color="#efe9d6" roughness={0.72} />
        </instancedMesh>
      </group>

      {/* Frontage Horizontal-Rail Boundary Fence (matching welcome-gate-sunset.jpg!) */}
      <instancedMesh ref={fencePostRef} args={[undefined, undefined, fencePosts.length]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#5d422d" roughness={0.72} metalness={0.25} />
      </instancedMesh>
      <instancedMesh ref={fenceRailRef} args={[undefined, undefined, fenceRails.length]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#734b2c" roughness={0.68} metalness={0.2} />
      </instancedMesh>

      {/* Subtle architectural masterplan outer perimeter line (only shown in Masterplan or Availability) */}
      {(viewMode === 'masterplan' || viewMode === 'availability') && (
        <primitive object={boundaryLine} />
      )}
    </group>
  );
}
