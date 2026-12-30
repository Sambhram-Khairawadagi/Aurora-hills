import {useLayoutEffect,useMemo,useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as T from 'three';
import type {AssetTexturePack} from '../../utils/textures';
import {getTerrainHeight} from '../../data/terrainHeight';
import {useAuroraStore} from '../../store/useAuroraStore';
import plan from '../../data/illustration.json';
import {ROAD_SEGMENTS} from '../../data/layoutGeometry';

// Low, directionally lit understory. Every clump uses a shared mesh and texture.
export function GardenBeds({textures}:{textures:AssetTexturePack}){
 const tier=useAuroraStore(s=>s.resolvedQuality);
 const refs=useRef<Array<T.InstancedMesh|null>>([]);
 const calm=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
 const data=useMemo(()=>{
   let seed=712;
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   const groups=[[],[]] as {matrix:T.Matrix4;color:T.Color}[][];
   const dummy=new T.Object3D();
   function tuft(x:number,z:number,ground:number,size:number,flower=false){
     const color=new T.Color().setHSL(.18+rand()*.08,.32+rand()*.25,.4+rand()*.24);
     const yaw=rand()*Math.PI;
     for(let n=0;n<2;n++){
       dummy.position.set(x,ground+size*.4,z);
       dummy.rotation.set(-.22-rand()*.34,yaw+n*Math.PI/2,0,'YXZ');
       dummy.scale.set(size*1.6,size,1);
       dummy.updateMatrix();
       groups[flower?1:0].push({matrix:dummy.matrix.clone(),color:flower?new T.Color('#f6dec5'):color});
     }
   }
   const park=getTerrainHeight(21.25,39.25)+.28;
   for(const side of [-1,1]){
     for(let i=0;i<82;i++){
       const dx=-8+i*.196;
       if(Math.abs(dx)<1.05)continue;
       tuft(21.25+dx,39.25+side*(6.42+rand()*.36),park,.46+rand()*.46,i%7===0);
     }
     for(let i=0;i<50;i++){
       const dz=-5.8+i*.235;
       if(Math.abs(dz)<1)continue;
       tuft(21.25+side*(7.97+rand()*.35),39.25+dz,park,.58+rand()*.34,i%5===0);
     }
   }
   // Irregular drifts well below the junction sightline. Skip plots and verges.
   const count=tier==='lite'?72:tier==='balanced'?144:215;
   for(let i=0;i<count;i++){
     const u=-70+rand()*17,v=-31+rand()*42;
     for(let j=0;j<10;j++){
       const x=u+rand()*4,z=v+rand()*2;
       if(x< -66+.24*z||x> -54||plan.some(p=>Math.abs(p.u-x)<p.w*.5+1&&Math.abs(p.v-z)<p.l*.5+1)||
          ROAD_SEGMENTS.some(r=>Math.abs(r.u-x)<r.w*.5+1&&Math.abs(r.v-z)<r.l*.5+1))continue;
       tuft(x,z,getTerrainHeight(x,z),.18+rand()*.38,i%27===0);
     }
   }
   return groups;
 },[tier]);
 useLayoutEffect(()=>{data.forEach((group,i)=>{
   const mesh=refs.current[i]!;
   group.forEach(({matrix,color},j)=>{mesh.setMatrixAt(j,matrix);mesh.setColorAt(j,color)});
   mesh.instanceMatrix.needsUpdate=true;
   if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
   mesh.computeBoundingSphere();
 })},[data]);
 useFrame(({clock})=>{if(!calm&&tier!=='lite'&&refs.current[0])refs.current[0].position.x=Math.sin(clock.elapsedTime*1.3)*.016});
 return <>{data.map((group,i)=><instancedMesh key={i} ref={ref=>{refs.current[i]=ref}} args={[undefined,undefined,group.length]} raycast={()=>null} receiveShadow>
   <planeGeometry/><meshStandardMaterial map={i?textures.bougainvilleaCard:textures.broadleafCard} side={T.DoubleSide} alphaTest={.39} roughness={.89}/>
 </instancedMesh>)}</>;
}
