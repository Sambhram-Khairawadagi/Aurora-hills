import {useRef,useState} from 'react';
import {CAMERA_PRESETS} from '../../data/layoutGeometry';
import {useAuroraStore} from '../../store/useAuroraStore';
const scenes=[
  ['iso','drone-overview','Hillside from above'],
  ['entrance','welcome-gate','The main entrance'],
  ['street','boulevard-median','Along the boulevard'],
  ['ridge','water-tank','Hilltop reservoir'],
  ['overview','drone-layout','The road network']
] as const;
export function SiteLens(){
 const ref=useRef<HTMLDialogElement>(null);
 const [index,choose]=useState(0);
 const hidden=useAuroraStore(s=>s.activePreset==='nh48'||s.searchOpen||s.hudHidden||s.tourActive||!!s.selectedPlotId||s.viewMode!=='realistic');
 const [key,file,title]=scenes[index];
 const focus=()=>{
   const store=useAuroraStore.getState(),preset=CAMERA_PRESETS[key];
   store.setViewMode(key==='street'?'street':'realistic');
   store.requestCamera(preset.pos,preset.look,900,key);
   ref.current?.close();
 };
 if(hidden)return null;
 return <>
 <button className="lens" onClick={()=>{const i=scenes.findIndex(s=>s[0]===useAuroraStore.getState().activePreset);choose(i<0?0:i);ref.current?.showModal()}}>
 <img src="/township/gallery/drone-layout.webp" alt=""/><span>Site photos <b>↗</b><small>See the site today</small></span></button>
 <dialog ref={ref} className="lensDialog" aria-label="Site photography">
   <button className="exit" aria-label="Close site comparison" onClick={()=>ref.current?.close()}>×</button>
   <img src={'/township/gallery/'+file+'.webp'} alt={title}/>
   <section><small>SITE PHOTOGRAPH · {index+1} / {scenes.length}</small><h2>{title}</h2>
   <p>Open the corresponding area in the illustrative 3D layout.</p>
   <div><button aria-label="Previous photo" onClick={()=>choose((index+scenes.length-1)%scenes.length)}>←</button>
   <button aria-label="Next photo" onClick={()=>choose((index+1)%scenes.length)}>→</button>
   <button onClick={focus}>Explore in 3D ↗</button></div></section>
 </dialog></>
}
