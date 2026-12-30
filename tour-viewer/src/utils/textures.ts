import {branchTexture} from './canopy';
import * as THREE from 'three';

function configureTex(
  tex: THREE.Texture,
  rx: number,
  ry: number,
  isColor = true
): THREE.Texture {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = window.innerWidth<=768?4:8;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function loadPbrTex(
  loader: THREE.TextureLoader,
  url: string,
  rx: number,
  ry: number,
  isColor: boolean
): THREE.Texture {
  const tex = loader.load(url);
  return configureTex(tex, rx, ry, isColor);
}

export interface AssetTexturePack {
  lateriteDiff: THREE.Texture;
  lateriteNor: THREE.Texture;
  lateriteRough: THREE.Texture;
  grassDiff: THREE.Texture;
  grassNor: THREE.Texture;
  grassRough: THREE.Texture;
  asphaltDiff: THREE.Texture;
  asphaltNor: THREE.Texture;
  asphaltRough: THREE.Texture;
  paverDiff: THREE.Texture;
  paverNor: THREE.Texture;
  gravelDiff: THREE.Texture;
  gravelNor: THREE.Texture;
  teakDiff: THREE.Texture;
  teakNor: THREE.Texture;
  barkDiff: THREE.Texture;
  barkNor: THREE.Texture;
  waterNormal: THREE.CanvasTexture;
  broadleafCard: THREE.Texture;
  acaciaCard: THREE.Texture;
  bougainvilleaCard: THREE.Texture;
  palmFrondCard: THREE.Texture;
  parkTurf: THREE.CanvasTexture;
  soilStrataMap: THREE.CanvasTexture;
  dispose: () => void;
}

export function createAssetTexturePack(): AssetTexturePack {
  const loader = new THREE.TextureLoader();

  const lateriteDiff = loadPbrTex(loader, '/township/assets/textures/laterite_diff.webp', 10, 10, true);
  const lateriteNor = loadPbrTex(loader, '/township/assets/textures/laterite_nor.webp', 10, 10, false);
  const lateriteRough = loadPbrTex(loader, '/township/assets/textures/laterite_rough.webp', 10, 10, false);

  const grassDiff = loadPbrTex(loader, '/township/assets/textures/grass_diff.webp', 18, 18, true);
  const grassNor = loadPbrTex(loader, '/township/assets/textures/grass_nor.webp', 18, 18, false);
  const grassRough = loadPbrTex(loader, '/township/assets/textures/grass_rough.webp', 18, 18, false);

  const asphaltDiff = loadPbrTex(loader, '/township/assets/textures/asphalt_diff.webp', 1.3, 1.3, true);
  const asphaltNor = loadPbrTex(loader, '/township/assets/textures/asphalt_nor.webp', 1.3, 1.3, false);
  const asphaltRough = loadPbrTex(loader, '/township/assets/textures/asphalt_rough.webp', 1.3, 1.3, false);

  const paverDiff = loadPbrTex(loader, '/township/assets/textures/paver_diff.webp', 3, 3, true);
  const paverNor = loadPbrTex(loader, '/township/assets/textures/paver_nor.webp', 3, 3, false);

  const gravelDiff = loadPbrTex(loader, '/township/assets/textures/gravel_diff.webp', 4, 4, true);
  const gravelNor = loadPbrTex(loader, '/township/assets/textures/gravel_nor.webp', 4, 4, false);

  const teakDiff = loadPbrTex(loader, '/township/assets/textures/teak_diff.webp', 2, 2, true);
  const teakNor = loadPbrTex(loader, '/township/assets/textures/teak_nor.webp', 2, 2, false);

  const barkDiff = loadPbrTex(loader, '/township/assets/textures/bark_diff.webp', 1, 3, true);
  const barkNor = loadPbrTex(loader, '/township/assets/textures/bark_nor.webp', 1, 3, false);

  // Botanical alpha-cutout cards (no wrap repeat!)
  const makeCard = (url: string) => {
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.wrapS = THREE.ClampToEdgeWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
    return t;
  };
  const broadleafCard = branchTexture(101,false);
  const acaciaCard = branchTexture(173,true);
  const bougainvilleaCard = makeCard('/township/assets/foliage/bougainvillea_shrub.webp');
  const palmFrondCard = makeCard('/township/assets/foliage/palm_frond.webp');

  // Fine smooth pool water normal map (high frequency, natural ripples — zero polka dots!)
  const wc = document.createElement('canvas');
  wc.width = 256;
  wc.height = 256;
  const wctx = wc.getContext('2d')!;
  const img = wctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const u = (x / 256) * Math.PI * 2;
      const v = (y / 256) * Math.PI * 2;
      const dx =
        Math.cos(u * 4 + Math.sin(v * 3) + Math.sin(5*u+2*v)) * 0.125 +
        Math.cos(u * 9 - v * 6) * 0.1 +
        Math.sin(u * 15 + v * 11) * 0.04;
      const dy =
        Math.sin(v * 5 + Math.cos(u * 4) + Math.sin(u*2-v*5)) * 0.145 +
        Math.sin(v * 8 + u * 5) * 0.1 +
        Math.cos(u * 13 - v * 14) * 0.04;
      const idx = (y * 256 + x) * 4;
      img.data[idx] = Math.floor(128 + dx * 120);
      img.data[idx + 1] = Math.floor(128 + dy * 120);
      img.data[idx + 2] = 245;
      img.data[idx + 3] = 255;
    }
  }
  wctx.putImageData(img, 0, 0);
  const waterNormal = new THREE.CanvasTexture(wc);
  configureTex(waterNormal, 3, 2, false);

  // Subtle manicured park turf (mowed stripes, natural earthy olive-green)
  const pc = document.createElement('canvas');
  pc.width = 512;
  pc.height = 512;
  const pctx = pc.getContext('2d')!;
  for (let i = 0; i < 8; i++) {
    pctx.fillStyle = i % 2 === 0 ? '#5b7e45' : '#658b4c';
    pctx.fillRect(i * 64, 0, 64, 512);
  }
  for (let i = 0; i < 6500; i++) {
    pctx.fillStyle = i % 2 === 0 ? 'rgba(195,215,150,0.08)' : 'rgba(35,62,30,0.09)';
    pctx.fillRect((i * 197) % 512, (i * 353) % 512, 2, 2);
  }
  const parkTurf = new THREE.CanvasTexture(pc);
  configureTex(parkTurf, 2, 2, true);

  // Lateritic soil strata cross-section for selected plot focus
  const sc = document.createElement('canvas');
  sc.width = 512;
  sc.height = 256;
  const sctx = sc.getContext('2d')!;
  const sg = sctx.createLinearGradient(0, 0, 0, 256);
  sg.addColorStop(0.0, '#956348');
  sg.addColorStop(0.28, '#a46142');
  sg.addColorStop(0.62, '#6b4231');
  sg.addColorStop(0.85, '#473c38');
  sg.addColorStop(1.0, '#2c2725');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 512, 256);
  for (let y = 0; y < 256; y += 7) {
    sctx.fillStyle = y < 140 ? 'rgba(210,145,105,0.14)' : 'rgba(130,128,125,0.12)';
    sctx.fillRect(0, y, 512, 2);
  }
  const soilStrataMap = new THREE.CanvasTexture(sc);
  configureTex(soilStrataMap, 1, 1, true);

  const all: THREE.Texture[] = [
    lateriteDiff,
    lateriteNor,
    lateriteRough,
    grassDiff,
    grassNor,
    grassRough,
    asphaltDiff,
    asphaltNor,
    asphaltRough,
    paverDiff,
    paverNor,
    gravelDiff,
    gravelNor,
    teakDiff,
    teakNor,
    barkDiff,
    barkNor,
    waterNormal,
    broadleafCard,
    acaciaCard,
    bougainvilleaCard,
    palmFrondCard,
    parkTurf,
    soilStrataMap,
  ];

  return {
    lateriteDiff,
    lateriteNor,
    lateriteRough,
    grassDiff,
    grassNor,
    grassRough,
    asphaltDiff,
    asphaltNor,
    asphaltRough,
    paverDiff,
    paverNor,
    gravelDiff,
    gravelNor,
    teakDiff,
    teakNor,
    barkDiff,
    barkNor,
    waterNormal,
    broadleafCard,
    acaciaCard,
    bougainvilleaCard,
    palmFrondCard,
    parkTurf,
    soilStrataMap,
    dispose: () => all.forEach((t) => t.dispose()),
  };
}

export function createEntranceSignTexture(title: string, subtitle: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Deep forest ivory luxury panel matching brand palette (#102F26 + #F7F4ED + #BE9B61)
  const bg = ctx.createLinearGradient(0, 0, 1024, 256);
  bg.addColorStop(0, '#0c261f');
  bg.addColorStop(0.5, '#133a2f');
  bg.addColorStop(1, '#0c261f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 256);

  ctx.strokeStyle = '#be9b61';
  ctx.lineWidth = 5;
  ctx.strokeRect(18, 18, 988, 220);
  ctx.strokeStyle = 'rgba(190,155,97,0.38)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(30, 30, 964, 196);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f7f4ed';
  ctx.font = '700 68px "Playfair Display", Georgia, serif';
  ctx.fillText(title.toUpperCase().slice(0, 26), 512, 108);

  ctx.fillStyle = '#be9b61';
  ctx.font = '600 25px Inter, Arial, sans-serif';
  ctx.fillText(subtitle.toUpperCase().slice(0, 50), 512, 180);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export interface PlotLabelAtlas {
  texture: THREE.CanvasTexture;
  grid: number;
  cellUv: number;
  getCell: (index: number) => { col: number; row: number };
  dispose: () => void;
}

export function createPlotLabelAtlas(ids: string[]): PlotLabelAtlas {
  const grid = Math.ceil(Math.sqrt(Math.max(1, ids.length)));
  const cellPx = 128;
  const size = Math.min(4096, grid * cellPx);
  const actualCell = size / grid;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ids.forEach((id, i) => {
    const col = i % grid;
    const row = Math.floor(i / grid);
    const cx = col * actualCell + actualCell / 2;
    const cy = row * actualCell + actualCell / 2;
    const fontSize = id.length >= 3 ? actualCell * 0.42 : actualCell * 0.48;
    ctx.font = `700 ${Math.round(fontSize)}px Inter, system-ui, sans-serif`;
    ctx.lineWidth = Math.max(5, actualCell * 0.09);
    ctx.strokeStyle = 'rgba(16, 47, 38, 0.82)';
    ctx.lineJoin = 'round';
    ctx.strokeText(id, cx, cy);
    ctx.fillStyle = '#f7f4ed';
    ctx.fillText(id, cx, cy);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 8;
  texture.needsUpdate = true;

  return {
    texture,
    grid,
    cellUv: 1 / grid,
    getCell: (index: number) => ({ col: index % grid, row: Math.floor(index / grid) }),
    dispose: () => texture.dispose(),
  };
}
