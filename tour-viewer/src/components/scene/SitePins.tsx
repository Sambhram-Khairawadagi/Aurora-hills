import { Html } from '@react-three/drei';
import { Building2, Droplets, Landmark as GateIcon, Route, Trees } from 'lucide-react';
import { LANDMARKS } from '../../data/landmarks';
import { CAMERA_PRESETS } from '../../data/layoutGeometry';
import { getTerrainHeight } from '../../data/terrainHeight';
import { useAuroraStore } from '../../store/useAuroraStore';

/**
 * Crisp fixed-screen-pixel architectural site markers.
 * IMPORTANT: No `distanceFactor` so labels NEVER expand across the screen as the camera approaches!
 */
export function SitePins() {
  const pinsEnabled = useAuroraStore((s) => s.pinsEnabled);
  const viewMode = useAuroraStore((s) => s.viewMode);
  const hudHidden = useAuroraStore((s) => s.hudHidden);
  const selectPlot = useAuroraStore((s) => s.selectPlot);
  const requestCamera = useAuroraStore((s) => s.requestCamera);
  const selectedPlotId = useAuroraStore((s) => s.selectedPlotId);

  if (viewMode==='masterplan'||selectedPlotId || !pinsEnabled || hudHidden || viewMode === 'street') return null;

  const siteLandmarks = LANDMARKS.filter((lm) => lm.modelPos);

  const IconFor = (key: string) => {
    switch (key) {
      case 'gate':
        return <GateIcon className="w-3 h-3 text-[#BE9B61]" />;
      case 'tank':
        return <Droplets className="w-3 h-3 text-amber-300" />;
      case 'park':
        return <Trees className="w-3 h-3 text-emerald-300" />;
      case 'club':
        return <Building2 className="w-3 h-3 text-sky-300" />;
      default:
        return <Route className="w-3 h-3 text-stone-300" />;
    }
  };

  return (
    <group>
      {siteLandmarks.map((lm) => {
        if (!lm.modelPos) return null;
        if (lm.id === 'park' && selectedPlotId === '99') return null;
        if (lm.id === 'club' && selectedPlotId === '100') return null;
        const [u, v] = lm.modelPos;
        const baseH = getTerrainHeight(u, v);
        const yOff = lm.id === 'tank' ? 15.6 : lm.id === 'club' ? 8.2 : lm.id === 'entry' ? 7.6 : 4.6;
        return (
          <Html
            key={lm.id}
            position={[u, baseH + yOff, v]}
            center
            zIndexRange={[10, 0]}
            style={{ pointerEvents: 'auto' }}
          >
            <button
              aria-label={lm.name}
              onClick={(e) => {
                e.stopPropagation();
                if (lm.action === 'park') selectPlot('99', true);
                else if (lm.action === 'club') selectPlot('100', true);
                else if (lm.action === 'nh')
                  requestCamera(CAMERA_PRESETS.nh48.pos, CAMERA_PRESETS.nh48.look, 900, 'nh48');
                else if (lm.action === 'tank')
                  requestCamera(CAMERA_PRESETS.ridge.pos, CAMERA_PRESETS.ridge.look, 850, 'ridge');
                else if (lm.action === 'entrance')
                  requestCamera(CAMERA_PRESETS.entrance.pos, CAMERA_PRESETS.entrance.look, 800, 'entrance');
              }}
              className="group flex items-center gap-1.5 rounded-full bg-[#102F26]/88 hover:bg-[#102F26] text-[#F7F4ED] border border-[#BE9B61]/45 px-2.5 py-1 text-[10px] font-semibold shadow-lg backdrop-blur-md whitespace-nowrap transition-transform hover:scale-105 cursor-pointer"
            >
              {IconFor(lm.iconKey)}
              <span className="hidden lg:inline">{lm.name}</span>
              <span className="text-[9px] font-bold text-[#BE9B61] hidden xl:inline">
                {lm.dist}
              </span>
            </button>
          </Html>
        );
      })}
    </group>
  );
}
