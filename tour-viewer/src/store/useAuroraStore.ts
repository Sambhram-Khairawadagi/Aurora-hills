import { create } from 'zustand';

import { localToWorld } from '../data/layoutGeometry';
import { getTerrainHeight } from '../data/terrainHeight';
import type {
  CameraPresetId,
  LightingMood,
  PerfMetrics,
  PlotFilters,
  PlotRecord,

  ProjectSettings,
  QualityTier,
  ResolvedQuality,
  ViewMode,
} from '../types/aurora';
import drawing from '../data/illustration.json';


const FAV_KEY = 'aurora_hills_favourites_v1';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'info' | 'success' | 'warn' | 'error';
}

export interface CameraRequest {
  seq: number;
  pos: [number, number, number];
  look: [number, number, number];
  durationMs?: number;
  preset?: CameraPresetId;
}

interface PersistedState {
  plots: PlotRecord[];
  settings: ProjectSettings;
}
// Public illustration. Never hydrate this from the private sales ledger.
const initial: PersistedState = {
  settings: {title:'The Aurora Hills',subtitle:'Hosa Lifestyle · Hosa Dharwad',startingPriceLabel:'Indicative land rates',baseRate:0,staffName:''},
  plots: drawing.map(p=>({
    ...p,kind:p.kind as PlotRecord['kind'],zone:p.zone as PlotRecord['zone'],
    dim:p.dim||'',geometryStatus:p.dim?'pdf_verified_dims':'schematic_approx',
    status:p.kind==='plot'?'Pending':'Amenity', area:0,bill:0,rate:0,plc:0,recorded:null,
    owner:'',sqm:null,notes:'',photo:'',roadLabel:'',facing:'',kannada:'',pdf:!!p.dim,rev:0
  }))
};

function loadFavourites(): string[] {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return arr.map(String);
    }
  } catch {
    // Ignore
  }
  return [];
}

function saveFavourites(favs: string[]): void {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
  } catch {
    // Ignore
  }
}

export function detectAutoQuality(): ResolvedQuality {
  if (typeof window === 'undefined') return 'balanced';
  const mobile = window.innerWidth <= 768 || /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency || 4;
  if (mobile || (mem && mem <= 4) || cores <= 4) return 'lite';
  if ((mem && mem >= 8) && cores >= 8 && window.innerWidth >= 1200) return 'ultra';
  return 'balanced';
}

const DEFAULT_FILTERS: PlotFilters = {
  query: '',
  owner: '',
  status: '',
  zone: '',
  facing: '',
  dataFilter: '',
};

let toastCounter = 1;
let cameraSeq = 1;

export function plotMatchesFilter(p: PlotRecord, f: PlotFilters): boolean {
  if (p.kind !== 'plot') return true;
  if(f.maxLakh && (p.status!=='Available'||!p.rate||!p.bill||Math.round(p.bill*p.rate*100)>f.maxLakh*10000000)) return false;
  if(f.minArea && p.area<f.minArea) return false;
  if(f.feature&&!p.features?.split(' · ').includes(f.feature)) return false;
  if(f.planOnly && !p.confirmedFacing) return false;
  if (f.owner && p.owner !== f.owner) return false;
  if (f.status && p.status !== f.status) return false;
  if (f.zone && p.zone !== f.zone) return false;
  if (f.facing && !p.facing.toLowerCase().includes(f.facing.toLowerCase())) return false;
  if (f.dataFilter === 'complete' && (!p.area || !p.rate)) return false;
  if (f.dataFilter === 'missing_area' && p.area > 0) return false;
  if (f.dataFilter === 'missing_dim' && p.dim.trim().length > 0) return false;
  if (f.dataFilter === 'pdf_only' && !p.pdf) return false;
  if (f.query.trim()) {
    const q = f.query.trim().toLowerCase();
    const hay = `${p.id} ${p.status} ${p.facing} ${p.zone} ${p.roadLabel} ${p.dim}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

export interface AuroraStore extends PersistedState {
  // Presentation & Navigation
  selectedPlotId: string | null;
  hoveredPlotId: string | null;
  filters: PlotFilters;
  mood: LightingMood;
  viewMode: ViewMode;
  quality: QualityTier;
  resolvedQuality: ResolvedQuality;
  labelsEnabled: boolean;
  pinsEnabled: boolean;
  showSanctionedPlan: boolean;
  hudHidden: boolean;
  activePreset: CameraPresetId;
  tourActive: boolean;
  tourPaused: boolean;
  compassDeg: number;
  cameraRequest: CameraRequest | null;
  toasts: ToastMessage[];

  // Customer features
  compareIds: string[];
  compareOpen: boolean;
  favourites: string[];
  villaPlotIds: string[];
  galleryOpen: boolean;
  filterSheetOpen: boolean;
  searchOpen: boolean;

  showDiagnostics: boolean;
  perfMetrics: PerfMetrics;

  // Actions
  selectPlot: (id: string | null, focusCamera?: boolean) => void;
  focusPlotFromRoad: (id: string) => void;
  setHoveredPlot: (id: string | null) => void;
  setFilters: (patch: Partial<PlotFilters>) => void;
  resetFilters: () => void;
  setMood: (mood: LightingMood) => void;
  setViewMode: (mode: ViewMode) => void;
  setQuality: (q: QualityTier) => void;
  toggleLabels: () => void;
  togglePins: () => void;
  setShowSanctionedPlan: (show: boolean) => void;
  setHudHidden: (hidden: boolean) => void;
  setActivePreset: (preset: CameraPresetId) => void;
  setTourActive: (active: boolean) => void;
  setTourPaused: (paused: boolean) => void;
  setCompassDeg: (deg: number) => void;
  requestCamera: (pos: [number, number, number], look: [number, number, number], durationMs?: number, preset?: CameraPresetId) => void;
  pushToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: number) => void;

  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  setCompareOpen: (open: boolean) => void;
  toggleFavourite: (id: string) => void;
  toggleVillaOnPlot: (id: string) => void;
  setGalleryOpen: (open: boolean) => void;
  openEnquiryModal: (kind: 'visit' | 'quote' | 'callback', plotId?: string | null) => void;
  setFilterSheetOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;

  setShowDiagnostics: (show: boolean) => void;
  setPerfMetrics: (m: PerfMetrics) => void;

}


const initialResolved = detectAutoQuality();

export const useAuroraStore = create<AuroraStore>((set, get) => ({
  ...initial,
  selectedPlotId: null,
  hoveredPlotId: null,
  filters: { ...DEFAULT_FILTERS },
  mood: 'day',
  viewMode: 'realistic', // Default photorealistic natural land view
  quality: 'auto',
  resolvedQuality: initialResolved,
  labelsEnabled: true,
  pinsEnabled: true,
  showSanctionedPlan: false,
  hudHidden: false,
  activePreset: 'iso',
  tourActive: false,
  tourPaused: false,
  compassDeg: 55,
  cameraRequest: null,
  toasts: [],

  compareIds: [],
  compareOpen: false,
  favourites: loadFavourites(),
  villaPlotIds: [],
  galleryOpen: false,
  filterSheetOpen: false,
  searchOpen: false,

  showDiagnostics: false,
  perfMetrics: {
    fps: 0,
    frameTimeMs: 0,
    drawCalls: 0,
    triangles: 0,
    geometries: 0,
    textures: 0,
    activeTier: initialResolved,
  },

  selectPlot: (id, focusCamera = false) => {
    set({ selectedPlotId: id });
    if (id && focusCamera) {
      const p = get().plots.find((x) => x.id === id);
      if (p) {
        const y = getTerrainHeight(p.u, p.v);
        const [wx, wy, wz] = localToWorld(p.u, p.v, y);
        const dist = p.kind === 'plot' ? (innerWidth<768?17:17.5) : 32;
        set({
          tourActive: false,
          tourPaused: false,
          cameraRequest: {
            seq: ++cameraSeq,
            pos: [wx + dist * 0.55, wy + dist * 0.72, wz + dist * 0.9],
            look: innerWidth<768?[wx+2.55,wy+.6,wz+4.15]:[wx,wy+1.15,wz],
            durationMs: 750,
          },
        });
      }
    }
  },

  focusPlotFromRoad: (id) => {
    const p = get().plots.find((x) => x.id === id);
    if (!p) return;
    const facingOffset: [number, number] =
      p.facing.includes('North')
        ? [0, -5.5]
        : p.facing.includes('South')
        ? [0, 5.5]
        : p.facing.includes('East')
        ? [5.5, 0]
        : [-5.5, 0];
    const camU = p.u + facingOffset[0];
    const camV = p.v + facingOffset[1];
    const cy = getTerrainHeight(camU, camV) + 1.85;
    const ty = getTerrainHeight(p.u, p.v) + 0.6;
    const camW = localToWorld(camU, camV, cy);
    const tgtW = localToWorld(p.u, p.v, ty);
    set({
      selectedPlotId: id,
      tourActive: false,
      viewMode: get().viewMode === 'masterplan' ? 'realistic' : get().viewMode,
      cameraRequest: {
        seq: ++cameraSeq,
        pos: camW,
        look: tgtW,
        durationMs: 850,
      },
    });
  },

  setHoveredPlot: (id) => set({ hoveredPlotId: id }),
  setFilters: (patch) => set((s) => ({ filters: { ...s.filters, ...patch } })),
  resetFilters: () => set({ filters: { ...DEFAULT_FILTERS } }),
  setMood: (mood) => set({ mood }),
  setViewMode: (viewMode) => {
    const previous=get().viewMode;
    set({ viewMode, showSanctionedPlan: false });
    if(viewMode==='realistic' && previous!=='realistic'){
      get().requestCamera([48,62,102],[-4,1.5,10],1000,'iso');
    }
    if (viewMode === 'masterplan') {
      set({
        tourActive: false,
        cameraRequest: { seq: ++cameraSeq, pos: [-6, 146, 6], look: [-6, 0, 5], durationMs: 800, preset: 'overview' },
      });
    } else if (viewMode === 'street') {
      const startY = getTerrainHeight(-1.4, -28) + 1.75;
      const lookY = getTerrainHeight(0.2, 18) + 2.1;
      set({
        tourActive: false,
        cameraRequest: {
          seq: ++cameraSeq,
          pos: localToWorld(-1.4, -28, startY),
          look: localToWorld(0.2, 18, lookY),
          durationMs: 850,
          preset: 'street',
        },
      });
    }
  },
  setQuality: (quality) => {
    const resolved = quality === 'auto' ? detectAutoQuality() : quality;
    set({ quality, resolvedQuality: resolved });
  },
  toggleLabels: () => set((s) => ({ labelsEnabled: !s.labelsEnabled })),
  togglePins: () => set((s) => ({ pinsEnabled: !s.pinsEnabled })),
  setShowSanctionedPlan: (showSanctionedPlan) => set({ showSanctionedPlan }),
  setHudHidden: (hudHidden) => set({ hudHidden }),
  setActivePreset: (activePreset) => set({ activePreset }),
  setTourActive: (tourActive) => set({ tourActive, tourPaused: false }),
  setTourPaused: (tourPaused) => set({ tourPaused }),
  setCompassDeg: (compassDeg) => set({ compassDeg }),
  requestCamera: (pos, look, durationMs = 850, preset) =>
    set({
      selectedPlotId:preset?null:get().selectedPlotId,
      tourActive: false,
      tourPaused: false,
      activePreset: preset ?? get().activePreset,
      cameraRequest: { seq: ++cameraSeq, pos, look, durationMs, preset },
    }),

  pushToast: (text, tone = 'info') => {
    const id = toastCounter++;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, text, tone }] }));
    setTimeout(() => get().dismissToast(id), 4000);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  toggleCompare: (id) => {
    const s = get();
    if (s.compareIds.includes(id)) {
      set({ compareIds: s.compareIds.filter((x) => x !== id) });
      return;
    }
    if (s.compareIds.length >= 3) {
      get().pushToast('Compare up to 3 plots at a time', 'warn');
      return;
    }
    set({ compareIds: [...s.compareIds, id] });
    get().pushToast(`Plot #${id} added to comparison`, 'success');
  },
  clearCompare: () => set({ compareIds: [], compareOpen: false }),
  setCompareOpen: (compareOpen) => set({ compareOpen }),

  toggleFavourite: (id) => {
    const s = get();
    const next = s.favourites.includes(id)
      ? s.favourites.filter((x) => x !== id)
      : [...s.favourites, id];
    saveFavourites(next);
    set({ favourites: next });
    get().pushToast(
      next.includes(id) ? `Plot #${id} saved to favourites` : `Plot #${id} removed from favourites`,
      'info'
    );
  },

  toggleVillaOnPlot: (id) => {
    const s = get();
    const plot = s.plots.find((p) => p.id === id);
    if (!plot || !plot.showModel || plot.kind !== 'plot' || plot.w<2 || plot.l<2 || plot.status==='Booked' || plot.status==='Sold') {
      get().pushToast('Villa concept unavailable — plot geometry/area not yet verified', 'warn');
      return;
    }
    const next = s.villaPlotIds.includes(id)
      ? s.villaPlotIds.filter((x) => x !== id)
      : [...s.villaPlotIds, id];
    set({ villaPlotIds: next });
    if (next.includes(id)) {
      const scale = Math.min(plot.w / 15, plot.l / 13);
      const y = getTerrainHeight(plot.u, plot.v) + .2;
      const portrait = innerWidth < 768;
      const distance = scale * (portrait ? Math.max(52,26*innerHeight/innerWidth) : 27);
      const side = portrait || s.hudHidden ? 0 : -4.45 * scale;
      set({
        selectedPlotId: id,
        tourActive: false,
        viewMode: 'realistic',
        cameraRequest: {
          seq: ++cameraSeq,
          pos: localToWorld(plot.u + .43*distance, plot.v + .9*distance, y+scale*9.8),
          look: localToWorld(plot.u + side, plot.v - side*.48, y+scale*(portrait ? -.25 : 3.35)),
          durationMs: 790
        }
      });
    } else if (s.selectedPlotId===id) get().selectPlot(id,true);
    get().pushToast(
      next.includes(id)
        ? `Showing illustrative villa concept on Plot #${id} (land cost separate)`
        : `Removed villa concept from Plot #${id}`,
      'info'
    );
  },

  openEnquiryModal: (kind,plotId) => {
    window.parent.postMessage({type:'aurora-enquiry',kind,plot:plotId||null},location.origin);
  },
  setGalleryOpen: (galleryOpen) => set({ galleryOpen }),
  setFilterSheetOpen: (filterSheetOpen) => set({ filterSheetOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),

  setShowDiagnostics: (showDiagnostics) => set({ showDiagnostics }),
  setPerfMetrics: (perfMetrics) => set({ perfMetrics }),
}));
