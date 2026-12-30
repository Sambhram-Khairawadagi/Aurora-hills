import {
  Camera,
  ChevronDown,
  ChevronUp,
  GitCompare,
  Maximize2,
  Map as MapIcon,
  Pause,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { journey, CAMERA_PRESETS } from '../../data/layoutGeometry';
import { useAuroraStore } from '../../store/useAuroraStore';
import type { ViewMode } from '../../types/aurora';

const staffView=new URLSearchParams(location.search).get('mode')==='register';
export function BottomDock() {
  const hudHidden = useAuroraStore((s) => s.hudHidden);
  const viewMode = useAuroraStore((s) => s.viewMode);
  const showSanctionedPlan = useAuroraStore((s) => s.showSanctionedPlan);
  const tourActive = useAuroraStore((s) => s.tourActive);
  const tourPaused = useAuroraStore((s) => s.tourPaused);
  const compassDeg = useAuroraStore((s) => s.compassDeg);
  const compareIds = useAuroraStore((s) => s.compareIds);

  const setViewMode = useAuroraStore((s) => s.setViewMode);
  const setShowSanctionedPlan = useAuroraStore((s) => s.setShowSanctionedPlan);
  const requestCamera = useAuroraStore((s) => s.requestCamera);
  const setTourActive = useAuroraStore((s) => s.setTourActive);
  const setTourPaused = useAuroraStore((s) => s.setTourPaused);
  const setCompareOpen = useAuroraStore((s) => s.setCompareOpen);
  const setGalleryOpen = useAuroraStore((s) => s.setGalleryOpen);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [places,showPlaces]=useState(false);
  const destinations=['entrance','clubhouse','park','ridge','nh48'] as const;
  const go=(key:typeof destinations[number]|'iso')=>{
    showPlaces(false);setMobileMenuOpen(false);
    useAuroraStore.getState().selectPlot(null);
    requestCamera(CAMERA_PRESETS[key].pos,CAMERA_PRESETS[key].look,1250,key);
  };
  useEffect(()=>{
    const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){showPlaces(false);setMobileMenuOpen(false)}};
    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[]);
  const [step,jump]=useState(0);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const last=step===journey.length-1;
  useEffect(()=>{
    if(!tourActive){jump(0);return;}
    const key=journey[step][0], preset=CAMERA_PRESETS[key];
    useAuroraStore.setState({selectedPlotId:null,viewMode:'realistic',activePreset:key,showSanctionedPlan:false,
      cameraRequest:{seq:Date.now(),preset:key,pos:preset.pos,look:preset.look,durationMs:1800}});
  },[step,tourActive]);
  useEffect(()=>{
    if(!tourActive||tourPaused||reduced||last)return;
    const timer=setTimeout(()=>jump(step+1),4800);
    return ()=>clearTimeout(timer);
  },[step,tourActive,tourPaused,reduced,last]);

  if (hudHidden) return null;

  const modes: Array<{ id: ViewMode; label: string }> = [
    { id: 'realistic', label: '3D view' },
    { id: 'masterplan', label: 'Masterplan' },
    { id: 'street', label: 'Street View' },
    { id: 'lifestyle', label: 'Lifestyle' },
  ];

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 pb-safe px-3 flex flex-col gap-2 pointer-events-none">
      {/* Contextual Strip (Availability Legend / Masterplan Switch / Lifestyle Note / Tour Controls) */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {viewMode === 'masterplan' && (
          <div className="pointer-events-auto luxury-panel rounded-full p-1 flex items-center gap-1">
            <button
              onClick={() => setShowSanctionedPlan(false)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold cursor-pointer ${
                !showSanctionedPlan ? 'bg-[#102F26] text-[#F7F4ED]' : 'text-[#202822]'
              }`}
            >
              Illustrative 3D Model
            </button>
            <button
              onClick={() => setShowSanctionedPlan(true)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold cursor-pointer ${
                showSanctionedPlan ? 'bg-[#102F26] text-[#F7F4ED]' : 'text-[#202822]'
              }`}
            >
              View 2D plan
            </button>
          </div>
        )}

        {viewMode === 'lifestyle' && (
          <div className="pointer-events-auto luxury-dark rounded-full px-3.5 py-1.5 text-[11px] text-[#F7F4ED]">
            <span className="text-[#BE9B61] font-bold">Illustrative Concept:</span> Example villas only. Construction is separate.
          </div>
        )}

        {viewMode === 'street' && (
          <div className="pointer-events-auto luxury-dark rounded-full px-3.5 py-1.5 flex items-center gap-3 text-[11px] text-[#F7F4ED]">
            <span>Use WASD / Arrows or drag to explore</span>
            <button
              onClick={() => {
                setViewMode('realistic');
                requestCamera(CAMERA_PRESETS.iso.pos, CAMERA_PRESETS.iso.look, 800, 'iso');
              }}
              className="px-2.5 py-1 rounded-full bg-[#BE9B61] text-[#102F26] font-bold cursor-pointer"
            >
              Exit Street View
            </button>
          </div>
        )}

        {tourActive && (
          <div className="pointer-events-auto luxury-dark rounded-2xl px-3 py-2 text-xs text-white text-center">
            <p aria-live="polite">{step+1} / {journey.length} · {journey[step][1]}</p>
            <div className="flex gap-2 items-center justify-center">
              <button aria-label="Previous stop" className="p-3 disabled:opacity-40" disabled={!step} onClick={()=>jump(step-1)}>←</button>
              {!last&&!reduced&&<button onClick={()=>setTourPaused(!tourPaused)} className="p-3 flex items-center gap-1">
                {tourPaused?<Play size={14}/>:<Pause size={14}/>}{tourPaused?'Resume':'Pause'}</button>}
              {!last?<button className="p-3" onClick={()=>jump(step+1)}>Next →</button>:<>
                <button className="p-2" onClick={()=>{
                  setTourActive(false);const s=useAuroraStore.getState();s.resetFilters();s.setFilters({status:'Available'});s.setViewMode('masterplan');
                }}>Available plots</button>
                {!staffView&&<button className="p-2" onClick={()=>{setTourActive(false);useAuroraStore.getState().openEnquiryModal('visit',null)}}>Site visit</button>}
              </>}
              <button className="flex items-center gap-1 p-2" onClick={()=>{setTourActive(false);requestCamera(CAMERA_PRESETS.iso.pos,CAMERA_PRESETS.iso.look,750,'iso')}}><Square size={12}/>Exit</button>
            </div>
          </div>
        )}
      </div>

      {/* Main Bottom Row */}
      <div className="flex items-end justify-between gap-2">
        {/* Left: Synced North Compass (tablet/desktop) */}
        <div className="pointer-events-auto hidden md:flex luxury-panel rounded-2xl p-2 items-center gap-2">
          <div
            className="relative w-10 h-10 rounded-full border border-[#102F26]/20 bg-[#F7F4ED] flex items-center justify-center"
            title="Illustrative compass · confirm against survey"
          >
            <div
              className="w-full h-full flex flex-col items-center justify-start pt-0.5"
              style={{ transform: `rotate(${compassDeg}deg)` }}
            >
              <span className="text-[8px] font-black text-[#956348] leading-none">N</span>
              <div className="w-0 h-0 border-l-[3px] border-r-[3px] border-b-[9px] border-l-transparent border-r-transparent border-b-[#956348]" />
              <div className="w-0 h-0 border-l-[3px] border-r-[3px] border-t-[7px] border-l-transparent border-r-transparent border-t-[#102F26]/35" />
            </div>
          </div>
          <div className="text-[10px] leading-tight pr-1">
            <div className="font-bold text-[#102F26]">389 Plots</div>
            <div className="text-[#956348] font-medium">Illustrative 3D</div>
          </div>
        </div>

        {/* Center: Mobile collapsible modes / Desktop concise camera strip */}
        <div className="pointer-events-auto flex flex-col items-center gap-1.5 mx-auto">
          {places&&<div className="placeMenu luxury-panel lg:hidden">
            {destinations.map(k=><button key={k} onClick={()=>go(k)}>{CAMERA_PRESETS[k].label}</button>)}
          </div>}
          {mobileMenuOpen && (
            <div className="lg:hidden luxury-panel rounded-2xl p-1.5 flex flex-wrap justify-center gap-1 max-w-[92vw]">
              {modes.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    setViewMode(m.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold cursor-pointer ${
                    viewMode === m.id ? 'bg-[#102F26] text-[#F7F4ED]' : 'text-[#202822]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setGalleryOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="min-h-[40px] px-3 rounded-xl text-xs font-semibold text-[#102F26] bg-[#BE9B61]/25 flex items-center gap-1 cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5" /> Photos
              </button>
            </div>
          )}

          <div className="viewDock luxury-panel rounded-2xl p-1 flex items-center gap-0.5 max-w-[96vw] overflow-x-auto no-scrollbar">
            <button
              aria-label="View mode" aria-expanded={mobileMenuOpen} onClick={() => {showPlaces(false);setMobileMenuOpen((v) => !v)}}
              className="lg:hidden min-h-[40px] px-2.5 rounded-xl bg-[#102F26] text-[#F7F4ED] text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <MapIcon className="w-3.5 h-3.5 text-[#BE9B61]" />
              <span>View</span>
              {mobileMenuOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
            </button>

            <button className="lg:hidden" onClick={()=>go('iso')}>Overview</button>
            <button className="lg:hidden" aria-expanded={places} onClick={()=>{setMobileMenuOpen(false);showPlaces(!places)}}>Places {places?'−':'+'}</button>
            {(['iso', 'entrance', 'clubhouse', 'park', 'ridge', 'nh48'] as const).map((k) => (
              <button
                key={k}
                onClick={()=>go(k)}
                className="hidden lg:block min-h-[40px] px-2.5 rounded-xl text-[11px] font-semibold text-[#202822] hover:bg-[#102F26]/10 whitespace-nowrap transition cursor-pointer"
              >
                {CAMERA_PRESETS[k].label}
              </button>
            ))}

            <button
              onClick={() => {showPlaces(false);setMobileMenuOpen(false);setTourActive(!tourActive)}}
              className="order-first lg:order-last min-h-[40px] px-3 rounded-xl bg-[#102F26] text-[#BE9B61] text-[11px] font-bold flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" /> Tour
            </button>
          </div>
        </div>

        {/* Right: Compare Shortlist / Reset / Fullscreen */}
        <div className="compareDock pointer-events-auto flex items-center gap-1.5">
          {compareIds.length > 0 && (
            <button
              onClick={() => setCompareOpen(true)}
              className="luxury-dark min-h-[44px] px-3 rounded-2xl text-[#F7F4ED] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <GitCompare className="w-4 h-4 text-[#BE9B61]" />
              <span>Compare ({compareIds.length})</span>
            </button>
          )}
          <button
            onClick={() =>
              requestCamera(CAMERA_PRESETS.iso.pos, CAMERA_PRESETS.iso.look, 750, 'iso')
            }
            className="luxury-panel hidden sm:flex w-11 h-11 rounded-2xl items-center justify-center text-[#102F26] cursor-pointer"
            title="Reset camera to overview"
            aria-label="Reset camera"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={toggleFullscreen}
            className="luxury-panel hidden sm:flex w-11 h-11 rounded-2xl items-center justify-center text-[#102F26] cursor-pointer"
            title="Toggle fullscreen"
            aria-label="Toggle fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
