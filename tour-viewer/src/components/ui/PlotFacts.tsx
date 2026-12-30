import {plotTotalAmount,formatINR} from '../../utils/format';
import {useEffect,useRef} from 'react';
import type {PlotRecord} from '../../types/aurora';
import {useAuroraStore} from '../../store/useAuroraStore';

const number=new Intl.NumberFormat('en-IN',{maximumFractionDigits:2});
export const areaText=(p:PlotRecord)=>p.area?number.format(p.area)+' sq ft':'On request';
export const facingText=(p:PlotRecord)=>p.facing?p.facing+(p.confirmedFacing?'':' · indicative'):'On request';
export const rateText=(p:PlotRecord)=>p.status==='Available'&&p.rate?'₹'+number.format(p.rate):p.status==='Pending'?'Check availability':p.status==='Available'?'On request':'—';

export function PlotFacts({plot:p,compact=false}:{plot:PlotRecord;compact?:boolean}) {
  const total=plotTotalAmount(p);
  const priceVisible=p.status==='Available';
  return <div className={compact?'mt-2':'rounded-2xl bg-[#f3efe5] px-3 py-2.5 border border-[#d2c6ac]/50'}>
    <dl className="grid grid-cols-2 gap-x-2 gap-y-2">
      {[['Plot area',areaText(p)],['Facing',facingText(p)],
        ...(priceVisible?[['Rate / sq ft',rateText(p)],...(p.bill&&p.bill!==p.area?[['Pricing area',number.format(p.bill)+' sq ft']]:[])]:[]),
        ...(total?[["Estimated land price",formatINR(total)]]:[])
      ].map(([name,value])=><div key={name}>
        <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#6b5d42]">{name}</dt>
        <dd className="text-[13px] font-bold leading-snug text-[#10372d]">
          {name==='Facing'&&p.confirmedFacing&&p.facing&&<span className="mr-1" aria-label="Plan confirmed">{({North:'↑',South:'↓',East:'→',West:'←','North & East':'↗','North & West':'↖','South & West':'↙','South & East':'↘'} as Record<string,string>)[p.facing]}</span>}{value}
        </dd>
      </div>)}
    </dl>
    {p.features&&<p className="text-xs mt-2">{p.features}</p>}
    {priceVisible&&p.rate>0&&<p className="text-[10px] leading-snug mt-1.5 text-[#68583a]">Indicative only. Confirm charges and availability.{!compact&&total&&<span className="hidden md:block mt-1">{number.format(p.bill)} sq ft × {rateText(p)}. Ask for an all-inclusive quote.</span>}</p>}
  </div>;
}

export function PlotHover() {
  const id=useAuroraStore(s=>s.hoveredPlotId);
  const p=useAuroraStore(s=>s.plots.find(plot=>plot.id===id));
  const selected=useAuroraStore(s=>s.selectedPlotId);
  const card=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    let frame=0;
    function clear() {
      if(useAuroraStore.getState().hoveredPlotId) useAuroraStore.getState().setHoveredPlot(null);
    }
    function move(e:PointerEvent) {
      if(e.pointerType!=='mouse'||e.buttons||!(e.target instanceof HTMLCanvasElement)) {clear();return;}
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const node=card.current;
        if(!node) return;
        const w=node.offsetWidth,h=node.offsetHeight;
        const x=e.clientX+w+28<innerWidth?e.clientX+18:e.clientX-w-18;
        const y=e.clientY+h+32<innerHeight?e.clientY+15:e.clientY-h-15;
        node.style.transform='translate3d('+Math.max(8,x)+'px,'+Math.max(8,y)+'px,0)';
      });
    }
    window.addEventListener('pointermove',move);
    window.addEventListener('blur',clear);
    window.addEventListener('pointerdown',clear);
    window.addEventListener('wheel',clear);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove',move);
      window.removeEventListener('blur',clear);
      window.removeEventListener('pointerdown',clear);
      window.removeEventListener('wheel',clear);
    };
  },[]);
  return <div ref={card} aria-hidden="true" style={{transform:'translate3d(-500px,-500px,0)'}}
    className="fixed left-0 top-0 z-40 pointer-events-none w-[264px]">
    {p && p.kind==='plot' && p.id!==selected && <div className="rounded-2xl border border-[#d5c9ad] bg-[#fffdf7] px-4 py-3 shadow-xl">
      <div className="flex items-center justify-between gap-1 border-b border-[#e4dece] pb-2">
        <strong className="text-sm text-[#10372d]">Plot #{p.id}</strong>
        <span className="text-[11px] font-semibold text-[#64573d]">{p.status==='Pending'?'Check availability':p.status}</span>
      </div>
      <PlotFacts plot={p} compact/>
    </div>}
  </div>;
}
