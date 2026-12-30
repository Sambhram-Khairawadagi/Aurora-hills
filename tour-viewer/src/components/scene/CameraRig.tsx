import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import {
  CAMERA_PRESETS,
  LAYOUT_ROTATION_RAD,
  NORTH_COMPASS_OFFSET_DEG,
  TOUR_WAYPOINTS,
} from '../../data/layoutGeometry';
import { getTerrainHeight } from '../../data/terrainHeight';
import { useAuroraStore } from '../../store/useAuroraStore';

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  const cameraRequest = useAuroraStore((s) => s.cameraRequest);
  const inspectingVilla = useAuroraStore(s=>!!s.selectedPlotId&&s.villaPlotIds.includes(s.selectedPlotId));
  const tourActive = useAuroraStore((s) => s.tourActive);
  const tourPaused = useAuroraStore((s) => s.tourPaused);
  const viewMode = useAuroraStore((s) => s.viewMode);
  const setTourActive = useAuroraStore((s) => s.setTourActive);
  const setCompassDeg = useAuroraStore((s) => s.setCompassDeg);

  const animRef = useRef<{
    fromPos: THREE.Vector3;
    fromLook: THREE.Vector3;
    toPos: THREE.Vector3;
    toLook: THREE.Vector3;
    startTime: number;
    durationMs: number;
  } | null>(null);

  const tourProgressRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(performance.now());
  const lastCompassRef = useRef<number>(55);
  const keysRef = useRef<Set<string>>(new Set());
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpLook = useMemo(() => new THREE.Vector3(), []);
  const fwd = useMemo(() => new THREE.Vector3(), []);
  const right = useMemo(() => new THREE.Vector3(), []);

  const reducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const { posCurve, lookCurve } = useMemo(() => {
    const posPts = TOUR_WAYPOINTS.map((w) => new THREE.Vector3(...w.pos));
    const lookPts = TOUR_WAYPOINTS.map((w) => new THREE.Vector3(...w.look));
    return {
      posCurve: new THREE.CatmullRomCurve3(posPts, false, 'catmullrom', 0.45),
      lookCurve: new THREE.CatmullRomCurve3(lookPts, false, 'catmullrom', 0.45),
    };
  }, []);

  useEffect(() => {
    camera.position.set(...CAMERA_PRESETS.iso.pos);
    if (controlsRef.current) {
      controlsRef.current.target.set(...CAMERA_PRESETS.iso.look);
      controlsRef.current.update();
    }
  }, [camera]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) return;
      keysRef.current.add(e.key.toLowerCase());
    };
    const up = (e: KeyboardEvent) => keysRef.current.delete(e.key.toLowerCase());
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    if (!cameraRequest || !controlsRef.current) return;
    const destination = new THREE.Vector3(...cameraRequest.pos);
    const look = new THREE.Vector3(...cameraRequest.look);
    if (cameraRequest.preset === 'nh48') {
      const aspect=window.innerWidth/window.innerHeight;
      // In portrait, place the entrance and highway along the long axis.
      if(aspect<1) {look.set(-43,0,-29);destination.set(-152,148,17);}
      else if(aspect<1.5) destination.set(-48,95,62);
    }
    if (cameraRequest.preset === 'clubhouse') {
      // Keep the deck and both wings in shot on a narrow portrait canvas.
      const aspect = window.innerWidth / window.innerHeight;
      const target = new THREE.Vector3(...cameraRequest.look);
      destination.sub(target).multiplyScalar(Math.max(1,1.48/aspect)).add(target);
      if(aspect<1) destination.y += 5;
    }
    if (reducedMotion) {
      camera.position.copy(destination);
      controlsRef.current.target.copy(look);
      controlsRef.current.update();
      animRef.current = null;
      return;
    }
    animRef.current = {
      fromPos: camera.position.clone(),
      fromLook: controlsRef.current.target.clone(),
      toPos: destination,
      toLook: look,
      startTime: performance.now(),
      durationMs: cameraRequest.durationMs ?? 800,
    };
  }, [cameraRequest, camera, reducedMotion]);

  useEffect(() => {
    if (tourActive) {
      animRef.current = null;
      tourProgressRef.current = 0;
      lastFrameTimeRef.current = performance.now();
    }
  }, [tourActive]);

  useFrame(() => {
    const ctrl = controlsRef.current;
    if (!ctrl) return;
    const now = performance.now();
    const dt = Math.min(0.06, (now - lastFrameTimeRef.current) / 1000);
    lastFrameTimeRef.current = now;

    if (tourActive) {
      if (!tourPaused) {
        tourProgressRef.current += dt / 26;
        if (tourProgressRef.current >= 1) {
          setTourActive(false);
          camera.position.set(...CAMERA_PRESETS.iso.pos);
          ctrl.target.set(...CAMERA_PRESETS.iso.look);
        } else {
          const u = tourProgressRef.current;
          const eased = u * u * (3 - 2 * u);
          posCurve.getPointAt(eased, tmpPos);
          lookCurve.getPointAt(eased, tmpLook);
          camera.position.copy(tmpPos);
          ctrl.target.copy(tmpLook);
        }
        ctrl.update();
      }
    } else if (animRef.current) {
      const a = animRef.current;
      const t = Math.min(1, (now - a.startTime) / a.durationMs);
      const ease = 1 - Math.pow(1 - t, 3);
      camera.position.lerpVectors(a.fromPos, a.toPos, ease);
      ctrl.target.lerpVectors(a.fromLook, a.toLook, ease);
      ctrl.update();
      if (t >= 1) animRef.current = null;
    }

    // Street view keyboard movement + terrain clamping
    if (viewMode === 'street' || keysRef.current.size > 0) {
      const speed = (viewMode === 'street' ? 10 : 28) * dt;
      camera.getWorldDirection(fwd);
      fwd.y = 0;
      fwd.normalize();
      right.crossVectors(fwd, THREE.Object3D.DEFAULT_UP).normalize();
      let moved = false;
      if (keysRef.current.has('w') || keysRef.current.has('arrowup')) {
        camera.position.addScaledVector(fwd, speed);
        ctrl.target.addScaledVector(fwd, speed);
        moved = true;
      }
      if (keysRef.current.has('s') || keysRef.current.has('arrowdown')) {
        camera.position.addScaledVector(fwd, -speed);
        ctrl.target.addScaledVector(fwd, -speed);
        moved = true;
      }
      if (keysRef.current.has('a') || keysRef.current.has('arrowleft')) {
        camera.position.addScaledVector(right, -speed);
        ctrl.target.addScaledVector(right, -speed);
        moved = true;
      }
      if (keysRef.current.has('d') || keysRef.current.has('arrowright')) {
        camera.position.addScaledVector(right, speed);
        ctrl.target.addScaledVector(right, speed);
        moved = true;
      }
      if (moved) ctrl.update();
    }

    // Prevent camera from clipping under the hillside terrain
    const c = Math.cos(-LAYOUT_ROTATION_RAD);
    const s = Math.sin(-LAYOUT_ROTATION_RAD);
    const lu = camera.position.x * c + camera.position.z * s;
    const lv = -camera.position.x * s + camera.position.z * c;
    const minGroundY = getTerrainHeight(lu, lv) + (viewMode === 'street' ? 1.55 : 2.1);
    if (camera.position.y < minGroundY) {
      camera.position.y = minGroundY;
    }

    const deg = THREE.MathUtils.radToDeg(ctrl.getAzimuthalAngle()) + NORTH_COMPASS_OFFSET_DEG;
    if (Math.abs(deg - lastCompassRef.current) > 0.4) {
      lastCompassRef.current = deg;
      setCompassDeg(deg);
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      minDistance={viewMode === 'street'||inspectingVilla ? 2.5 : 10}
      maxDistance={210}
      maxPolarAngle={viewMode === 'street' ? Math.PI * 0.62 : Math.PI * 0.478}
      minPolarAngle={0.04}
      screenSpacePanning={false}
      onStart={() => {
        if (animRef.current) animRef.current = null;
        if (useAuroraStore.getState().tourActive && !useAuroraStore.getState().tourPaused) {
          useAuroraStore.getState().setTourPaused(true);
        }
      }}
    />
  );
}
