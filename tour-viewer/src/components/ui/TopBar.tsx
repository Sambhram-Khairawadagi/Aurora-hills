import { useState } from 'react';
import {
  Camera,
  Eye,
  EyeOff,
  Filter,
  Moon,
  Search,
  Sun,
  Sunrise,
  X,
} from 'lucide-react';
import { useAuroraStore } from '../../store/useAuroraStore';
import type { LightingMood, ViewMode } from '../../types/aurora';

export function TopBar() {
  const settings = useAuroraStore((s) => s.settings);
  const viewMode = useAuroraStore((s) => s.viewMode);
  const mood = useAuroraStore((s) => s.mood);
  const hudHidden = useAuroraStore((s) => s.hudHidden);
  const filters = useAuroraStore((s) => s.filters);
  const plots = useAuroraStore((s) => s.plots);
  const searchOpen = useAuroraStore((s) => s.searchOpen);

  const setViewMode = useAuroraStore((s) => s.setViewMode);
  const setMood = useAuroraStore((s) => s.setMood);
  const setHudHidden = useAuroraStore((s) => s.setHudHidden);
  const setFilters = useAuroraStore((s) => s.setFilters);
  const selectPlot = useAuroraStore((s) => s.selectPlot);
  const setFilterSheetOpen = useAuroraStore((s) => s.setFilterSheetOpen);
  const setGalleryOpen = useAuroraStore((s) => s.setGalleryOpen);
  const setSearchOpen = useAuroraStore((s) => s.setSearchOpen);

  const [moodMenu, setMoodMenu] = useState(false);

  if (hudHidden) {
    return (
      <div className="fixed top-3 right-3 z-40 pt-safe">
        <button
          onClick={() => setHudHidden(false)}
          className="luxury-dark min-h-[44px] min-w-[44px] px-3 rounded-full text-[#F7F4ED] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          aria-label="Show controls"
        >
          <Eye className="w-4 h-4 text-[#BE9B61]" />
          <span>Controls</span>
        </button>
      </div>
    );
  }

  const activeFilterCount = [
    filters.status,
    filters.zone,
    filters.facing,
    filters.feature,filters.dataFilter,filters.maxLakh,filters.minArea,filters.planOnly,
  ].filter(Boolean).length;

  const modes: Array<{ id: ViewMode; label: string }> = [
    { id: 'realistic', label: 'Realistic' },
    { id: 'masterplan', label: 'Masterplan' },
    { id: 'street', label: 'Street View' },
    { id: 'lifestyle', label: 'Lifestyle' },
  ];

  const moods: Array<{ id: LightingMood; label: string; icon: typeof Sun }> = [
    { id: 'day', label: 'Daylight', icon: Sun },
    { id: 'golden', label: 'Golden Hour', icon: Sunrise },
    { id: 'night', label: 'Night', icon: Moon },
  ];

  const CurrentMoodIcon = moods.find((m) => m.id === mood)?.icon ?? Sunrise;

  const term=filters.query.trim().toLowerCase();
  const matches=searchOpen?plots.filter(p=>p.kind==='plot'&&(p.id.startsWith(term)||p.facing.toLowerCase().includes(term))):[];
  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    const exact = plots.find((p) => p.id === filters.query.trim());
    if (exact) {
      setFilters({query:''});
      selectPlot(exact.id, true);
      setSearchOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-30 pt-safe px-3 flex items-center justify-between gap-2 pointer-events-none">
      {/* Compact Brand Header */}
      <div className="brandBar pointer-events-auto luxury-panel rounded-2xl px-2.5 py-1.5 flex items-center gap-2.5 min-h-[44px]">
        <img
          src="/township/logo.png"
          alt="The Aurora Hills"
          className="h-7 w-auto object-contain"
        />
        <div className="leading-tight pr-1 hidden sm:block">
          <div className="font-display font-bold text-[#102F26] text-sm whitespace-nowrap">
            {settings.title}
          </div>
          <div className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#956348] whitespace-nowrap">
            Dharwad · {settings.startingPriceLabel}
          </div>
        </div>
      </div>

      {/* Desktop View Mode Switcher */}
      <nav
        aria-label="Viewing modes"
        className="pointer-events-auto hidden lg:flex luxury-panel rounded-2xl p-1 items-center gap-0.5"
      >
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => setViewMode(m.id)}
            className={`px-3 py-2 rounded-xl text-[11px] font-semibold transition cursor-pointer whitespace-nowrap ${
              viewMode === m.id
                ? 'bg-[#102F26] text-[#F7F4ED]'
                : 'text-[#202822] hover:bg-[#102F26]/8'
            }`}
          >
            {m.label}
          </button>
        ))}
      </nav>

      {/* Right Minimal Floating Actions (44x44 min touch targets!) */}
      <div className="pointer-events-auto flex items-center gap-1.5">
        {searchOpen ? (
          <div className="findPlot luxury-panel rounded-2xl px-3 min-h-[44px] flex items-center gap-2">
            <div className="suggestions">
              {matches.length===0&&<p>No matching plots</p>}
              {matches.slice(0,30).map(p=><button key={p.id} onClick={()=>{selectPlot(p.id,true);setFilters({query:''});setSearchOpen(false)}}>
                <b>Plot {p.id}</b> · {p.zone} zone · {p.status==='Pending'?'Check status':p.status}
              </button>)}
              {matches.length>30&&<small>Enter more digits to narrow the list.</small>}
            </div>
            <Search className="w-4 h-4 text-[#102F26] shrink-0" />
            <input
              autoFocus
              value={filters.query}
              onChange={(e) => setFilters({ query: e.target.value })}
              onKeyDown={handleSearchKey}
              placeholder="Plot number"
              aria-label="Search plots"
              className="w-28 sm:w-36 bg-transparent text-xs font-medium text-[#202822] placeholder:text-stone-500 outline-none"
            />
            <button
              onClick={() => {
                setFilters({ query: '' });
                setSearchOpen(false);
              }}
              className="p-1 text-stone-600 hover:text-[#102F26] cursor-pointer"
              aria-label="Close search"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="luxury-panel w-11 h-11 rounded-2xl flex items-center justify-center text-[#102F26] hover:bg-[#F7F4ED] cursor-pointer"
            aria-label="Search plots"
            title="Search plots"
          >
            <Search className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={() => setFilterSheetOpen(true)}
          className={`relative w-11 h-11 rounded-2xl flex items-center justify-center cursor-pointer transition ${
            activeFilterCount > 0
              ? 'bg-[#102F26] text-[#F7F4ED] border border-[#BE9B61]/60'
              : 'luxury-panel text-[#102F26] hover:bg-[#F7F4ED]'
          }`}
          aria-label="Filter plots"
          title="Filter plots"
        >
          <Filter className="w-4 h-4" />
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#BE9B61] text-[#102F26] text-[9px] font-black flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>

        {/* Lighting Mood Menu */}
        <div className="relative">
          <button
            onClick={() => setMoodMenu((v) => !v)}
            className="luxury-panel w-11 h-11 rounded-2xl flex items-center justify-center text-[#102F26] hover:bg-[#F7F4ED] cursor-pointer"
            aria-label="Lighting mood"
            title="Lighting mood"
          >
            <CurrentMoodIcon className="w-4 h-4 text-[#956348]" />
          </button>
          {moodMenu && (
            <div className="absolute right-0 top-12 w-40 luxury-panel rounded-2xl p-1.5 space-y-0.5 z-40">
              {moods.map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      setMood(m.id);
                      setMoodMenu(false);
                    }}
                    className={`w-full px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                      mood === m.id
                        ? 'bg-[#102F26] text-[#F7F4ED]'
                        : 'text-[#202822] hover:bg-[#102F26]/8'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Real Site Photos */}
        <button
          onClick={() => setGalleryOpen(true)}
          className="luxury-panel w-11 h-11 rounded-2xl flex items-center justify-center text-[#102F26] hover:bg-[#F7F4ED] cursor-pointer"
          aria-label="View actual site photos"
          title="Actual site photos"
        >
          <Camera className="w-4 h-4" />
        </button>

        {/* Hide HUD for pure cinematic exploration */}
        <button
          onClick={() => setHudHidden(true)}
          className="luxury-panel w-11 h-11 rounded-2xl hidden md:flex items-center justify-center text-[#102F26] hover:bg-[#F7F4ED] cursor-pointer"
          aria-label="Hide interface"
          title="Hide interface"
        >
          <EyeOff className="w-4 h-4" />
        </button>

        <a href="/#layout" target="_top" className="luxury-panel w-11 h-11 rounded-2xl flex items-center justify-center" aria-label="Exit tour" title="Back to Aurora Hills"><X size={19}/></a>
      </div>
    </header>
  );
}
