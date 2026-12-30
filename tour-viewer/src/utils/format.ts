import type { AttributionInfo, PlotFacing, PlotRecord, PlotStatus } from '../types/aurora';

export const STATUS_OPTIONS: Array<Exclude<PlotStatus, 'Amenity'>> = [
  'Available',
  'Reserved',
  'Booked',
  'Sold',
  'Pending',
];

export const FACING_OPTIONS: PlotFacing[] = [
  'North',
  'South',
  'East',
  'West',
  'North & East',
  'North & West',
  'South & East',
  'South & West',
];

export function plotPricingArea(p: PlotRecord): number {
  return p.bill > 0 ? p.bill : p.area;
}

export function plotTotalAmount(p: PlotRecord): number | null {
  if (p.status !== 'Available' || !p.bill || !p.rate) return null;
  return Math.round(p.bill * p.rate * 100) / 100;
}

/**
 * Formats Indian Rupee currency strictly. Never outputs "₹0" for missing/unverified prices.
 */
export function formatINR(value: number | null | undefined, emptyLabel = 'Pending verification'): string {
  if (value == null || !Number.isFinite(value) || value <= 0) return emptyLabel;
  const rounded = Math.round(value * 100) / 100;
  const isWhole = Math.abs(rounded - Math.round(rounded)) < 0.005;
  return (
    '₹' +
    rounded.toLocaleString('en-IN', {
      minimumFractionDigits: isWhole ? 0 : 2,
      maximumFractionDigits: isWhole ? 0 : 2,
    })
  );
}

export function formatLakhs(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value) || value <= 0) return 'On request';
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  return `₹${(value / 100000).toFixed(2)} L`;
}

export function plcLabel(plc: number): string {
  if (Math.abs(plc - 1) < 0.001) return 'Regular (×1.00)';
  if (Math.abs(plc - 1.1) < 0.001) return 'Main Road (×1.10)';
  if (Math.abs(plc - 1.15) < 0.001) return 'Corner (×1.15)';
  if (!plc) return 'Pending / Custom';
  return `Custom (×${plc.toFixed(2)})`;
}

export function isCornerPlot(p: PlotRecord): boolean {
  return p.facing.includes('&') || Math.abs(p.plc - 1.15) < 0.001;
}

export function statusColorHex(status: PlotStatus): string {
  switch (status) {
    case 'Available':
      return '#2f7d55';
    case 'Reserved':
    case 'Booked':
      return '#c48a2c';
    case 'Sold':
      return '#9f4a41';
    case 'Amenity':
      return '#477b88';
    default:
      return '#8a8d89';
  }
}

export function statusSymbol(status: PlotStatus): string {
  switch (status) {
    case 'Available':
      return '●';
    case 'Reserved':
    case 'Booked':
      return '◆';
    case 'Sold':
      return '✕';
    case 'Amenity':
      return '■';
    default:
      return '○';
  }
}

export function statusBadgeClasses(status: PlotStatus): string {
  switch (status) {
    case 'Available':
      return 'bg-[#102F26]/10 text-[#102F26] border-[#102F26]/25';
    case 'Reserved':
    case 'Booked':
      return 'bg-[#BE9B61]/18 text-[#7c5c22] border-[#BE9B61]/40';
    case 'Sold':
      return 'bg-[#956348]/14 text-[#743a2b] border-[#956348]/30';
    case 'Amenity':
      return 'bg-slate-600/12 text-slate-800 border-slate-500/25';
    default:
      return 'bg-stone-200/80 text-stone-700 border-stone-300';
  }
}

export function getAttribution(): AttributionInfo {
  const params = new URLSearchParams(window.location.search);
  const mobile =
    window.innerWidth <= 768 || /Mobi|Android|iPhone/i.test(navigator.userAgent);
  return {
    utmSource: params.get('utm_source') || 'direct',
    utmMedium: params.get('utm_medium') || 'explore-3d',
    utmCampaign: params.get('utm_campaign') || '',
    device: mobile ? 'mobile' : 'desktop',
  };
}

export function plotMessage(p:PlotRecord) {
  const amount=plotTotalAmount(p);
  return [
    'Plot #'+p.id+' · '+(p.status==='Pending'?'Check availability':p.status),
    p.area?p.area.toLocaleString('en-IN')+' sq ft':'Area requested',
    p.facing?p.facing+(p.confirmedFacing?'':' (illustrative)'):'',
    p.status==='Available'&&p.bill?'Pricing area '+p.bill.toLocaleString('en-IN')+' sq ft':'',
    p.status==='Available'&&p.rate?formatINR(p.rate)+'/sq ft indicative':'',
    amount?formatINR(amount)+' land estimate':''
  ].filter(Boolean).join(' · ');
}

export function buildWhatsAppEnquiryUrl(p:PlotRecord) {
  const closed=p.status==='Sold'||p.status==='Booked';
  const message=closed?'Please suggest available alternatives for a site visit.':'Please confirm availability, total charges and a site visit.';
  return 'https://wa.me/918970198701?text='+encodeURIComponent(['Hello Aurora Hills,',plotMessage(p),message,buildPlotShareUrl(p.id)].join('\n'));
}

export function shortlistUrl(plots:PlotRecord[]) {
  return 'https://wa.me/918970198701?text='+encodeURIComponent(['Please confirm my Aurora Hills shortlist, full charges and visit options.',
    ...plots.map(plotMessage),buildCompareShareUrl(plots.map(p=>p.id))].join('\n'));
}

export function buildPlotShareUrl(plotId: string): string {
  const url = new URL('/explore-3d',location.origin);
  url.searchParams.set('plot', plotId);
  url.searchParams.delete('compare');
  return url.toString();
}

export function buildCompareShareUrl(ids: string[]): string {
  const url = new URL('/explore-3d',location.origin);
  url.searchParams.delete('plot');
  if (ids.length) url.searchParams.set('compare', ids.join(','));
  else url.searchParams.delete('compare');
  return url.toString();
}

export function downloadTextFile(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface DataQualityReport {
  totalResidential: number;
  uniqueIds: number;
  duplicateIds: string[];
  available: number;
  reserved: number;
  booked: number;
  sold: number;
  pending: number;
  missingAreaOrRate: number;
  missingDimensions: number;
  measuredVsBillDiff: number;
  pdfVerifiedDims: number;
  invalidNumbers: string[];
  rateMismatches: string[];
  unitMismatches: string[];
  overlaps: Array<[string, string]>;
}

export function runDataQualityAudit(plots: PlotRecord[]): DataQualityReport {
  const res = plots.filter((p) => p.kind === 'plot');
  const idCount = new Map<string, number>();
  const duplicateIds: string[] = [];
  const invalidNumbers: string[] = [];
  const rateMismatches: string[] = [];
  const unitMismatches: string[] = [];
  const overlaps: Array<[string, string]> = [];

  let available = 0,
    reserved = 0,
    booked = 0,
    sold = 0,
    pending = 0,
    missingAreaOrRate = 0,
    missingDimensions = 0,
    measuredVsBillDiff = 0,
    pdfVerifiedDims = 0;

  for (const p of res) {
    idCount.set(p.id, (idCount.get(p.id) || 0) + 1);
    if (p.status === 'Available') available++;
    else if (p.status === 'Reserved') reserved++;
    else if (p.status === 'Booked') booked++;
    else if (p.status === 'Sold') sold++;
    else pending++;

    if (!p.area || !p.rate) missingAreaOrRate++;
    if (!p.dim.trim()) missingDimensions++;
    if (p.area > 0 && p.bill > 0 && Math.abs(p.area - p.bill) > 1) measuredVsBillDiff++;
    if (p.pdf && p.dim.trim()) pdfVerifiedDims++;

    if (p.area < 0 || p.rate < 0 || p.bill < 0 || !Number.isFinite(p.u) || !Number.isFinite(p.v)) {
      invalidNumbers.push(p.id);
    }
    if (p.plc > 0 && p.rate > 0 && Math.abs(p.rate - Math.round(3200 * p.plc)) > 1) {
      rateMismatches.push(p.id);
    }
    if (p.sqm && p.area && Math.abs(p.sqm * 10.7639104 - p.area) > 2) {
      unitMismatches.push(p.id);
    }
  }
  idCount.forEach((c, id) => {
    if (c > 1) duplicateIds.push(id);
  });

  for (let i = 0; i < res.length; i++) {
    const a = res[i];
    for (let j = i + 1; j < res.length; j++) {
      const b = res[j];
      const ox = Math.min(a.u + a.w / 2, b.u + b.w / 2) - Math.max(a.u - a.w / 2, b.u - b.w / 2);
      const oz = Math.min(a.v + a.l / 2, b.v + b.l / 2) - Math.max(a.v - a.l / 2, b.v - b.l / 2);
      if (ox > 0.01 && oz > 0.01) overlaps.push([a.id, b.id]);
    }
  }

  return {
    totalResidential: res.length,
    uniqueIds: idCount.size,
    duplicateIds,
    available,
    reserved,
    booked,
    sold,
    pending,
    missingAreaOrRate,
    missingDimensions,
    measuredVsBillDiff,
    pdfVerifiedDims,
    invalidNumbers,
    rateMismatches,
    unitMismatches,
    overlaps,
  };
}

const CSV_COLS: Array<keyof PlotRecord> = [
  'id',
  'owner',
  'status',
  'zone',
  'facing',
  'roadLabel',
  'dim',
  'area',
  'sqm',
  'bill',
  'plc',
  'rate',
  'recorded',
  'pdf',
  'notes',
];

function csvEscape(val: unknown): string {
  if (val === null || val === undefined) return '';
  const s = String(val);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function plotsToCsv(plots: PlotRecord[]): string {
  const header = CSV_COLS.join(',');
  const rows = plots
    .filter((p) => p.kind === 'plot')
    .sort((a, b) => Number(a.id) - Number(b.id))
    .map((p) => CSV_COLS.map((c) => csvEscape(p[c])).join(','));
  return [header, ...rows].join('\r\n');
}

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else cur += ch;
  }
  out.push(cur);
  return out;
}

export function parseCsvPlotPatches(text: string): Array<Partial<PlotRecord> & { id: string }> {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const header = parseCsvLine(lines[0]).map((h) => h.trim());
  const idIdx = header.indexOf('id');
  if (idIdx < 0) return [];
  const patches: Array<Partial<PlotRecord> & { id: string }> = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const id = (cols[idIdx] || '').trim();
    if (!id) continue;
    const patch: Partial<PlotRecord> & { id: string } = { id };
    header.forEach((h, idx) => {
      if (idx === idIdx || !(idx in cols)) return;
      const v = cols[idx].trim();
      switch (h) {
        case 'owner':
          if (v === 'Developer' || v === 'Landowner') patch.owner = v;
          break;
        case 'status':
          if (['Available', 'Reserved', 'Booked', 'Sold', 'Pending'].includes(v)) {
            patch.status = v as PlotStatus;
          }
          break;
        case 'facing':
        case 'roadLabel':
        case 'dim':
        case 'notes':
          patch[h] = v;
          break;
        case 'area':
        case 'bill':
        case 'plc':
        case 'rate': {
          const n = Number(v);
          if (Number.isFinite(n) && n >= 0) patch[h] = n;
          break;
        }
        case 'sqm':
        case 'recorded': {
          if (v === '') patch[h] = null;
          else {
            const n = Number(v);
            if (Number.isFinite(n) && n >= 0) patch[h] = n;
          }
          break;
        }
        default:
          break;
      }
    });
    patches.push(patch);
  }
  return patches;
}
