import {Pavilion} from './Architecture';
import { useEffect, useMemo, useRef } from 'react';
import {Html} from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { getTerrainHeight } from '../../data/terrainHeight';
import { useAuroraStore, plotMatchesFilter } from '../../store/useAuroraStore';
import { statusColorHex } from '../../utils/format';
import { createPlotLabelAtlas, type AssetTexturePack } from '../../utils/textures';
import type { PlotRecord, ViewMode } from '../../types/aurora';

interface PlotsLayerProps {
  textures: AssetTexturePack;
}

function getRealisticEarthTone(p: PlotRecord): string {
  // Subtle authentic Dharwad plot surface variation (matching oct-panoramic-hillside-plots.jpg + drone-3-poster.jpg!)
  // Continuous soil tint across neighbouring plots.
  const n=Math.sin(p.u*.19+p.v*.22)+Math.cos(p.v*.34-p.u*.09);
  return n>1.38?'#acbac2':n>0?'#9aaab6':'#909fae';
}

function getPlotDisplayColor(p: PlotRecord, viewMode: ViewMode, isDimmed: boolean): string {
  if (isDimmed) return '#737872';
  if (p.status !== 'Pending' || viewMode === 'availability' || viewMode === 'masterplan') {
    return statusColorHex(p.status);
  }
  return getRealisticEarthTone(p);
}

/**
 * Architectural illustrative contemporary Indian villa concept on schematic footprints only, never a statement of buildability.
 */
function IllustrativeVilla({ plot, textures }: { plot: PlotRecord; textures: AssetTexturePack }) {
  const y = getTerrainHeight(plot.u, plot.v) + 0.19;
  const variant=Number(plot.id)%3;
  const scale=Math.min(plot.w/15,plot.l/13);
  return (
    <group position={[plot.u,y+.04,plot.v]}>
      <mesh receiveShadow>
        <boxGeometry args={[plot.w*.91,.06,plot.l*.91]}/>
        <meshStandardMaterial map={textures.grassDiff} color="#bccc8d" emissive="#263311" emissiveIntensity={.6}/>
      </mesh>
      <group position={[0,.03,-scale*.45]} scale={scale}>
        <Pavilion textures={textures} variant={variant}/>
      </group>
    </group>
  );
}

export function PlotsLayer({ textures }: PlotsLayerProps) {
  const plots = useAuroraStore((s) => s.plots);
  const filters = useAuroraStore((s) => s.filters);
  const viewMode = useAuroraStore((s) => s.viewMode);
  const selectedPlotId = useAuroraStore((s) => s.selectedPlotId);
  const hoveredPlotId = useAuroraStore((s) => s.hoveredPlotId);
  const compareIds = useAuroraStore((s) => s.compareIds);
  const villaPlotIds = useAuroraStore((s) => s.villaPlotIds);
  const labelsEnabled = useAuroraStore((s) => s.labelsEnabled &&
    !(s.viewMode==='realistic' && s.selectedPlotId && s.villaPlotIds.includes(s.selectedPlotId)));
  const selectPlot = useAuroraStore((s) => s.selectPlot);
  const setHoveredPlot = useAuroraStore((s) => s.setHoveredPlot);

  const residentialPlots = useMemo(() => plots.filter((p) => p.kind === 'plot'), [plots]);
  const calm=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  const focusRef=useRef<THREE.Group>(null);
  const soilRef=useRef<THREE.Mesh>(null);
  const lift=useRef(new Float32Array(plots.length));
  const ripple=useRef(-1);
  const settling=useRef(true);
  const pointer=useRef<THREE.Mesh>(null);
  const slabRef = useRef<THREE.InstancedMesh | null>(null);
  const pegRef = useRef<THREE.InstancedMesh | null>(null);
  const labelRef = useRef<THREE.InstancedMesh | null>(null);

  useEffect(()=>{
    if(calm)return;
    const begin=()=>{ripple.current=performance.now();settling.current=true};
    window.addEventListener('plot-reveal',begin);
    return ()=>window.removeEventListener('plot-reveal',begin);
  },[calm]);
  // Update only changing instance heights. The displayed positions are also the hit targets.
  useFrame((_,delta)=>{
    const slab=slabRef.current;
    if(!slab||!settling.current)return;
    const elapsed=ripple.current<0?Infinity:performance.now()-ripple.current;
    const labels=labelRef.current;
    let moving=elapsed<1750;
    const blend=calm?1:1-Math.exp(-Math.min(.075,delta)*8);
    residentialPlots.forEach((p,i)=>{
      const chosen=p.id===selectedPlotId;
      const blocked=viewMode==='lifestyle'||villaPlotIds.includes(p.id);
      let target=blocked?0:chosen?(innerWidth<768?.24:.32):hoveredPlotId===p.id?.095:0;
      if(!blocked&&!chosen&&elapsed<1750){
        const t=Math.max(0,Math.min(1,(elapsed-(p.v+40)*8)/750));
        target+=.38*Math.sin(Math.PI*t)**2;
      }
      const prev=lift.current[i];
      const next=Math.abs(target-prev)<.002?target:prev+(target-prev)*blend;
      if(next!==target)moving=true;
      if(chosen&&focusRef.current){
        focusRef.current.position.y=getTerrainHeight(p.u,p.v)+next;
        if(soilRef.current){
          soilRef.current.scale.y=Math.max(.01,next*.84);
          soilRef.current.position.y=.12-next*.42;
        }
        if(pointer.current)pointer.current.position.y=.26-next;
      }
      if(prev===next)return;
      lift.current[i]=next;
      const offset=i*16+13;
      slab.instanceMatrix.array[offset]=getTerrainHeight(p.u,p.v)+.13+next;
      if(labels)labels.instanceMatrix.array[offset]=getTerrainHeight(p.u,p.v)+.28+next;
    });
    slab.instanceMatrix.needsUpdate=true;
    if(labels)labels.instanceMatrix.needsUpdate=true;
    settling.current=moving;
    if(!moving)ripple.current=-1;
  });

  // Subtle architectural white border line segments for all 389 plots (1 draw call!)
  const bordersGeo = useMemo(() => {
    const verts: number[] = [];
    residentialPlots.forEach((p) => {
      const hw = p.w * 0.49;
      const hl = p.l * 0.49;
      const corners: Array<[number, number]> = [
        [p.u - hw, p.v - hl],
        [p.u + hw, p.v - hl],
        [p.u + hw, p.v + hl],
        [p.u - hw, p.v + hl],
      ];
      for (let i = 0; i < 4; i++) {
        const [x0, z0] = corners[i];
        const [x1, z1] = corners[(i + 1) % 4];
        verts.push(
          x0,
          getTerrainHeight(x0, z0) + 0.24,
          z0,
          x1,
          getTerrainHeight(x1, z1) + 0.24,
          z1
        );
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    return geo;
  }, [residentialPlots]);

  const bordersLine = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({
      color: '#f7f4ed',
      transparent: true,
      opacity: viewMode === 'realistic'||viewMode==='street'||viewMode==='lifestyle'?0.046:0.41,
    });
    return new THREE.LineSegments(bordersGeo, mat);
  }, [bordersGeo, viewMode]);

  useEffect(() => {
    return () => {
      bordersGeo.dispose();
    };
  }, [bordersGeo]);
  useEffect(() => {
    return () => {
      (bordersLine.material as THREE.Material).dispose();
    };
  }, [bordersLine]);

  // Pre-build 1-draw-call plot number atlas
  const atlas = useMemo(
    () => createPlotLabelAtlas(residentialPlots.map((p) => p.id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [residentialPlots.length]
  );

  const labelGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.rotateX(-Math.PI / 2);
    const offsets = new Float32Array(residentialPlots.length * 2);
    for (let i = 0; i < residentialPlots.length; i++) {
      const { col, row } = atlas.getCell(i);
      offsets[i * 2] = col * atlas.cellUv;
      offsets[i * 2 + 1] = 1 - (row + 1) * atlas.cellUv;
    }
    geo.setAttribute('aUvOffset', new THREE.InstancedBufferAttribute(offsets, 2));
    return geo;
  }, [atlas, residentialPlots.length]);

  const labelMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uMap: { value: atlas.texture },
          uOpacity: { value: 0.9 },
        },
        vertexShader: `
          attribute vec2 aUvOffset;
          varying float distanceToEye;
          varying vec2 vUv;
          void main() {
            vUv = uv * ${atlas.cellUv.toFixed(8)} + aUvOffset;
            vec4 worldPos = modelMatrix * instanceMatrix * vec4(position, 1.0);
            distanceToEye=distance(cameraPosition,worldPos.xyz);
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `,
        fragmentShader: `
          uniform sampler2D uMap;
          uniform float uOpacity;
          varying float distanceToEye;
          varying vec2 vUv;
          void main() {
            vec4 col = texture2D(uMap, vUv);
            if (col.a < 0.12) discard;
            gl_FragColor = vec4(col.rgb, col.a * uOpacity * (uOpacity<.8 ? 1.-smoothstep(34.,84.,distanceToEye) : 1.-smoothstep(153.,222.,distanceToEye)));
          }
        `,
      }),
    [atlas]
  );

  useEffect(() => {
    labelMat.uniforms.uOpacity.value =
      viewMode === 'realistic' ? 0.73 : viewMode === 'street'||viewMode==='lifestyle'?0:0.95;
  }, [viewMode, labelMat]);

  useEffect(() => {
    return () => {
      atlas.dispose();
      labelGeo.dispose();
      labelMat.dispose();
    };
  }, [atlas, labelGeo, labelMat]);

  const matchedSet = useMemo(() => {
    const s = new Set<string>();
    residentialPlots.forEach((p) => {
      if (plotMatchesFilter(p, filters)) s.add(p.id);
    });
    return s;
  }, [residentialPlots, filters]);

  const hasActiveFilter =
    Boolean(filters.query.trim()) ||
    Boolean(filters.owner) ||
    Boolean(filters.status) ||
    Boolean(filters.zone) ||
    Boolean(filters.facing) ||
    Boolean(filters.feature||filters.dataFilter||filters.maxLakh||filters.minArea||filters.planOnly);

  // Place plot slabs, yellow RCC pegs & crisp numbers accurately ON terrain height!
  useEffect(() => {
    const slab = slabRef.current;
    const peg = pegRef.current;
    const lbl = labelRef.current;
    if (!slab) return;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let pegIdx = 0;

    residentialPlots.forEach((p, i) => {
      const y = getTerrainHeight(p.u, p.v);
      const isSelected = p.id === selectedPlotId;
      const isHovered = p.id === hoveredPlotId;
      const isCompared = compareIds.includes(p.id);
      const isDimmed = hasActiveFilter && !matchedSet.has(p.id);

      const rise=lift.current[i];
      const thickness = viewMode === 'realistic' ? 0.07 : 0.16;

      // Grounded cleanly on terrain (+0.14m so NEVER buried beneath terrain contour!)
      dummy.position.set(p.u, y + 0.13 + rise, p.v);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(p.w * 0.96, thickness, p.l * 0.96);
      dummy.updateMatrix();
      slab.setMatrixAt(i, dummy.matrix);

      if (p.status!=='Pending') color.set(getPlotDisplayColor(p, viewMode, isDimmed&&!isSelected));
      else if (isSelected) color.set('#BE9B61');
      else if (isCompared) color.set('#c49b45');
      else color.set(getPlotDisplayColor(p, viewMode, isDimmed));
      if (isHovered && !isSelected) color.offsetHSL(0, 0.05, 0.12);
      slab.setColorAt(i, color);

      if (peg) {
        const hw = p.w * 0.47;
        const hl = p.l * 0.47;
        [
          [-hw, -hl],
          [hw, -hl],
          [hw, hl],
          [-hw, hl],
        ].forEach(([cx, cz]) => {
          const py = getTerrainHeight(p.u + cx, p.v + cz);
          dummy.position.set(p.u + cx, py + 0.215, p.v + cz);
          dummy.scale.set(.64,.7,.64);
          dummy.updateMatrix();
          peg.setMatrixAt(pegIdx++, dummy.matrix);
        });
      }

      if (lbl && labelsEnabled) {
        const s = Math.min(p.w, p.l) * (viewMode==='masterplan'?.94:.71);
        dummy.position.set(p.u, y + 0.28 + rise, p.v);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(s, 1, s);
        dummy.updateMatrix();
        lbl.setMatrixAt(i, dummy.matrix);
      }
    });

    settling.current=true;
    slab.instanceMatrix.needsUpdate = true;
    if (slab.instanceColor) slab.instanceColor.needsUpdate = true;
    if (peg) peg.instanceMatrix.needsUpdate = true;
    if (lbl) lbl.instanceMatrix.needsUpdate = true;
    for (const mesh of [slab,peg,lbl]) if (mesh && (!mesh.boundingSphere || mesh.boundingSphere.radius<8)) mesh.computeBoundingSphere();
  }, [residentialPlots, viewMode, selectedPlotId, hoveredPlotId, compareIds, matchedSet, hasActiveFilter, labelsEnabled, villaPlotIds]);

  const selectedPlot = useMemo(
    () => residentialPlots.find((p) => p.id === selectedPlotId) ?? null,
    [residentialPlots, selectedPlotId]
  );

  // Representative eligible verified plots shown in Proposed Lifestyle mode
  const lifestylePlots = useMemo(() => {
    if (viewMode === 'lifestyle') {
      return residentialPlots.filter(
        (p) =>

          p.showModel && p.w >= 2 && p.l >= 2 &&
          p.status !== 'Sold' && p.status !== 'Booked' &&
          Number(p.id) % 11 === 0
      ).slice(0, 14);
    }
    return residentialPlots.filter((p) => villaPlotIds.includes(p.id)&&p.status!=='Sold'&&p.status!=='Booked');
  }, [viewMode, residentialPlots, villaPlotIds]);

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (e.instanceId === undefined) return;
    const p = residentialPlots[e.instanceId];
    if (!p) return;
    if (e.pointerType!=='mouse'||e.buttons) return;
    if (hoveredPlotId !== p.id) setHoveredPlot(p.id);
    document.body.style.cursor = 'pointer';
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.instanceId === undefined || e.delta>6) return;
    const p = residentialPlots[e.instanceId];
    if (!p) return;
    selectPlot(p.id, true);
  };

  const slabOpacity =
    ['realistic','street','lifestyle'].includes(viewMode) ? 0.92 : viewMode === 'availability' ? 0.72 : viewMode === 'masterplan' ? 0.85 : 0.45;

  return (
    <group>
      {/* 389 Plot Footprint Surfaces — Grounded above terrain! */}
      <instancedMesh
        ref={slabRef}
        args={[undefined, undefined, residentialPlots.length]}
        receiveShadow
        onPointerMove={handlePointerMove}
        onPointerOut={() => {
          setHoveredPlot(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={handleClick}
      >
        <boxGeometry args={[1, 1, 1]} />
        {viewMode==='masterplan'?<meshBasicMaterial toneMapped={false} />:<meshStandardMaterial
          transparent
          map={['realistic','street','lifestyle'].includes(viewMode)?textures.grassDiff:null}
          onBeforeCompile={shader=>{
            // Project the soil continuously across all instances, with two scales of detail.
            shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
              #include <uv_vertex>
              #ifdef USE_MAP
              vMapUv=(instanceMatrix*vec4(position,1.)).xz*.13;
              #endif
            `);
            shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
              #ifdef USE_MAP
              vec3 soil = texture2D(map,vMapUv).rgb;
              vec3 tint = texture2D(map,vMapUv*.41+vec2(.23,.6)).rgb;
              vec3 land=soil*.66+tint*.34;
              float lum=dot(land,vec3(.299,.587,.114));
              float cover=smoothstep(.04,.34,lum);
              float grassBlades=texture2D(map,vMapUv*5.4).g;
              float swath=smoothstep(.37,.63,sin(vMapUv.y*38.0+sin(vMapUv.x)*.5)*.5+.5);
              diffuseColor.rgb *= vec3(.91,1.,.85)*(.66+.14*swath+.72*grassBlades+.36*lum);
              diffuseColor.rgb *= (.82+cover*.44+lum*.49)*vec3(.98,1.08,.88);
              totalEmissiveRadiance += diffuseColor.rgb*.046;
              #else
              totalEmissiveRadiance += diffuseColor.rgb*.18;
              #endif
            `);
          }}
          opacity={slabOpacity}
          roughness={viewMode === 'realistic' ? 0.94 : 0.65}
          metalness={0.02}
        />}
      </instancedMesh>

      {/* Authentic Yellow Painted RCC Corner Boundary Pegs (matte ochre, slim scale) */}
      <instancedMesh ref={pegRef} args={[undefined, undefined, residentialPlots.length * 4]}>
        <boxGeometry args={[0.1, 0.2, 0.1]} />
        <meshStandardMaterial color="#ab8848" roughness={0.78} />
      </instancedMesh>

      {/* Subtle Crisp Plot Boundary Lines */}
      <primitive object={bordersLine} />

      {/* Crisp 1-draw-call Plot ID Numbers */}
      {labelsEnabled && (
        <instancedMesh
          ref={labelRef}
          args={[labelGeo, labelMat, residentialPlots.length]}
          frustumCulled={false}
        />
      )}

      {/* Selected Plot — Crisp Axis-Aligned Champagne Frame + Yellow Frontage Plot Marker */}
      {selectedPlot && !lifestylePlots.includes(selectedPlot) && (
        <group ref={focusRef} position={[selectedPlot.u, getTerrainHeight(selectedPlot.u, selectedPlot.v), selectedPlot.v]}>
          <mesh ref={soilRef} scale={[selectedPlot.w*.951,.01,selectedPlot.l*.951]}>
            <boxGeometry/><meshStandardMaterial map={textures.soilStrataMap} roughness={.96}/>
          </mesh>
          <mesh ref={pointer} rotation={[-Math.PI/2,0,0]} scale={[selectedPlot.w,selectedPlot.l,1]}>
            <planeGeometry/><meshBasicMaterial transparent opacity={.44} color="#0b170f" depthWrite={false}/>
          </mesh>
          {!villaPlotIds.includes(selectedPlot.id)&&<Html center position={[0,1.5,0]} zIndexRange={[16,11]} style={{pointerEvents:'none'}}>
            <div className="plotFlag" aria-hidden="true"><i style={{background:statusColorHex(selectedPlot.status)}}/>#{selectedPlot.id} · {selectedPlot.status==='Pending'?'Check availability':selectedPlot.status}</div>
          </Html>}
          {[
            [0, 0.22, -selectedPlot.l * 0.5, selectedPlot.w + 0.16, 0.06, 0.085],
            [0, 0.22, selectedPlot.l * 0.5, selectedPlot.w + 0.16, 0.06, 0.085],
            [-selectedPlot.w * 0.5, 0.22, 0, 0.085, 0.08, selectedPlot.l + 0.16],
            [selectedPlot.w * 0.5, 0.22, 0, 0.085, 0.08, selectedPlot.l + 0.16],
          ].map(([bx, by, bz, bw, bh, bd], i) => (
            <mesh key={i} position={[bx, by, bz]}>
              <boxGeometry args={[bw, bh, bd]} />
              <meshStandardMaterial
                color="#BE9B61"
                emissive="#BE9B61"
                emissiveIntensity={.7}
                roughness={0.35}
              />
            </mesh>
          ))}
          {/* Yellow house-shaped frontage marker inspired by Plot 184 site photo */}
          <mesh position={[0, 0.44, -selectedPlot.l * 0.48]} castShadow>
            <boxGeometry args={[0.42, 0.32, 0.12]} />
            <meshStandardMaterial color="#d4a62a" roughness={0.62} />
          </mesh>
        </group>
      )}

      {/* Optional Illustrative Villa Visualisations (clearly separated from inventory status!) */}
      {lifestylePlots.map((p) => (
        <IllustrativeVilla key={`villa-${p.id}`} plot={p} textures={textures} />
      ))}
    </group>
  );
}
