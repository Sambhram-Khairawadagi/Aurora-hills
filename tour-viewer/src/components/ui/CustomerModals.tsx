import {areaText,facingText,rateText} from './PlotFacts';
import {
  GitCompare,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { useAuroraStore } from '../../store/useAuroraStore';
import {
  buildCompareShareUrl,plotTotalAmount,formatINR,shortlistUrl,
} from '../../utils/format';
import type { QualityTier } from '../../types/aurora';

const SITE_PHOTOS = [
  { src: '/township/gallery/drone-overview.webp', title: 'Aerial Drone Overview', tag: 'Actual Drone Photo' },
  { src: '/township/gallery/drone-layout.webp', title: 'Red Soil Layout & Roads', tag: 'Actual Drone Photo' },
  { src: '/township/gallery/hillside-plots.webp', title: 'Terraced Hillside Plots', tag: 'Actual Site Photo' },
  { src: '/township/gallery/terraced-vista.webp', title: 'Utility Poles & Ridge Vista', tag: 'Actual Site Photo' },
  { src: '/township/gallery/boulevard-median.webp', title: 'Central Boulevard Median & Roses', tag: 'Actual Site Photo' },
  { src: '/township/gallery/water-tank.webp', title: 'Hilltop Overhead Water Reservoir', tag: 'Actual Site Photo' },
  { src: '/township/gallery/plot-marker-184.webp', title: 'Demarcated Plot #184 Marker', tag: 'Actual Site Photo' },
  { src: '/township/gallery/welcome-gate.webp', title: 'Welcome Arch & Frontage Fence', tag: 'Actual Site Photo' },
];

import {plotMatchesFilter} from '../../store/useAuroraStore';
export function CompareModal() {
  const open = useAuroraStore((s) => s.compareOpen);
  const ids = useAuroraStore((s) => s.compareIds);
  const plots = useAuroraStore((s) => s.plots);
  const setOpen = useAuroraStore((s) => s.setCompareOpen);
  const toggleCompare = useAuroraStore((s) => s.toggleCompare);
  const clearCompare = useAuroraStore((s) => s.clearCompare);
  const selectPlot = useAuroraStore((s) => s.selectPlot);
  const pushToast = useAuroraStore((s) => s.pushToast);

  if (!open) return null;
  const items = ids
    .map((id) => plots.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const shareShortlist = async () => {
    const url = buildCompareShareUrl(ids);
    try {
      await navigator.clipboard.writeText(url);
      pushToast('Comparison shortlist link copied', 'success');
    } catch {
      pushToast('Copy link from address bar', 'info');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102F26]/55 backdrop-blur-sm p-3">
      <div className="luxury-panel rounded-3xl p-4 sm:p-5 w-full max-w-3xl max-h-[88vh] flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-[#956348]" />
            <h3 className="font-display text-xl font-bold text-[#102F26]">
              Compare Plots ({items.length}/3)
            </h3>
          </div>
          <div className="flex items-center gap-1.5">
            {items.length > 0 && (
              <>
                <button
                  onClick={() => void shareShortlist()}
                  className="px-3 py-2 rounded-xl bg-[#102F26]/10 text-[#102F26] text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" /> Share
                </button>
                <button
                  onClick={clearCompare}
                  className="px-3 py-2 rounded-xl bg-rose-500/12 text-rose-800 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear
                </button>
              </>
            )}
            <button
              onClick={() => setOpen(false)}
              className="w-10 h-10 rounded-xl hover:bg-[#102F26]/10 flex items-center justify-center cursor-pointer"
              aria-label="Close comparison"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-auto custom-scroll">
          <table className="w-full text-xs text-left border-collapse min-w-[460px]">
            <thead>
              <tr className="border-b border-[#102F26]/15">
                <th className="py-2 pr-3 text-stone-500 uppercase text-[10px]">Field</th>
                {items.map((p) => (
                  <th key={p.id} className="py-2 px-3">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        onClick={() => {
                          setOpen(false);
                          selectPlot(p.id, true);
                        }}
                        className="font-display text-base font-bold text-[#102F26] hover:underline cursor-pointer"
                      >
                        Plot #{p.id}
                      </button>
                      <button
                        onClick={() => toggleCompare(p.id)}
                        className="text-stone-400 hover:text-rose-700 cursor-pointer"
                        aria-label={`Remove Plot ${p.id}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#102F26]/10">
              <Row label="Plot area" values={items.map(areaText)}/>
              <Row label="Facing" values={items.map(facingText)}/>
              <Row label="Indicative rate / sq ft" values={items.map(rateText)}/>
              <Row label="Pricing area" values={items.map(p=>p.status==='Available'&&p.bill?p.bill.toLocaleString('en-IN')+' sq ft':'—')}/>
              <Row label="Land estimate" values={items.map(p=>formatINR(plotTotalAmount(p),'—'))}/>
              <Row label="Layout zone" values={items.map(p=>p.zone)}/>
              <Row label="Plan dimensions" values={items.map(p=>p.dim||'Ask the team')}/>
              <Row label="Availability" values={items.map(p=>p.status==='Pending'?'Confirm with sales':p.status)}/>
            </tbody>
          </table>
        </div>
        {items.length>0&&<a href={shortlistUrl(items)} target="_blank" rel="noopener noreferrer" className="text-center rounded-xl bg-[#102F26] text-white text-sm py-3">Ask about shortlist on WhatsApp</a>}
      </div>
    </div>
  );
}

function Row({ label, values }: { label: string; values: React.ReactNode[] }) {
  return (
    <tr>
      <td className="py-2 pr-3 font-semibold text-stone-600 whitespace-nowrap">{label}</td>
      {values.map((v, i) => (
        <td key={i} className="py-2 px-3 text-[#202822]">
          {v}
        </td>
      ))}
    </tr>
  );
}

export function FilterSheet() {
  const open = useAuroraStore((s) => s.filterSheetOpen);
  const filters = useAuroraStore((s) => s.filters);
  const quality = useAuroraStore((s) => s.quality);
  const labelsEnabled = useAuroraStore((s) => s.labelsEnabled);
  const pinsEnabled = useAuroraStore((s) => s.pinsEnabled);
  const setOpen = useAuroraStore((s) => s.setFilterSheetOpen);
  const setFilters = useAuroraStore((s) => s.setFilters);
  const resetFilters = useAuroraStore((s) => s.resetFilters);
  const inventory=useAuroraStore(s=>s.plots);
  if (!open) return null;
  const features=Array.from(new Set(inventory.flatMap(p=>p.features?.split(' · ')||[])));
  const results=inventory.filter(p=>p.kind==='plot'&&plotMatchesFilter(p,filters));
  const matches=results.length;
  const setQuality = useAuroraStore.getState().setQuality;
  const toggleLabels = useAuroraStore.getState().toggleLabels;
  const togglePins = useAuroraStore.getState().togglePins;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#102F26]/45 backdrop-blur-sm p-0 sm:p-4">
      <div className="filterSheet luxury-panel overflow-y-auto max-h-[94dvh] rounded-t-3xl sm:rounded-3xl p-5 w-full sm:max-w-md space-y-4 pb-safe">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-[#102F26]">Filters &amp; Display</h3>
          <button
            onClick={() => setOpen(false)}
            className="w-10 h-10 rounded-xl hover:bg-[#102F26]/10 flex items-center justify-center cursor-pointer"
            aria-label="Close filters"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-xs">
          {!!(features.length||filters.feature)&&<label className="col-span-2">Confirmed feature
            <select className="ml-2 rounded-xl p-3" value={filters.feature||''} onChange={e=>setFilters({feature:e.target.value})}>
              <option value="">Any</option>{features.map(f=><option key={f}>{f}</option>)}
            </select></label>}
          <label>Max land cost (₹ lakh)
            <input className="mt-1 rounded-xl w-full p-3 bg-white text-base" type="number" min="0" step="any" inputMode="decimal" placeholder="Any" value={filters.maxLakh||''} onChange={e=>setFilters({maxLakh:Math.max(0,Number(e.target.value))})}/>
          </label>
          <label>Min area (sq ft)
            <input className="mt-1 rounded-xl w-full p-3 bg-white text-base" type="number" min="0" step="any" inputMode="decimal" placeholder="Any" value={filters.minArea||''} onChange={e=>setFilters({minArea:Math.max(0,Number(e.target.value))})}/>
          </label>
          <label className="col-span-2 flex items-center gap-2"><input type="checkbox" checked={!!filters.planOnly} onChange={e=>setFilters({planOnly:e.target.checked})}/> Plan-confirmed facing only</label>
          <p className="col-span-2" role="status">{matches} matching {matches===1?"plot":"plots"}{filters.maxLakh?' · Available with a land estimate only. Extra charges excluded.':''}</p>
          {matches>0&&<div className="col-span-2 flex gap-1 overflow-x-auto" aria-label="Matching plot numbers">
            {results.map(p=><button key={p.id} className="bg-[#102f26] text-white rounded-full min-h-11 px-3 shrink-0" onClick={()=>{
              setOpen(false);useAuroraStore.getState().selectPlot(p.id,true);
            }}>#{p.id}</button>)}
          </div>}
          <label className="flex flex-col gap-1 col-span-2">
            <span className="text-[10px] font-bold uppercase text-stone-500">Plot status</span>
            <select className="min-h-[44px] rounded-xl bg-white border border-[#102F26]/15 px-2.5"
              value={filters.status} onChange={e=>setFilters({status:e.target.value as typeof filters.status})}>
              <option value="">All statuses</option>
              <option value="Available">Available</option>
              <option value="Booked">Booked</option>
              <option value="Sold">Sold</option>
              <option value="Pending">Check availability</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
              <span className="text-[10px] font-bold uppercase text-stone-500">Facing</span>
              <select value={filters.facing} onChange={e=>setFilters({facing:e.target.value as typeof filters.facing})}
                className="min-h-[42px] rounded-xl bg-white border border-[#102F26]/15 px-2.5">
                <option value="">All facings</option>
                {['North','East','South','West'].map(f=><option key={f}>{f}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase text-stone-500">Zone</span>
            <select
              value={filters.zone}
              onChange={(e) => setFilters({ zone: e.target.value as typeof filters.zone })}
              className="min-h-[42px] rounded-xl bg-white border border-[#102F26]/15 px-2.5 outline-none"
            >
              <option value="">All Zones</option>
              <option value="East">East</option>
              <option value="West">West</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase text-stone-500">Display quality</span>
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value as QualityTier)}
              className="min-h-[42px] rounded-xl bg-white border border-[#102F26]/15 px-2.5 outline-none"
            >
              <option value="auto">Auto (Recommended)</option>
              <option value="lite">Lite (Low-end / Mobile)</option>
              <option value="balanced">Balanced</option>
              <option value="ultra">Ultra (Desktop)</option>
            </select>
          </label>
        </div>


        <div className="flex gap-2 text-xs font-semibold">
          <button
            onClick={toggleLabels}
            className={`flex-1 min-h-[42px] rounded-xl border cursor-pointer ${
              labelsEnabled ? 'bg-[#102F26] text-[#F7F4ED] border-[#102F26]' : 'bg-white text-[#202822] border-[#102F26]/15'
            }`}
          >
            Plot Numbers: {labelsEnabled ? 'On' : 'Off'}
          </button>
          <button
            onClick={togglePins}
            className={`flex-1 min-h-[42px] rounded-xl border cursor-pointer ${
              pinsEnabled ? 'bg-[#102F26] text-[#F7F4ED] border-[#102F26]' : 'bg-white text-[#202822] border-[#102F26]/15'
            }`}
          >
            Site Pins: {pinsEnabled ? 'On' : 'Off'}
          </button>
        </div>

        <div className="filterActions flex gap-2 pt-1">
          <button
            onClick={resetFilters}
            className="flex-1 min-h-[44px] rounded-2xl border border-[#102F26]/20 text-[#102F26] text-xs font-semibold cursor-pointer"
          >
            Reset
          </button>
          <button
            onClick={() => setOpen(false)}
            className="flex-1 min-h-[44px] rounded-2xl bg-[#102F26] text-[#F7F4ED] text-xs font-bold cursor-pointer"
          >
            Show plots
          </button>
        </div>
      </div>
    </div>
  );
}

export function SitePhotosModal() {
  const open = useAuroraStore((s) => s.galleryOpen);
  const setOpen = useAuroraStore((s) => s.setGalleryOpen);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#102F26]/65 backdrop-blur-sm p-3">
      <div className="luxury-panel rounded-3xl p-4 sm:p-5 w-full max-w-4xl max-h-[88vh] flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#956348]">
              Project gallery
            </p>
            <h3 className="font-display text-xl font-bold text-[#102F26]">
              Actual Site Photography
            </h3>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-10 h-10 rounded-xl hover:bg-[#102F26]/10 flex items-center justify-center cursor-pointer"
            aria-label="Close photos"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 overflow-y-auto custom-scroll pr-1">
          {SITE_PHOTOS.map((ph) => (
            <figure key={ph.src} className="rounded-2xl overflow-hidden bg-white border border-[#102F26]/10">
              <img src={ph.src} alt={ph.title} className="w-full h-44 object-cover" loading="lazy" />
              <figcaption className="px-3 py-2">
                <div className="text-xs font-bold text-[#102F26]">{ph.title}</div>
                <div className="text-[10px] text-[#956348] font-medium">{ph.tag}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SanctionedPlanOverlay() {
  const show = useAuroraStore((s) => s.showSanctionedPlan);
  const viewMode = useAuroraStore((s) => s.viewMode);
  const setShow = useAuroraStore((s) => s.setShowSanctionedPlan);
  if (!show || viewMode !== 'masterplan') return null;

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-[#F7F4ED] p-4 pt-20 pb-28">
      <div className="relative max-w-4xl max-h-full w-full h-full flex flex-col items-center justify-center gap-2">
        <img
          src="/images/sanctioned-layout-map.png"
          alt="Original layout drawing — The Aurora Hills"
          className="max-w-full max-h-[calc(100%-36px)] object-contain rounded-2xl shadow-lg border border-[#102F26]/15"
        />
        <div className="text-[11px] text-[#202822]/80 flex items-center gap-3">
          <span>Original layout drawing · Confirm details with the team</span>
          <button
            onClick={() => setShow(false)}
            className="text-[#102F26] font-bold underline cursor-pointer"
          >
            Back to 3D Model
          </button>
        </div>
      </div>
    </div>
  );
}

export function PerfDiagnosticsPanel() {
  const show = useAuroraStore((s) => s.showDiagnostics);
  const m = useAuroraStore((s) => s.perfMetrics);
  if (!show) return null;

  return (
    <div className="fixed top-20 right-3 z-40 luxury-dark rounded-2xl p-3 text-[10px] font-mono text-[#F7F4ED] space-y-1 min-w-[175px]">
      <div className="font-sans font-bold uppercase tracking-wider text-[#BE9B61] text-[9px]">
        Diagnostics ({m.activeTier})
      </div>
      <div className="flex justify-between"><span>FPS</span><span>{m.fps}</span></div>
      <div className="flex justify-between"><span>Frame ms</span><span>{m.frameTimeMs}</span></div>
      <div className="flex justify-between"><span>Draw calls</span><span>{m.drawCalls}</span></div>
      <div className="flex justify-between"><span>Triangles</span><span>{m.triangles.toLocaleString()}</span></div>
      <div className="flex justify-between"><span>Geometries</span><span>{m.geometries}</span></div>
      <div className="flex justify-between"><span>Textures</span><span>{m.textures}</span></div>
    </div>
  );
}
