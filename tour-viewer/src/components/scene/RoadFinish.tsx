import {useMemo,useEffect} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {ROAD_SEGMENTS} from '../../data/layoutGeometry';
import {getTerrainHeight} from '../../data/terrainHeight';
import type {AssetTexturePack} from '../../utils/textures';

// Shared world-space aggregate with an independent grain scale and dust along shoulders.
export function asphalt(shader:THREE.WebGLProgramParametersWithUniforms){
 shader.vertexShader='varying vec3 road;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   road=vec3(position.xz,uv.x);
   vNormalMapUv=position.xz*.87;
   vRoughnessMapUv=position.xz*.43;
 `);
 shader.fragmentShader='varying vec3 road;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   vec2 st=road.xy;
   float coarse=texture2D(map,st*.31).g;
   float grain=texture2D(map,mat2(.82,.56,-.56,.82)*st*1.37).r;
   float mottling=texture2D(map,st*.071).g;
   float lum=clamp(.028+coarse*.41+grain*.66+mottling*.19,.037,.21);
   float distanceToEdge=road.z;
   float dust=1.-smoothstep(.0,.32+grain*1.8,distanceToEdge);
   vec3 stone=mix(vec3(.83,.89,.97)*lum,vec3(.29,.205,.148)*(.65+grain),dust*.71);
   float wear=1.-smoothstep(.035,.15,abs(distanceToEdge-.39-.027*sin(st.x+st.y)));
   float speckle=texture2D(map,st*3.83).b;
   diffuseColor.rgb*=stone*(.94-wear*.18+clamp(speckle-.13,-.1,.16)*.64+.08*mottling);
 `);
}

// Break each run at cross-streets, so raised kerbs never cross a junction.
export function Kerbs({textures}:{textures:AssetTexturePack}){
 const geometry=useMemo(()=>{
  const pieces:THREE.BufferGeometry[]=[];
  function run(x:number,z:number,length:number,width:number,vertical:boolean,median=false){
    const n=Math.ceil(length/.57),step=length/n;
    for(const side of [-1,1])for(let i=0;i<n;i++){
      const along=(i+.5)*step-length/2;
      const across=side*(width*.5+(median?-.045:.041));
      const u=x+(vertical?across:along),v=z+(vertical?along:across);
      if(!median&&ROAD_SEGMENTS.some(r=>!!r.vertical!==vertical&&Math.abs(u-r.u)<r.w/2+.19&&Math.abs(v-r.v)<r.l/2+.19))continue;
      const h=median?.245:.104;
      const g=new THREE.BoxGeometry(vertical?.092:step-.008,h,vertical?step-.008:.092);
      const p=g.attributes.position;
      for(let j=0;j<p.count;j++){
        const a=u+p.getX(j),b=v+p.getZ(j);
        p.setXYZ(j,a,getTerrainHeight(a,b)+.105+h*.5+p.getY(j),b);
      }
      pieces.push(g);
    }
  }
  for(const r of ROAD_SEGMENTS)run(r.u,r.v,r.vertical?r.l:r.w,r.vertical?r.w:r.l,!!r.vertical);
  for(const [v,l] of [[-20.5,22],[8.5,28],[41.5,26]])run(0,v,l,.92,true,true);
  const result=mergeGeometries(pieces);
  pieces.forEach(g=>g.dispose());
  return result;
 },[]);
 useEffect(()=>()=>geometry.dispose(),[geometry]);
 return <mesh geometry={geometry} receiveShadow castShadow>
   <meshStandardMaterial color="#b8aa92" roughness={.89} map={textures.paverDiff} />
 </mesh>
}
