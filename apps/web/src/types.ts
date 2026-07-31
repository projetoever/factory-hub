export type ViewMode = 'machine' | 'mezzanine';

export type AssetKind =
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

