import {useMemo,useEffect} from 'react';
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type {AssetTexturePack} from '../../utils/textures';
import {leafLight} from '../../utils/canopy';
import {useAuroraStore} from '../../store/useAuroraStore';

type Finish='stone'|'lime'|'bronze'|'teak'|'glass'|'lamp'|'sand'|'fabric'|'hedge';
function build(club:boolean,variant:number){
  // Model in a common coordinate system, then batch the static parts by finish.
  const parts=new Map<Finish,T.BufferGeometry[]>();
  function box(k:Finish,x:number,y:number,z:number,w:number,h:number,d:number,r=0){
    const g=r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d).toNonIndexed();
    const {uv,position,normal}=g.attributes;
    for(let i=0;i<uv.count;i++){
      const u=Math.abs(normal.getX(i))>.6?position.getZ(i):position.getX(i);
      const v=Math.abs(normal.getY(i))>.6?position.getZ(i):position.getY(i);
      uv.setXY(i,u*.23+.13*x,v*.23+.13*z);
    }
    g.translate(x,y,z);
    if(!parts.has(k))parts.set(k,[]);
    parts.get(k)!.push(g);
  }
  const fin=variant===1?'stone':'teak';
  // Recessed rooms with actual depth and dark shadow gaps behind the glazing.
  for(let floor=0;floor<2;floor++){
    const y=floor*2.89;
    const front=floor?2.56:2.99;
    const side=floor?5.33:4.75;
    box('stone',0,y+.12,0,11.62,.24,7.5);
    box('bronze',0,y+.25,0,11.31,.06,7.45);
    box('teak',0,y+2.845,0,11.52,.08,7.49);
    box('sand',-.6,y+1.53,-.83,5.7,2.58,.24);
    box('teak',-2.54,y+1.56,-.66,1.69,2.53,.12);
    box('bronze',-.25,y+1.53,-.66,2.4,1.15,.12);
    box('lamp',-1,y+2.67,-.59,4.5,.038,.045);
    for(const x of [-4.45,3.6]){
      for(const z of [-2.82,2.35]){
        box('stone',x,y+1.54,z,.32,2.68,.32);
      }
    }
    // Glass faces on all four elevations, with thin metal transoms and window reveals.
    for(const s of [-1,1]){
      box('glass',0,y+1.535,s*front,side*2,2.52,.022);
      box('glass',side*s,y+1.535,0,.022,2.52,front*2);
      for(let j=-4;j<=4;j++)box('bronze',side*j/4,y+1.54,s*front,.056,2.56,.096);
      for(let j=-2;j<=2;j++)box('bronze',side*s,y+1.54,front*j/2,.084,2.56,.06);
      for(const top of [.31,2.48,2.76]){
        box('bronze',0,y+top,front*s,side*2,.054,.09);
        box('bronze',side*s,y+top,0,.09,.054,front*2);
      }
      for(let j=0;j<5;j++)box('fabric',s*(side-.18-j*.117),y+1.52,front-.23+(j%2)*.062,.13,2.44,.085);
      // Sofas, backs and suspended light fittings, visible through the full-height glass.
      box('fabric',2.3*s,y+.56,.86,1.94,.35,.84,.085);
      box('fabric',2.3*s,y+.85,.51,1.94,.47,.16,.06);
      box('teak',2.3*s,y+.48,1.96,1.1,.18,.55,.046);
      box('bronze',s*2.26,y+2.61,1.24,.03,.5,.03);
      box('lamp',s*2.26,y+2.29,1.24,.39,.21,.39,.092);
    }
    for(let j=0;j<8;j++)box('lamp',-4.9+j*1.4,y+2.80,3.38,.084,.029,.084);
    // Recessed ceiling battens and a deeper shadow line above the terrace.
    for(let j=0;j<(club?18:10);j++){
      box('teak',-3.12+j*(club?.46:.82),y+2.777,3.25,.064,.05,.88);
    }
    box('bronze',.48,y+2.797,3.72,10.2,.06,.045);
    if(!floor){
      const width=club?4.6:2.48;
      for(let i=0;i<2;i++)box('stone',.24,.16-.089*i,3.91+i*.32,width+.26*i,.128,.36);
      for(const sign of [-1,1]){
        const x=.24+sign*(width/2+.56);
        box('stone',x,.38,3.55,.67,.49,.57);
        box('hedge',x,.71,3.55,.61,.29,.49,.08);
        box('lamp',x,.33,3.84,.33,.033,.02);
      }
    }
    // Exterior service core, fluted sun screens, limestone returns.
    box('stone',-4.34,y+1.53,-.08,1.8,2.69,6.93);
    box(fin,-4.36,y+1.54,3.42,1.75,2.62,.14);
    for(let j=0;j<10;j++)box('bronze',-5.13+j*.17,y+1.54,3.5,.033,2.6,.08);
    box('lime',-5.39,y+1.54,0,.26,2.77,7.44);
    if(floor===1){
      for(let j=0;j<10;j++)box(fin,5.60,y+1.55,-2.87+.33*j,.32,2.66,.087);
      for(let j=0;j<(club?13:7);j++)box(fin,5.16-.203*j,y+1.55,2.99,.093,2.64,.47);
      box('glass',-.07,y+.72,3.62,10.64,.87,.025);
      box('bronze',-.07,y+1.18,3.62,10.74,.047,.05);
      for(let j=0;j<=8;j++)box('bronze',-5.39+j*1.33,y+.73,3.62,.032,.88,.04);
      box('lime',-.67,y+.39,3.35,3.59,.39,.57);
      box('hedge',-.67,y+.61,3.35,3.49,.15,.48,.04);
    }
  }
  // Split parapet with inset roof membrane and projecting timber soffits.
  box('bronze',0,5.82,0,12.14,.11,8.08);
  box('lime',0,5.995,0,12.2,.26,8.13);
  box('stone',0,6.12,0,12.06,.075,8);
  for(const s of [-1,1]){
    box('lime',0,6.29,s*3.97,12.12,.32,.12);
    box('lime',6*s,6.29,0,.12,.32,7.86);
    box('bronze',0,6.47,s*3.97,12.16,.052,.17);
    box('bronze',6*s,6.47,0,.17,.052,7.86);
  }
  const roofX=variant===1?1:-2.2;
  for(const x of [-2,2])for(const z of [-1.35,1.35])box('bronze',roofX+x,6.95,z,.105,1.63,.105);
  for(let i=0;i<17;i++)box('teak',roofX-2.2+i*.275,7.84,0,.15,.18,3.5);
  for(const z of [-1.35,1.35])box('bronze',roofX,7.69,z,4.44,.14,.1);
  box('stone',3.63,6.33,-2.8,2.85,.4,1.12);
  box('hedge',3.63,6.62,-2.8,2.75,.39,.98,.16);
  if(!club){
    for(let j=0;j<4;j++)box('stone',-.94,.16-j*.042,3.96+j*.31,2.62,.23,.37);
    box('teak',-1.22,1.48,3.09,1.3,2.36,.1);
    // Villa entrance canopy, supporting stone wing and a continuous recessed light.
    box('stone',-2.43,1.42,3.65,.25,2.84,1.44);
    box('bronze',-1.23,2.79,3.6,2.84,.1,1.82);
    box('lamp',-1.23,2.73,4.38,2.5,.032,.036);
    for(let j=0;j<7;j++)box('teak',-1.74+j*.166,1.43,3.16,.02,2.23,.038);
    for(let j=0;j<7;j++)box('teak',4.76,1.56,-2.65+.32*j,.46,2.64,.068);
    box('bronze',-.76,1.49,3.17,.044,1.21,.04);
    for(const s of [-1,1]){
      box('stone',s*5.95,.21,0,.22,.45,9.5);
      box('hedge',s*5.95,.51,0,.35,.22,9.44,.09);
    }
  }
  return Array.from(parts,([finish,geos])=>{
    const geometry=mergeGeometries(geos);geos.forEach(g=>g.dispose());
    return {finish,geometry};
  });
}

// One batched mesh per planting run, with staggered heights and a broken silhouette.
export function Planting({length,height,texture}:{length:number;height:number;texture:T.Texture}){
 const geometry=useMemo(()=>{
   const pieces:T.BufferGeometry[]=[];
   const n=Math.ceil(length/height*5);
   for(let i=0;i<n;i++){
     const h=height*(.86+.25*Math.sin(i*3.9)+.09*Math.cos(i*1.7));
     const blade=new T.PlaneGeometry(h*1.27,h);
     blade.translate(0,h*.5,0);
     blade.rotateX(.48*Math.sin(i*45));
     blade.rotateY(i*2.4);
     blade.translate((i/n-.5)*length,.01,.12*Math.sin(i*82));
     pieces.push(blade);
   }
   const g=mergeGeometries(pieces);
   pieces.forEach(p=>p.dispose());
   return g;
 },[length,height]);
 useEffect(()=>()=>geometry.dispose(),[geometry]);
 return <mesh geometry={geometry} castShadow receiveShadow>
   <meshStandardMaterial side={T.DoubleSide} map={texture} color="#c5d6a5" alphaTest={.27} onBeforeCompile={leafLight} roughness={.87}/>
 </mesh>;
}

export function Pavilion({textures,club=false,variant=0}:{textures:AssetTexturePack;club?:boolean;variant?:number}){
 const mood=useAuroraStore(s=>s.mood);
 const parts=useMemo(()=>build(club,variant),[club,variant]);
 useEffect(()=>()=>parts.forEach(p=>p.geometry.dispose()),[parts]);
 const level=mood==='day'?.04:mood==='night'?2.4:1.35;
 const finishes={
   stone:{map:textures.paverDiff,normalMap:textures.paverNor,normalScale:new T.Vector2(.22,.22),color:'#c7b7a2'},
   lime:{color:club?'#d9cbb6':'#ded5c4',roughness:.81,normalMap:textures.paverNor,normalScale:new T.Vector2(.06,.06)},
   bronze:{color:'#564435',metalness:.73,roughness:.28},
   teak:{map:textures.teakDiff,normalMap:textures.teakNor,roughness:.44,color:'#deb895'},
   sand:{color:'#b29678',emissive:'#ed9c52',emissiveIntensity:level*.47},
   fabric:{color:'#dfcdb8',emissive:'#e5a363',emissiveIntensity:level*.18},
   lamp:{color:'#fff1ca',emissive:'#ffbd6a',emissiveIntensity:level*2.2},
   hedge:{map:textures.grassDiff,color:'#87af69'},
   glass:{color:'#66858a',metalness:.48,roughness:.086,envMapIntensity:2.1,emissive:'#e39752',emissiveIntensity:level*.085,opacity:.55,transparent:true,depthWrite:false,side:T.DoubleSide}
 };
 return <group>
   <group position={[-.67,3.45,3.34]}><Planting length={3.37} height={.68} texture={textures.acaciaCard}/></group>
   <group position={[3.6,6.54,-2.8]}><Planting length={2.6} height={.86} texture={textures.broadleafCard}/></group>
   {!club&&[-1,1].map(side=><group key={side} position={[side*5.95,.48,0]} rotation={[0,Math.PI/2,0]}>
     <Planting length={9.4} height={.93} texture={textures.acaciaCard}/>
   </group>)}
   {parts.map(({finish,geometry})=><mesh key={finish} geometry={geometry} castShadow={finish!=='glass'} receiveShadow>
   <meshStandardMaterial {...finishes[finish]}/>
 </mesh>)}</group>;
}
