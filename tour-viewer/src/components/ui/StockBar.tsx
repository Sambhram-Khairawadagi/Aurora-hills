import {RotateCcw} from 'lucide-react';
import {useAuroraStore} from '../../store/useAuroraStore';
import {statusColorHex} from '../../utils/format';

export function StockBar(){
 const plots=useAuroraStore(s=>s.plots);
 const hidden=useAuroraStore(s=>s.hudHidden||s.tourActive||s.searchOpen||s.showSanctionedPlan||!!s.selectedPlotId||s.viewMode==='street'||s.viewMode==='lifestyle');
 const status=useAuroraStore(s=>s.filters.status);
 if(hidden)return null;
 return <nav aria-label="Highlight plots by status" className="stockBar">
   {(['Available','Booked','Sold','Pending'] as const).map(key=>{
     const label=key==='Pending'?'Unconfirmed':key;
     const count=plots.filter(p=>p.kind==='plot'&&p.status===key).length;
     return <button key={key} aria-label={'Highlight '+(key==='Pending'?'unconfirmed':key)+' plots, '+count}
       aria-pressed={status===key} onClick={()=>{
         const s=useAuroraStore.getState();
         s.resetFilters();
         if(status!==key)s.setFilters({status:key});
       }}>
       <i style={{background:statusColorHex(key)}}/>{label} <strong>{count}</strong>
     </button>;
   })}
   <button title="Replay plot reveal" aria-label="Replay plot reveal" onClick={()=>{
     window.dispatchEvent(new Event('plot-reveal'));
   }}><RotateCcw size={15}/></button>
 </nav>;
}
