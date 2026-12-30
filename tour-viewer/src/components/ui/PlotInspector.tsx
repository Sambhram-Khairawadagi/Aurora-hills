import {PlotFacts} from './PlotFacts';
import {useState} from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Eye,
  GitCompare,
  Heart,
  Home,
  MessageCircle,
  Share2,
  X,
} from 'lucide-react';
import { useAuroraStore } from '../../store/useAuroraStore';
import {
  buildPlotShareUrl,
  buildWhatsAppEnquiryUrl,
  statusBadgeClasses,
  statusSymbol,
} from '../../utils/format';

export function PlotInspector() {
  const plots = useAuroraStore((s) => s.plots);
  const selectedPlotId = useAuroraStore((s) => s.selectedPlotId);
  const compareIds = useAuroraStore((s) => s.compareIds);
  const favourites = useAuroraStore((s) => s.favourites);
  const villaPlotIds = useAuroraStore((s) => s.villaPlotIds);
  const hudHidden = useAuroraStore((s) => s.hudHidden);

  const selectPlot = useAuroraStore((s) => s.selectPlot);
  const focusPlotFromRoad = useAuroraStore((s) => s.focusPlotFromRoad);
  const toggleCompare = useAuroraStore((s) => s.toggleCompare);
  const toggleFavourite = useAuroraStore((s) => s.toggleFavourite);
  const toggleVillaOnPlot = useAuroraStore((s) => s.toggleVillaOnPlot);
  const openEnquiryModal = useAuroraStore((s) => s.openEnquiryModal);
  const setGalleryOpen = useAuroraStore((s) => s.setGalleryOpen);
  const pushToast = useAuroraStore((s) => s.pushToast);

  const [drag]=useState({y:0});
  const [expanded,setExpanded]=useState(false);
  if (!selectedPlotId || hudHidden) return null;
  const plot = plots.find((p) => p.id === selectedPlotId);
  if (!plot) return null;

  const isAmenity = plot.kind !== 'plot';
  const inCompare = compareIds.includes(plot.id);
  const isFav = favourites.includes(plot.id);
  const hasVilla = villaPlotIds.includes(plot.id);
  const closed = plot.status==='Sold' || plot.status==='Booked';
  const villaEligible = !isAmenity && plot.showModel && plot.w>=2 && plot.l>=2 && !closed;

  const cycle = (delta: number) => {
    let next = Number(plot.id) + delta;
    if (next < 1) next = 391;
    if (next > 391) next = 1;
    selectPlot(String(next), true);
  };

  const handleShare = async () => {
    const url = buildPlotShareUrl(plot.id);
    if (navigator.share) {
      try {
        await navigator.share({ title: `The Aurora Hills — Plot #${plot.id}`, url });
        return;
      } catch {
        // User cancelled or unsupported — fall through to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      pushToast(`Link copied for Plot #${plot.id}`, 'success');
    } catch {
      pushToast('Share link ready in address bar', 'info');
    }
  };

  return (
    <aside data-expanded={expanded}
      aria-label={`Plot ${plot.id} details`}
      className={`fixed z-30 left-3 right-3 bottom-[76px] md:bottom-auto md:right-auto md:top-20 md:w-[348px] max-h-[54vh] md:max-h-[calc(100vh-170px)] pointer-events-none flex flex-col ${compareIds.length?"max-md:!bottom-[134px]":""}`}
    >
      <div key={plot.id} className="pointer-events-auto luxury-panel rounded-3xl p-4 overflow-y-auto custom-scroll space-y-3">
        {/* Header */}
        <button className="sheetGrip md:hidden" aria-expanded={expanded} aria-label="Toggle plot details"
          onPointerDown={e=>{drag.y=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}}
          onPointerUp={e=>{if(Math.abs(e.clientY-drag.y)>15)setExpanded(e.clientY<drag.y)}}
          onClick={e=>{if(!e.detail||Math.abs(e.clientY-drag.y)<=15)setExpanded(!expanded)}}><span/></button>
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-[#956348]">
                {plot.kind === 'park'
                  ? 'Planned Landscape'
                  : plot.kind === 'amenity'
                  ? 'Proposed Concept'
                  : `${plot.zone} Zone`}
              </span>
              {!isAmenity && (
                <span className="px-1.5 py-0.5 rounded bg-[#102F26]/8 text-[#102F26] text-[9px] font-bold">
                  {plot.geometryStatus === 'pdf_verified_dims' ? 'Plan dimensions' : 'Illustrative'}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
              <h2 className="font-display text-2xl font-bold text-[#102F26]">
                {plot.kind === 'park'
                  ? 'Garden Park'
                  : plot.kind === 'amenity'
                  ? 'Clubhouse & Pool'
                  : `Plot #${plot.id}`}
              </h2>
              <span
                aria-live="polite" className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusBadgeClasses(
                  plot.status
                )}`}
              >
                {statusSymbol(plot.status)} {plot.status==='Pending'?'Check availability':plot.status}
              </span>
            </div>
            {plot.kannada && (
              <p className="font-kannada text-xs font-semibold text-[#102F26]/80">{plot.kannada}</p>
            )}
          </div>
          <button
            onClick={() => selectPlot(null)}
            className="w-10 h-10 -mr-1 -mt-1 rounded-xl hover:bg-[#102F26]/10 flex items-center justify-center text-[#202822] cursor-pointer"
            aria-label="Close plot details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!isAmenity && <PlotFacts plot={plot}/> }
        {hasVilla&&<p className="text-xs">Illustrative villa only. Placement and buildability are unverified. Construction is separate.</p>}
        <div className="sheetActions md:hidden flex gap-2">
          <button className="rounded-xl flex-1 text-xs bg-white min-h-11" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?'Less':'Details & photos'}</button>
          <button className="rounded-xl flex-1 text-xs bg-[#102f26] text-white min-h-11" onClick={()=>openEnquiryModal('visit',closed?null:plot.id)}>{closed?'Visit other plots':'Request site visit'}</button>
        </div>
        <div className={expanded?'space-y-3':'hidden md:block space-y-3'}>
        {!isAmenity&&<p className="text-xs text-stone-600">Check the position, facing and dimensions against the approved plan.{plot.lastVerifiedAt?' Status checked '+new Date(plot.lastVerifiedAt).toLocaleDateString('en-IN'):''}</p>}
        {/* Amenity Transparency Notice */}
        {isAmenity && (
          <div className="rounded-2xl bg-[#BE9B61]/15 border border-[#BE9B61]/40 px-3 py-2 text-xs text-[#202822]">
            {plot.kind === 'amenity'
              ? 'Proposed clubhouse and pool. Confirm current progress with the project team.'
              : 'Planned landscape park shown illustratively as a concept.'}
          </div>
        )}

        {plot.status==='Available' && plot.area>0 && plot.bill>0 && plot.area!==plot.bill &&
          <p className="text-xs text-stone-600">The land estimate uses the pricing area. Ask for a quote including charges.</p>}
        {plot.dim && <p className="planMeasurement text-sm">Plan dimensions · {plot.dim}</p>}

        <div className="text-[10px] text-stone-600 flex items-center justify-between gap-2">
          <span>{plot.lastVerifiedAt ? 'Status confirmed by staff' : 'Confirm details with the team'}</span>
          {!isAmenity && (
            <div className="flex items-center gap-0.5">
              <button
                onClick={() => cycle(-1)}
                className="w-8 h-8 rounded-lg hover:bg-[#102F26]/10 flex items-center justify-center cursor-pointer"
                aria-label="Previous plot"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => cycle(1)}
                className="w-8 h-8 rounded-lg hover:bg-[#102F26]/10 flex items-center justify-center cursor-pointer"
                aria-label="Next plot"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* ONE Primary Customer CTA */}
        <button
          onClick={() => openEnquiryModal('visit', closed?null:plot.id)}
          className="hidden md:block w-full min-h-[44px] rounded-2xl bg-[#102F26] hover:bg-[#163f33] text-[#F7F4ED] text-xs font-bold tracking-wide transition cursor-pointer"
        >
          {closed?'Visit other plots':'Request Site Visit'}
        </button>

        {/* Secondary Customer Actions */}
        <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold">
          <button
            onClick={() => openEnquiryModal(closed?'callback':'quote', closed?null:plot.id)}
            className="min-h-[40px] rounded-xl bg-white/80 hover:bg-white border border-[#102F26]/12 text-[#102F26] cursor-pointer"
          >
            {closed?'Ask about alternatives':'Written Quote'}
          </button>
          <a
            href={buildWhatsAppEnquiryUrl(plot)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] rounded-xl bg-[#25D366]/14 hover:bg-[#25D366]/24 border border-[#25D366]/35 text-[#104e2c] flex items-center justify-center gap-1"
          >
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
          </a>
        </div>

        <div className="flex items-center justify-between gap-1 pt-1 border-t border-[#102F26]/10">
          <button
            onClick={() => focusPlotFromRoad(plot.id)}
            className="flex-1 min-h-[40px] rounded-xl hover:bg-[#102F26]/8 text-[#102F26] text-[10px] font-semibold flex flex-col items-center justify-center cursor-pointer"
            title="View illustrative surroundings"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Close-up</span>
          </button>
          {!isAmenity && (
            <button
              onClick={() => toggleCompare(plot.id)}
              className={`flex-1 min-h-[40px] rounded-xl text-[10px] font-semibold flex flex-col items-center justify-center cursor-pointer ${
                inCompare ? 'bg-[#BE9B61]/25 text-[#102F26]' : 'hover:bg-[#102F26]/8 text-[#102F26]'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>{inCompare ? 'Added' : 'Compare'}</span>
            </button>
          )}
          <button
            onClick={() => toggleFavourite(plot.id)}
            className={`flex-1 min-h-[40px] rounded-xl text-[10px] font-semibold flex flex-col items-center justify-center cursor-pointer ${
              isFav ? 'text-[#956348]' : 'hover:bg-[#102F26]/8 text-[#102F26]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
            <span>Save</span>
          </button>
          {!isAmenity && (
            <button
              aria-pressed={hasVilla}
              onClick={() => {
                toggleVillaOnPlot(plot.id);
                if(!hasVilla) setExpanded(false);
              }}
              disabled={!villaEligible}
              title={
                villaEligible
                  ? 'Show illustrative contemporary villa concept (construction cost separate)'
                  : 'Concept unavailable for this plot'
              }
              className={`flex-1 min-h-[40px] rounded-xl text-[10px] font-semibold flex flex-col items-center justify-center ${
                !villaEligible
                  ? 'opacity-35 cursor-not-allowed text-stone-500'
                  : hasVilla
                  ? 'bg-[#BE9B61]/30 text-[#102F26] cursor-pointer'
                  : 'hover:bg-[#102F26]/8 text-[#102F26] cursor-pointer'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Villa</span>
            </button>
          )}
          <button
            onClick={() => setGalleryOpen(true)}
            className="flex-1 min-h-[40px] rounded-xl hover:bg-[#102F26]/8 text-[#102F26] text-[10px] font-semibold flex flex-col items-center justify-center cursor-pointer"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Photos</span>
          </button>
          <button
            onClick={() => void handleShare()}
            className="flex-1 min-h-[40px] rounded-xl hover:bg-[#102F26]/8 text-[#102F26] text-[10px] font-semibold flex flex-col items-center justify-center cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>

      </div>
      </div>
    </aside>
  );
}
