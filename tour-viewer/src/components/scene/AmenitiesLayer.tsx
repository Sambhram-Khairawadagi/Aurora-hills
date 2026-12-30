import {Pavilion,Planting} from './Architecture';
import {MeshReflectorMaterial} from '@react-three/drei';
import { useEffect, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  localToWorld, ENTRANCE_POS,
  SITE_OFFICE_POS,
  WATER_TANK_POS,
  WEST_PARKS,
} from '../../data/layoutGeometry';
import { getTerrainHeight } from '../../data/terrainHeight';
import { createEntranceSignTexture, type AssetTexturePack } from '../../utils/textures';
import { useAuroraStore } from '../../store/useAuroraStore';

interface AmenitiesLayerProps {
  textures: AssetTexturePack;
}

export function AmenitiesLayer({ textures }: AmenitiesLayerProps) {
  const settings = useAuroraStore((s) => s.settings);
  const mood = useAuroraStore((s) => s.mood);
  const selectPlot = useAuroraStore((s) => s.selectPlot);
  const selectedPlotId = useAuroraStore((s) => s.selectedPlotId);
  const tier=useAuroraStore(s=>s.resolvedQuality);
  const calm=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[]);

  const signTex = useMemo(
    () => createEntranceSignTexture(settings.title, settings.subtitle),
    [settings.title, settings.subtitle]
  );
  useEffect(() => () => signTex.dispose(), [signTex]);

  const pool=useMemo(()=>new THREE.Vector3(...localToWorld(22.9,57.75,3.5)),[]);
  const [nearWater,setNearWater]=useState(false);
  useFrame(({ clock,camera }) => {
    // Only pay for a second scene render near the deck. Hysteresis avoids swaps at the boundary.
    const distance=camera.position.distanceToSquared(pool);
    if(!nearWater&&distance<39*39)setNearWater(true);
    else if(nearWater&&distance>47*47)setNearWater(false);
    const t = calm ? 0 : clock.getElapsedTime();
    textures.waterNormal.offset.x = t * 0.032;
    textures.waterNormal.offset.y = t * 0.022;
  });

  const entranceY = getTerrainHeight(ENTRANCE_POS[0], ENTRANCE_POS[1]);
  const tankY = getTerrainHeight(WATER_TANK_POS[0], WATER_TANK_POS[1]);
  const officeY = getTerrainHeight(SITE_OFFICE_POS[0], SITE_OFFICE_POS[1]);
  const parkY = getTerrainHeight(21.25, 39.25);
  const clubY = getTerrainHeight(16.8, 56.2);


  const signGlow = mood === 'night' ? 1.18 : mood === 'golden' ? 0.65 : 0.38;

  return (
    <group>
      {/* ─── GRAND WELCOME ENTRANCE GATEWAY ─── */}
      <group position={[ENTRANCE_POS[0], entranceY, ENTRANCE_POS[1]]}>
        {[-3.9, 3.9].map((x) => (
          <group key={x}>
            {/* Stepped limestone pedestal */}
            <mesh position={[x, 0.35, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.65, 0.7, 1.75]} />
              <meshStandardMaterial map={textures.paverDiff} color="#d9d1c0" roughness={0.8} />
            </mesh>
            {/* Main stone-clad pier */}
            <mesh position={[x, 2.95, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.25, 4.7, 1.32]} />
              <meshStandardMaterial map={textures.paverDiff} normalMap={textures.paverNor} color="#f8eada" roughness={0.6} />
            </mesh>
            {/* Vertical teak architectural slat */}
            <mesh position={[x, 2.85, 0]} castShadow>
              <boxGeometry args={[0.2, 4.3, 1.38]} />
              <meshStandardMaterial map={textures.teakDiff} normalMap={textures.teakNor} roughness={0.62} />
            </mesh>
            {/* Bronze cornice cap */}
            <mesh position={[x, 5.42, 0]} castShadow>
              <boxGeometry args={[1.52, 0.28, 1.6]} />
              <meshStandardMaterial color="#1f2924" roughness={0.4} metalness={0.5} />
            </mesh>
            {/* Warm uplight fixture */}
            <mesh position={[x * 0.78, 0.18, -0.9]}>
              <cylinderGeometry args={[0.1, 0.12, 0.22, 8]} />
              <meshStandardMaterial
                color="#fef3c7"
                emissive="#fbbf24"
                emissiveIntensity={mood === 'night' ? 2.4 : mood === 'golden' ? 0.8 : 0.1}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}

        {/* Deep cantilevered architectural header beam */}
        <mesh position={[0, 5.2, 0]} castShadow>
          <boxGeometry args={[9.8, 1.78, 1.05]} />
          <meshStandardMaterial color="#102F26" roughness={0.45} metalness={0.32} />
        </mesh>
        {/* Champagne gold soffit band */}
        <mesh position={[0, 4.26, 0]}>
          <boxGeometry args={[9.95, 0.12, 1.15]} />
          <meshStandardMaterial color="#BE9B61" roughness={0.32} metalness={0.72} />
        </mesh>
        <mesh position={[0, 6.12, 0]}>
          <boxGeometry args={[9.95, 0.1, 1.15]} />
          <meshStandardMaterial color="#BE9B61" roughness={0.32} metalness={0.72} />
        </mesh>
        {[-1,1].map(side=><group key={side}>
          {[1.1,2.1,3.1,4.1].map(h=><mesh key={h} position={[3.9*side,h,0]}>
            <boxGeometry args={[1.265,.029,1.335]}/><meshStandardMaterial color="#76604d" roughness={.52}/>
          </mesh>)}
          <mesh position={[3.9*side,.72,0]}><boxGeometry args={[1.66,.04,1.76]}/>
            <meshStandardMaterial color="#e0b065" emissive="#ffc979" emissiveIntensity={signGlow*2}/>
          </mesh>
        </group>)}
        {/* Dual dynamic branded signboards */}
        <mesh position={[0, 5.2, -0.55]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[8.5, 1.5]} />
          <meshStandardMaterial
            map={signTex}
            emissive="#102F26"
            emissiveMap={signTex}
            emissiveIntensity={signGlow}
            roughness={0.42}
          />
        </mesh>
        <mesh position={[0, 5.2, 0.55]}>
          <planeGeometry args={[8.5, 1.5]} />
          <meshStandardMaterial
            map={signTex}
            emissive="#102F26"
            emissiveMap={signTex}
            emissiveIntensity={signGlow}
            roughness={0.42}
          />
        </mesh>
        {/* Security kiosk beside entrance */}
        <group position={[5.9, 0, 1.2]}>
          <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.9, 2.5, 1.8]} />
            <meshStandardMaterial map={textures.paverDiff} color="#cbb79d" roughness={0.78} />
          </mesh>
          <mesh position={[0, 2.58, 0]} castShadow>
            <boxGeometry args={[2.35, 0.18, 2.25]} />
            <meshStandardMaterial color="#1f2924" roughness={0.45} metalness={0.4} />
          </mesh>
          <mesh position={[0, 1.54, 0]}>
            <boxGeometry args={[1.95, 1.1, 1.85]} />
            <meshStandardMaterial
              color="#516067" emissive="#fbbf24"
              emissiveIntensity={mood==='night'?.64:.015}
              roughness={0.16} metalness={0.65}
            />
          </mesh>
          {[-1,1].map(side=><group key={side}>
            <mesh position={[side*.9,1.35,0]} castShadow>
              <boxGeometry args={[.18,2.38,1.93]}/><meshStandardMaterial map={textures.teakDiff}/>
            </mesh>
            <mesh position={[0,1.54+side*.57,0]}>
              <boxGeometry args={[2.03,.06,1.96]}/><meshStandardMaterial color="#2e2a25"/>
            </mesh>
          </group>)}
          <mesh position={[0,1.54,0]}>
            <boxGeometry args={[.049,1.17,1.89]}/><meshStandardMaterial color="#282321"/>
          </mesh>
        </group>
      </group>

      {/* ─── ACTUAL SITE OFFICE CABIN (from site-office-infra.jpg) ─── */}
      <group position={[SITE_OFFICE_POS[0], officeY, SITE_OFFICE_POS[1]]}>
        <mesh position={[0, 0.12, 0]} receiveShadow>
          <boxGeometry args={[4.6, 0.2, 3.8]} />
          <meshStandardMaterial map={textures.paverDiff} color="#d6d0c0" roughness={0.86} />
        </mesh>
        <mesh position={[0, 1.15, 0.25]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 2.0, 2.1]} />
          <meshStandardMaterial color="#9c7e5d" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.35, 0.25]}>
          <boxGeometry args={[3.44, 0.45, 2.14]} />
          <meshStandardMaterial color="#e7e3d7" roughness={0.82} />
        </mesh>
        <mesh position={[0, 2.25, -0.05]} rotation={[0.08, 0, 0]} castShadow>
          <boxGeometry args={[4.1, 0.12, 3.1]} />
          <meshStandardMaterial color="#34404d" roughness={0.55} metalness={0.45} />
        </mesh>
        {/* Rooftop yellow water tank */}
        <mesh position={[-0.9, 2.75, 0.5]} castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.78, 12]} />
          <meshStandardMaterial color="#eab308" roughness={0.45} />
        </mesh>
      </group>

      {/* ─── ICONIC HILLTOP ELEVATED WATER RESERVOIR TANK (oct-hilltop-water-reservoir-boulevard.jpg) ─── */}
      <group position={[WATER_TANK_POS[0], tankY - 0.2, WATER_TANK_POS[1]]}>
        {/* Concrete compound plinth */}
        <mesh position={[0, 0.35, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[4.4, 4.9, 0.7, 16]} />
          <meshStandardMaterial color="#c9c2b2" roughness={0.88} />
        </mesh>
        {/* 6 slender RCC columns */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.9, 4.8, Math.sin(a) * 1.9]} castShadow>
              <cylinderGeometry args={[0.24, 0.28, 8.6, 10]} />
              <meshStandardMaterial color="#e8cf7a" roughness={0.78} />
            </mesh>
          );
        })}
        {/* Horizontal structural ring braces */}
        {[3.2, 5.8].map((ry) => (
          <mesh key={ry} position={[0, ry, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[1.9, 0.16, 8, 18]} />
            <meshStandardMaterial color="#dfbe5f" roughness={0.8} />
          </mesh>
        ))}
        {/* Flared conical tank bottom */}
        <mesh position={[0, 9.6, 0]} castShadow>
          <cylinderGeometry args={[3.5, 2.05, 1.5, 24]} />
          <meshStandardMaterial color="#d8a848" roughness={0.74} />
        </mesh>
        {/* Main cylindrical cream/yellow tank body */}
        <mesh position={[0, 11.75, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[3.5, 3.5, 2.9, 24]} />
          <meshStandardMaterial color="#efe09c" roughness={0.72} />
        </mesh>
        {/* Domed roof */}
        <mesh position={[0, 13.2, 0]} scale={[1, 0.28, 1]} castShadow>
          <sphereGeometry args={[3.52, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#f5ebc0" roughness={0.72} />
        </mesh>
        {/* Roof aviation warning light */}
        <mesh position={[0, 14.35, 0]}>
          <sphereGeometry args={[0.14, 8, 8]} />
          <meshStandardMaterial
            color="#ef4444"
            emissive="#ef4444"
            emissiveIntensity={mood === 'night' ? 3.0 : mood === 'golden' ? 1.2 : 0.2}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* ─── 3 WEST LANDSCAPED PARKS ─── */}
      {WEST_PARKS.map((p) => {
        const py = getTerrainHeight(p.u, p.v);
        return (
          <group key={p.id} position={[p.u, py, p.v]}>
            <mesh position={[0, 0.14, 0]} receiveShadow>
              <boxGeometry args={[p.w, 0.22, p.l]} />
              <meshStandardMaterial map={textures.grassDiff} normalMap={textures.grassNor} normalScale={new THREE.Vector2(.28,.28)} roughness={0.95} />
            </mesh>
            <mesh position={[0, 0.17, 0]} receiveShadow>
              <boxGeometry args={[p.w * 0.88, 0.22, 0.9]} />
              <meshStandardMaterial map={textures.paverDiff} roughness={0.86} />
            </mesh>
            <mesh position={[0, 0.17, 0]} receiveShadow>
              <boxGeometry args={[0.9, 0.22, p.l * 0.88]} />
              <meshStandardMaterial map={textures.paverDiff} roughness={0.86} />
            </mesh>
          </group>
        );
      })}

      {/* ─── PLOT 99: PLANNED GARDEN PARK (ILLUSTRATIVE LANDSCAPE) ─── */}
      <group
        position={[21.25, parkY, 39.25]}
        onClick={(e) => {
          e.stopPropagation();
          selectPlot('99', true);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <mesh position={[0, 0.15, 0]} receiveShadow>
          <boxGeometry args={[17.6, 0.26, 14.5]} />
          <meshStandardMaterial
            map={textures.grassDiff} normalMap={textures.grassNor} normalScale={new THREE.Vector2(.28,.28)}
            color={selectedPlotId === '99' ? '#cce8bc' : '#83db70'}
            onBeforeCompile={shader=>{
              shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>', `
                float grain=texture2D(map,vMapUv*3.7).g;
                float bands=sin(vMapUv.y*5.3+vMapUv.x*8.2);
                diffuseColor.rgb*=.37+grain*1.8+.064*bands;
              `);
            }}
            emissive="#102909"
            roughness={0.94}
          />
        </mesh>
        {/* Stone walking tracks */}
        <mesh position={[0, 0.19, 0]} receiveShadow>
          <boxGeometry args={[15.8, 0.24, 1.35]} />
          <meshStandardMaterial map={textures.paverDiff} roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.19, 0]} receiveShadow>
          <boxGeometry args={[1.35, 0.24, 12.8]} />
          <meshStandardMaterial map={textures.paverDiff} roughness={0.82} />
        </mesh>
        {/* Circular gathering plaza */}
        <mesh position={[0, 0.22, 0]} receiveShadow>
          <cylinderGeometry args={[3.3, 3.45, 0.24, 28]} />
          <meshStandardMaterial map={textures.paverDiff} roughness={0.8} />
        </mesh>
        {/* Perimeter low stone curb hedges */}
        {[-6.95, 6.95].map((z) => (
          <mesh key={z} position={[0, 0.36, z]} castShadow receiveShadow>
            <boxGeometry args={[17.2, 0.18, 0.32]} />
            <meshStandardMaterial map={textures.paverDiff} color="#cab899" roughness={0.83} />
          </mesh>
        ))}
        {/* Timber gazebo pavilion */}
        <group position={[0, 0.34, 0]}>
          <mesh position={[0, 0.14, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[2.35, 2.5, 0.26, 8]} />
            <meshStandardMaterial map={textures.teakDiff} normalMap={textures.teakNor} roughness={0.68} />
          </mesh>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <mesh key={i} position={[Math.cos(a) * 1.9, 1.3, Math.sin(a) * 1.9]} castShadow>
                <cylinderGeometry args={[0.09, 0.11, 2.15, 8]} />
                <meshStandardMaterial map={textures.teakDiff} normalMap={textures.teakNor} color="#c29771" roughness={0.52} />
              </mesh>
            );
          })}
          {[0,1,2,3,4,5,6,7].map(i=><group key={i} rotation={[0,i*Math.PI/4,0]}>
            <mesh position={[0,2.75,1.47]} rotation={[.44,0,0]} castShadow>
              <boxGeometry args={[.068,.07,3.28]}/><meshStandardMaterial color="#b57d57" metalness={.45}/>
            </mesh>
          </group>)}
          <mesh position={[0,2.05,0]}><cylinderGeometry args={[2.96,2.89,.16,8]}/>
            <meshStandardMaterial map={textures.teakDiff} color="#976e49"/>
          </mesh>
          <mesh position={[0, 2.75, 0]} castShadow>
            <coneGeometry args={[2.95, 1.38, 8]} />
            <meshStandardMaterial map={textures.teakDiff} normalMap={textures.teakNor} color="#ae7658" roughness={0.54} />
          </mesh>
          <mesh position={[0, 2.3, 0]}>
            <sphereGeometry args={[0.2, 10, 10]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={mood === 'night' ? 2.6 : mood === 'golden' ? 1.1 : 0.1}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>

      {/* ─── PLOT 100: PROPOSED CLUBHOUSE & INFINITY POOL (ARCHITECTURAL CONCEPT) ─── */}
      <group
        position={[16.8, clubY, 56.2]}
        onClick={(e) => {
          e.stopPropagation();
          selectPlot('100', true);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Limestone plinth base */}
        <mesh position={[0, 0.18, 0]} receiveShadow>
          <boxGeometry args={[23, 0.34, 12.2]} />
          <meshStandardMaterial
            map={textures.paverDiff}
            normalMap={textures.paverNor}
            color={selectedPlotId === '100' ? '#dbeafe' : '#ded6c6'}
            roughness={0.8}
          />
        </mesh>

        <group position={[-4.45,.365,-.24]} scale={[1,.94,1]}>
          <Pavilion textures={textures} club/>
        </group>
        {/* Low terraced steps and planted borders around the deck. */}
        {[0,1,2].map(i=><mesh key={i} position={[-4.4,.32-i*.059,3.75+i*.39]} receiveShadow castShadow>
          <boxGeometry args={[8.9,.15,.4]}/><meshStandardMaterial map={textures.paverDiff} color="#d4c7b6"/>
        </mesh>)}
        {[-1,1].map(side=><group key={side} position={[0,0,side*5.53]}>
          <mesh position={[.1,.53,0]} receiveShadow castShadow>
            <boxGeometry args={[21.8,.38,.77]}/><meshStandardMaterial map={textures.paverDiff} color="#c4b7a1"/>
          </mesh>
          <group position={[0,.7,0]}><Planting length={21.4} height={.96} texture={textures.broadleafCard}/></group>
        </group>)}

        {/* Poolside teak lounge deck */}
        <mesh position={[6.1, 0.36, 0.6]} receiveShadow>
          <boxGeometry args={[9.6, 0.14, 9.2]} />
          <meshStandardMaterial map={textures.teakDiff} normalMap={textures.teakNor} roughness={0.74} />
        </mesh>

        {/* Teak pergola framing the north deck */}
        <group position={[6.0, 0.42, -2.1]}>
          {[-3.2, 3.2].map((px) =>
            [-1.3, 1.3].map((pz) => (
              <mesh key={`${px}-${pz}`} position={[px, 1.5, pz]} castShadow>
                <boxGeometry args={[0.2, 3.0, 0.2]} />
                <meshStandardMaterial color="#3c2617" roughness={0.78} />
              </mesh>
            ))
          )}
          {[-1.2, -0.6, 0, 0.6, 1.2].map((bz) => (
            <mesh key={bz} position={[0, 3.02, bz]} castShadow>
              <boxGeometry args={[7.0, 0.14, 0.2]} />
              <meshStandardMaterial map={textures.teakDiff} roughness={0.66} />
            </mesh>
          ))}
        </group>

        {/* Realistic Tiled Turquoise Infinity Pool (zero palms inside deck!) */}
        <mesh position={[6.1, 0.44, 1.55]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[7.8, 4.3]} />
          <meshStandardMaterial color="#0e6e7d" roughness={0.85} />
        </mesh>
        <mesh position={[6.1, 0.476, 1.55]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.7, 4.2]} />
          {tier==='lite'||!nearWater?<meshPhysicalMaterial transparent opacity={.82} color="#269299" envMapIntensity={1.6} normalMap={textures.waterNormal} normalScale={new THREE.Vector2(.20,.20)} roughness={.09} clearcoat={.75}/>:
          <MeshReflectorMaterial
            resolution={tier==='ultra'?512:256}
            transparent opacity={.89} mirror={.49} mixStrength={1.08} color="#2597a0"
            roughness={.085} metalness={.14} normalMap={textures.waterNormal}
            normalScale={new THREE.Vector2(.28,.28)}
            distortionMap={textures.waterNormal} distortion={.046}
          />}
        </mesh>
        {/* Crisp white stone pool coping */}
        {[
          [6.1, 0.47, 3.82, 8.2, 0.12, 0.34],
          [6.1, 0.47, -0.72, 8.2, 0.12, 0.34],
          [2.05, 0.47, 1.55, 0.34, 0.12, 4.88],
          [10.15, 0.47, 1.55, 0.34, 0.12, 4.88],
        ].map(([x, y, z, w, h, d], i) => (
          <mesh key={i} position={[x, y, z]} receiveShadow>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial color="#e4d8c0" map={textures.paverDiff} roughness={0.62} />
          </mesh>
        ))}

        {/* Loungers & architectural umbrellas along the dry north deck */}
        {[3.7, 5.3, 6.9, 8.5].map((lx) => (
          <group key={lx} position={[lx, 0.48, -2.2]}>
            <mesh position={[0,.06,0]} castShadow>
              <boxGeometry args={[.82,.10,1.86]}/><meshStandardMaterial map={textures.teakDiff}/>
            </mesh>
            <mesh position={[0, 0.14, 0]} castShadow>
              <boxGeometry args={[0.72, 0.18, 1.65]} />
              <meshStandardMaterial color="#f5f1e8" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.39, -0.58]} rotation={[0.61, 0, 0]} castShadow>
              <boxGeometry args={[0.68, 0.12, 0.76]} />
              <meshStandardMaterial color="#efe9dc" roughness={0.75} />
            </mesh>
          </group>
        ))}

        {/* Subtle warm architectural accent lights at Golden Hour / Night (softened so walls never clip!) */}
        {mood !== 'day' && (
          <>
            <pointLight
              position={[-3.5, 4.0, 5.2]}
              color="#ffd699"
              intensity={mood === 'night' ? 14 : 6}
              distance={20}
              decay={2}
            />
            <pointLight
              position={[6.1, 2.0, 1.6]}
              color="#67e8f9"
              intensity={mood === 'night' ? 14 : 4}
              distance={15}
              decay={2}
            />
          </>
        )}
      </group>
    </group>
  );
}
