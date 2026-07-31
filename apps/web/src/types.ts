export type ViewMode = 'building' | 'machine' | 'mezzanine';

export type AssetKind =
  | 'plant'
  | 'building'
  | 'machine'
  | 'module'
  | 'area'
  | 'equipment'
  | 'component'
  | 'location'
  | 'panel';

export interface Asset {
  id: string;
  name: string;
  kind: AssetKind;
  tag?: string;
  status: 'operational' | 'attention' | 'unmapped';
  description: string;
  metadata?: Array<{ label: string; value: string }>;
  children?: Asset[];
}

export interface PanelSummary {
  id: string;
  name: string;
  position: number;
  description: string;
  symbols: Array<'drive' | 'plc' | 'protection' | 'safety' | 'power'>;
}

export interface BuildingMachineLayout {
  assetId: string;
  column: 1 | 2 | 3;
  row: 1 | 2 | 3;
  hasFilter?: boolean;
  packagers: 0 | 1 | 2;
  compact?: boolean;
}
