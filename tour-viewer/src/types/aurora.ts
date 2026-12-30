export type PlotKind = 'plot' | 'park' | 'amenity';
export type PlotOwner = 'Developer' | 'Landowner';
export type PlotStatus = 'Available' | 'Reserved' | 'Booked' | 'Sold' | 'Pending' | 'Amenity';
export type PlotFacing =
  | 'North'
  | 'South'
  | 'East'
  | 'West'
  | 'North & East'
  | 'North & West'
  | 'South & East'
  | 'South & West';
export type PlotZone = 'East' | 'West';

export type GeometryStatus = 'pdf_verified_dims' | 'schematic_approx';

export interface PlotRecord {
  confirmedFacing?: boolean;
  showModel?: boolean;
  id: string;
  u: number;
  v: number;
  w: number;
  l: number;
  kind: PlotKind;
  kannada: string;
  zone: PlotZone;
  roadLabel: string;
  area: number;
  sqm: number | null;
  bill: number;
  plc: number;
  dim: string;
  features?: string;
  facing: string;
  rate: number;
  recorded: number | null;
  owner: PlotOwner | '';
  status: PlotStatus;
  notes: string;
  photo: string;
  pdf: boolean;
  rev: number;
  sourceDoc?: string;
  lastVerifiedAt?: string;
  geometryStatus?: GeometryStatus;
}

export type BookingState = 'Waiting' | 'Approved' | 'Rejected' | 'Superseded';

export interface BookingRequest {
  id: number;
  plotId: string;
  customer: string;
  phone: string;
  staff: string;
  rev: number;
  state: BookingState;
  reviewer?: string;
  createdAt: string;
}

export interface EnquiryRecord {
  id: number;
  plotId: string | null;
  name: string;
  phone: string;
  kind: 'visit' | 'quote' | 'callback';
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  device: 'mobile' | 'desktop';
  createdAt: string;
  status: 'New' | 'Contacted' | 'Scheduled' | 'Closed';
}

export interface AuditEntry {
  id: number;
  actor: string;
  event: string;
  plotId: string | null;
  ts: string;
  changes?: Record<string, { before: unknown; after: unknown }>;
}

export interface Landmark {
  id: string;
  name: string;
  dist: string;
  iconKey: 'gate' | 'park' | 'club' | 'highway' | 'road' | 'edu' | 'rail' | 'pin' | 'hospital' | 'tank';
  routeName: string;
  summary: string;
  lat: number;
  lng: number;
  modelPos?: [number, number];
  action?: 'nh' | 'park' | 'club' | 'entrance' | 'tank' | 'external';
  verifiedNote?: string;
}

export type LightingMood = 'golden' | 'day' | 'night';
export type ViewMode = 'realistic' | 'availability' | 'masterplan' | 'street' | 'lifestyle';
export type QualityTier = 'auto' | 'lite' | 'balanced' | 'ultra';
export type ResolvedQuality = 'lite' | 'balanced' | 'ultra';
export type AppRole = 'customer' | 'viewer' | 'executive' | 'admin';

export type CameraPresetId =
  | 'iso'
  | 'overview'
  | 'entrance'
  | 'clubhouse'
  | 'park'
  | 'nh48'
  | 'ridge'
  | 'street'
  | 'tour';

export type DrawerTab = 'plot' | 'bulk' | 'requests' | 'enquiries' | 'register' | 'quality' | 'audit' | 'data';

export interface ProjectSettings {
  title: string;
  subtitle: string;
  startingPriceLabel: string;
  baseRate: number;
  staffName: string;
}

export interface PlotFilters {
  feature?:string; maxLakh?: number; minArea?: number; planOnly?:boolean;
  query: string;
  owner: '' | PlotOwner;
  status: '' | Exclude<PlotStatus, 'Amenity'>;
  zone: '' | PlotZone;
  facing: string;
  dataFilter: '' | 'complete' | 'missing_area' | 'missing_dim' | 'pdf_only';
}

export interface PerfMetrics {
  fps: number;
  frameTimeMs: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  activeTier: ResolvedQuality;
}

export interface AttributionInfo {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  device: 'mobile' | 'desktop';
}
