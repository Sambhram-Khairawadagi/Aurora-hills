import { useAuroraStore } from './useAuroraStore';
import type { PlotStatus } from '../types/aurora';

const allowed = ['Pending','Available','Booked','Sold'];

type Listing = {features:string;status:PlotStatus; area:number; bill:number; facing:string; confirmedFacing:boolean; rate:number};
const fallback:Listing={features:'',status:'Pending',area:0,bill:0,facing:'',confirmedFacing:false,rate:0};
const amount=(v:unknown)=>typeof v==='number'&&Number.isFinite(v)&&v>0?v:0;

function apply(status:Map<string,Listing>) {
  const state = useAuroraStore.getState();
  const plots = state.plots.map(p=>{
    if (p.kind !== 'plot') return p;
    const next = status.get(p.id) ?? fallback;
    return (Object.keys(next) as (keyof Listing)[]).every(k=>p[k]===next[k])?p:{...p,...next};
  });
  if (plots.every((p,i)=>p===state.plots[i])) return;
  const villaPlotIds = state.villaPlotIds.filter(id=>['Pending','Available'].includes(status.get(id)?.status??'Pending'));
  useAuroraStore.setState({plots,villaPlotIds});
}

export function watchPlotStatus() {
  let current:AbortController | undefined;
  let done=false;
  async function update() {
    if (done || document.hidden || current) return;
    const controller=new AbortController();
    current=controller;
    const timeout=setTimeout(()=>controller.abort(),8500);
    try {
      const response=await fetch('/api/plot-status',{credentials:'omit',signal:controller.signal});
      if (!response.ok) throw new Error();
      const data=await response.json();
      const map=new Map<string,Listing>();
      for (const p of data.plots) {
        if (typeof p.id!=='string' || !allowed.includes(p.status) || map.has(p.id)) throw new Error();
        map.set(p.id,{features:['Corner','Main road','Near park','Near clubhouse'].filter(f=>Array.isArray(p.features)&&p.features.includes(f)).join(' · '),status:p.status,area:amount(p.area),bill:amount(p.bill),
          rate:p.status==='Available'?amount(p.rate):0,facing:typeof p.facing==='string'?p.facing:'',
          confirmedFacing:p.confirmedFacing===true});
      }
      if (!done && current===controller) apply(map);
    } catch {
      if (!done && current===controller) apply(new Map());
    } finally {
      clearTimeout(timeout);
      if(current===controller) current=undefined;
    }
  }
  function visibility() {
    if(document.hidden) {current?.abort();current=undefined;}
    else void update();
  }
  const interval=setInterval(update,20000);
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('focus',update);
  void update();
  return ()=>{
    done=true;current?.abort();clearInterval(interval);
    document.removeEventListener('visibilitychange',visibility);
    window.removeEventListener('focus',update);
  };
}
