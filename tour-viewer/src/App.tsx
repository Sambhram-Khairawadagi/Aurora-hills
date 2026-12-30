import {StockBar} from './components/ui/StockBar';
import { PlotHover } from './components/ui/PlotFacts';
import { watchPlotStatus } from './store/plotStatus';
import {CAMERA_PRESETS} from './data/layoutGeometry';
import {SiteLens} from './components/ui/SiteLens';
import { Component, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AuroraScene } from './components/scene/AuroraScene';
import { LoadingOverlay } from './components/ui/LoadingOverlay';
import { TopBar } from './components/ui/TopBar';
import { BottomDock } from './components/ui/BottomDock';
import { PlotInspector } from './components/ui/PlotInspector';

import { Toast } from './components/ui/Toast';
import {
  CompareModal,
  FilterSheet,
  PerfDiagnosticsPanel,
  SanctionedPlanOverlay,
  SitePhotosModal,

} from './components/ui/CustomerModals';
import { useAuroraStore } from './store/useAuroraStore';

class SceneErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#102F26] text-[#F7F4ED] p-6 text-center gap-4">
          <img src="/township/logo.png" alt="The Aurora Hills" className="h-14 brightness-0 invert" />
          <h1 className="font-display text-2xl font-bold">View the layout in 2D</h1>
          <p className="text-xs text-[#F7F4ED]/80 max-w-sm">
            WebGL 3D could not initialize on this device. You can inspect the original layout directly below.
          </p>
          <img
            src="/images/sanctioned-layout-map.png"
            alt="Sanctioned Layout Map"
            className="max-h-[58vh] rounded-2xl border border-[#BE9B61]/40 object-contain"
          />
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  useEffect(watchPlotStatus, []);
  const staff=new URLSearchParams(location.search).get('mode')==='register';
  useEffect(()=>{
    const signal=(action:string)=>window.parent.postMessage({type:'aurora-activity',action},location.origin);
    const click=(e:MouseEvent)=>{
      if(!staff&&e.target instanceof Element&&e.target.closest('a[href^="https://wa.me/"]'))signal('whatsapp');
    };
    document.addEventListener('click',click);
    const off=useAuroraStore.subscribe((s,prev)=>{
      const id=s.selectedPlotId;
      if(id&&id!==prev.selectedPlotId&&s.plots.some(p=>p.id===id&&p.kind==='plot')) {
        if(staff)window.parent.postMessage({type:'aurora-selection',id},location.origin);
        else signal('plot');
      }
      if(staff)return;
      if(s.tourActive&&!prev.tourActive)signal('tour');
      if(s.compareOpen&&!prev.compareOpen)signal('compare');
      if(s.favourites.length>prev.favourites.length)signal('save');
      if(!s.filterSheetOpen&&prev.filterSheetOpen&&s.filters.maxLakh)signal('budget');
    });
    return ()=>{off();document.removeEventListener('click',click);};
  },[staff]);
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => {
    setReady(true);
    window.parent.postMessage({type:'aurora-ready'},location.origin);
  }, []);
  useEffect(()=>{
    if (!ready) return;
    const state=useAuroraStore.getState();
    const valid=(id:string)=>state.plots.some(p=>p.id===id && p.kind==='plot');
    const params = new URLSearchParams(location.search);
    const plot = params.get('plot')||'';
    if(valid(plot)) state.selectPlot(plot,true);
    else if(params.get('view')==='clubhouse'){
      const c=CAMERA_PRESETS.clubhouse;
      state.requestCamera(c.pos,c.look,820,'clubhouse');
    } else if(params.has('compare')){
      const ids=[...new Set(params.get('compare')!.split(',').filter(valid))].slice(0,3);
      ids.forEach(state.toggleCompare);
      if(ids.length) state.setCompareOpen(true);
    }
  }, [ready]);
  return (
    <main className="relative w-full h-full overflow-hidden bg-[#102F26]">
      <SceneErrorBoundary>
      <LoadingOverlay visible={!ready} />
        <AuroraScene onReady={handleReady} />
      </SceneErrorBoundary>
      <SanctionedPlanOverlay />
      <TopBar />
      <StockBar />
      <SiteLens />
      {!staff&&<PlotInspector />}
      <PlotHover />

      <BottomDock />

      <CompareModal />
      <FilterSheet />
      <SitePhotosModal />

      <PerfDiagnosticsPanel />
      <Toast />
    </main>
  );
}

export default App;
