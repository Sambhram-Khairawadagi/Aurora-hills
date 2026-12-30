import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Stars } from '@react-three/drei';
import { ToneMappingMode } from 'postprocessing';
import { ToneMapping, Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { LAYOUT_ROTATION_RAD } from '../../data/layoutGeometry';
import { useAuroraStore } from '../../store/useAuroraStore';
import { createAssetTexturePack } from '../../utils/textures';
import { CameraRig } from './CameraRig';
import { RoadsAndTerrain } from './RoadsAndTerrain';
import { PlotsLayer } from './PlotsLayer';
import { AmenitiesLayer } from './AmenitiesLayer';
import { FoliageAndLights } from './FoliageAndLights';
import {GardenBeds} from './GardenBeds';
import { TrafficLayer } from './TrafficLayer';
import { SitePins } from './SitePins';

function PerfReporter() {
  const {gl,scene,setDpr}=useThree();
  const resolvedQuality = useAuroraStore((s) => s.resolvedQuality);
  const setPerfMetrics = useAuroraStore((s) => s.setPerfMetrics);
  const showDiagnostics = useAuroraStore((s) => s.showDiagnostics);
  const slow=useRef(0);
  const framesRef = useRef(0);
  const lastRef = useRef(performance.now());

  useFrame(() => {
    framesRef.current++;
    const now = performance.now();
    if (now - lastRef.current >= 700) {
      const elapsed = now - lastRef.current;
      const fps = Math.round((framesRef.current * 1000) / elapsed);
      const frameTimeMs = +(elapsed / framesRef.current).toFixed(1);
      framesRef.current = 0;
      lastRef.current = now;
      // Sustained GPU pressure only. Never override an explicit graphics selection.
      const state=useAuroraStore.getState();
      if(state.quality==='auto' && !document.hidden && elapsed<1600 && fps<(innerWidth<768?28:24))slow.current++;
      else slow.current=0;
      if(slow.current>=4){
        slow.current=0;
        if(resolvedQuality!=='lite')useAuroraStore.setState({resolvedQuality:resolvedQuality==='ultra'?'balanced':'lite'});
        else if(gl.getPixelRatio()>.86)setDpr(.85);
      }
      if (showDiagnostics) {
        // Count true scene draw batches & instanced triangles (EffectComposer resets gl.info after final quad pass)
        let drawBatches = 0;
        let tris = 0;
        scene.traverse((obj) => {
          if ((obj as THREE.InstancedMesh).isInstancedMesh) {
            const im = obj as THREE.InstancedMesh;
            drawBatches++;
            const g = im.geometry;
            const t = g.index ? g.index.count / 3 : (g.attributes.position?.count ?? 0) / 3;
            tris += t * im.count;
          } else if ((obj as THREE.Mesh).isMesh && obj.visible) {
            const m = obj as THREE.Mesh;
            drawBatches++;
            const g = m.geometry;
            tris += g.index ? g.index.count / 3 : (g.attributes.position?.count ?? 0) / 3;
          }
        });
        setPerfMetrics({
          fps,
          frameTimeMs,
          drawCalls: drawBatches,
          triangles: Math.round(tris),
          geometries: gl.info.memory.geometries,
          textures: gl.info.memory.textures,
          activeTier: resolvedQuality,
        });
      }
    }
  });

  return null;
}

function SceneContent({ onReady }: { onReady: () => void }) {
  const mood = useAuroraStore((s) => s.mood);
  const resolvedQuality = useAuroraStore((s) => s.resolvedQuality);
  const selectPlot = useAuroraStore((s) => s.selectPlot);
  const flatPlan=useAuroraStore(s=>s.viewMode==="masterplan");
  const textures = useMemo(() => createAssetTexturePack(), []);

  useEffect(() => {
    const id = requestAnimationFrame(() => onReady());
    return () => {
      cancelAnimationFrame(id);
      textures.dispose();
    };
  }, [textures, onReady]);

  const hdriFile =
    mood === 'golden'
      ? '/township/assets/hdris/sunset.hdr'
      : mood === 'night'
      ? '/township/assets/hdris/night.hdr'
      : '/township/assets/hdris/day.hdr';

  const fogColor =
    mood === 'night' ? '#0e1726' : mood === 'golden' ? '#d8b498' : '#cadbe8';
  const sunPos: [number, number, number] =
    mood === 'night' ? [-45, 70, -40] : mood === 'golden' ? [-78, 43, 55] : [65, 88, 48];
  const sunColor =
    mood === 'night' ? '#8ea9db' : mood === 'golden' ? '#ffbd84' : '#fff7e8';
  const sunIntensity =
    mood === 'night' ? 0.5 : mood === 'golden' ? 3.35 : 3.12;
  const shadowSize = resolvedQuality === 'ultra' ? 3072 : resolvedQuality==='balanced'?2048:1024;

  return (
    <>
      <fog attach="fog" args={flatPlan?[fogColor,800,900]:[fogColor, mood==='golden'?100:139, mood==='night'?340:410]} />

      {/* Real Poly Haven CC0 HDRI Environment + Sky Backdrop */}
      <Environment
        files={hdriFile}
        background
        backgroundRotation={[0,mood==='golden'?2.16:0,0]}
        environmentRotation={[0,mood==='golden'?2.16:0,0]}
        backgroundIntensity={mood==='night'?.22:mood==='golden'?.255:.6}
        backgroundBlurriness={mood === 'night' ? 0.06 : 0.025}
        environmentIntensity={mood === 'night' ? 0.35 : mood === 'golden' ? 0.40 : 0.48}
      />

      {mood === 'night' && (
        <Stars radius={180} depth={70} count={2200} factor={3.0} saturation={0.2} fade speed={0.25} />
      )}

      {/* Physically Balanced Key / Bounce Lighting */}
      <hemisphereLight
        args={[
          mood === 'night' ? '#2c4168' : mood === 'golden' ? '#fbd0b0' : '#dcecf8',
          mood === 'night' ? '#161e1a' : '#7b5b44',
          mood === 'night' ? 0.45 : mood === 'golden' ? 0.62 : 0.55,
        ]}
      />
      <directionalLight
        position={sunPos}
        intensity={sunIntensity}
        color={sunColor}
        castShadow={resolvedQuality !== 'lite'}
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-camera-left={-80}
        shadow-camera-right={80}
        shadow-camera-top={70}
        shadow-camera-bottom={-70}
        shadow-camera-near={10}
        shadow-camera-far={270}
        shadow-bias={-0.00009}
        shadow-normalBias={0.023} shadow-radius={3}
      />

      {/* Empty click clears selected plot */}
      <mesh
        position={[0, -2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        visible={false}
        onClick={() => selectPlot(null)}
      >
        <planeGeometry args={[600, 600]} />
        <meshBasicMaterial />
      </mesh>

      {/* Rotated Masterplan (-7° exact site alignment) */}
      <group rotation={[0, LAYOUT_ROTATION_RAD, 0]}>
        <RoadsAndTerrain textures={textures} />
        <PlotsLayer textures={textures} />
        <AmenitiesLayer textures={textures} />
        <FoliageAndLights textures={textures} />
        <GardenBeds textures={textures}/>
        <TrafficLayer />
        <SitePins />
      </group>

      <CameraRig />
      <PerfReporter />

      {/* Restrained Cinematic Post-Processing (single ACES tone mapping handled by WebGLRenderer!) */}
      {resolvedQuality !== 'lite' && (
        <EffectComposer multisampling={resolvedQuality === 'ultra' ? 4 : 2}>
          <Bloom
            mipmapBlur
            luminanceThreshold={1.2}
            intensity={mood === 'night' ? 0.45 : mood === 'golden' ? 0.045 : 0.04}
          />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
          <Vignette eskil={false} offset={0.34} darkness={mood === 'night' ? 0.44 : 0.18} />
        </EffectComposer>
      )}
    </>
  );
}

export function AuroraScene({ onReady }: { onReady: () => void }) {
  const resolvedQuality = useAuroraStore((s) => s.resolvedQuality);
  const mood = useAuroraStore((s) => s.mood);
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#102F26] text-[#F7F4ED] p-6">
        <div className="rounded-3xl bg-[#202822]/90 border border-[#BE9B61]/40 p-6 max-w-md text-center space-y-4">
          <img src="/township/logo.png" alt="The Aurora Hills" className="h-10 mx-auto brightness-0 invert" />
          <h2 className="font-display text-xl font-bold">3D View Interrupted</h2>
          <p className="text-xs text-stone-300">
            Your graphics context was reset. Reload to restore the interactive digital twin, or view the sanctioned masterplan.
          </p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => location.reload()}
              className="px-4 py-2.5 rounded-xl bg-[#BE9B61] text-[#102F26] font-bold text-xs cursor-pointer"
            >
              Reload 3D
            </button>
            <a
              href="/images/sanctioned-layout-map.png"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl border border-[#F7F4ED]/30 text-[#F7F4ED] font-semibold text-xs"
            >
              View 2D Plan
            </a>
          </div>
        </div>
      </div>
    );
  }

  const exposure = mood === 'golden' ? 1.06 : mood === 'night' ? 0.94 : 0.98;

  return (
    <div className="fixed inset-0 w-full h-full">
      <Canvas
        shadows={resolvedQuality !== 'lite' ? 'percentage' : false}
        dpr={resolvedQuality === 'ultra' ? [1, 2] : resolvedQuality === 'balanced' ? [1, 1.5] : [1, 1]}
        camera={{ fov: 38, near: 0.5, far: 900, position: [48, 62, 102] }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: resolvedQuality==='lite'?THREE.ACESFilmicToneMapping:THREE.NoToneMapping,
          toneMappingExposure: exposure,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
        onPointerMissed={() => useAuroraStore.getState().selectPlot(null)}
      >
        <SceneContent onReady={onReady} />
      </Canvas>
    </div>
  );
}
