import {
  Box,
  Building2,
  ChevronDown,
  ChevronRight,
  CircuitBoard,
  Factory,
  Filter,
  Gauge,
  PackageCheck,
  Settings2,
  X,
} from 'lucide-react';
import type { Asset, ViewMode } from '../types';

interface AssetTreeProps {
  root: Asset;
  selectedId: string;
  view: ViewMode;
  navigationOpen: boolean;
  onClose: () => void;
  onSelect: (assetId: string) => void;
  onChangeView: (view: ViewMode) => void;
}

const iconMap = {
  'pilot-plant': Factory,
  'building-1': Building2,
  m37: Factory,
  filtro: Filter,
  maker: Settings2,
  'embaladora-1': PackageCheck,
  'embaladora-2': PackageCheck,
  'alimentacao-materia-prima': Box,
  'moinho-celulose': Gauge,
  'motor-moinho-001': Settings2,
  'mezanino-eletrico': CircuitBoard,
};

function TreeItem({
  asset,
  depth,
  selectedId,
  onSelect,
}: {
  asset: Asset;
  depth: number;
  selectedId: string;
  onSelect: (assetId: string) => void;
}) {
  const Icon = iconMap[asset.id as keyof typeof iconMap] ?? Box;
  const expanded = [
    'pilot-plant',
    'building-1',
    'm37',
    'maker',
    'alimentacao-materia-prima',
  ].includes(asset.id);

  return (
    <li>
      <button
        type="button"
        className={`tree-item ${selectedId === asset.id ? 'active' : ''}`}
        style={{ '--depth': depth } as React.CSSProperties}
        onClick={() => onSelect(asset.id)}
      >
        {asset.children ? (
          expanded ? <ChevronDown className="tree-caret" size={15} /> : <ChevronRight className="tree-caret" size={15} />
        ) : (
          <span className="tree-caret-spacer" />
        )}
        <Icon size={17} />
        <span>{asset.name}</span>
        <i className={`status-dot ${asset.status}`} />
      </button>
      {asset.children && expanded ? (
        <ul>
          {asset.children.map((child) => (
            <TreeItem
              key={child.id}
              asset={child}
              depth={depth + 1}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function AssetTree({
  root,
  selectedId,
  view,
  navigationOpen,
  onClose,
  onSelect,
  onChangeView,
}: AssetTreeProps) {
  return (
    <>
      <div className={`navigation-backdrop ${navigationOpen ? 'visible' : ''}`} onClick={onClose} />
      <aside className={`navigation ${navigationOpen ? 'open' : ''}`}>
        <div className="navigation-heading">
          <div>
            <span>Planta piloto</span>
            <strong>Evergreen · Produção</strong>
          </div>
          <button className="icon-button mobile-only" type="button" aria-label="Fechar navegação" onClick={onClose}>
            <X size={19} />
          </button>
        </div>

        <div className="view-switcher" aria-label="Alternar visualização">
          <button
            type="button"
            className={view === 'building' ? 'active' : ''}
            onClick={() => onChangeView('building')}
          >
            <Building2 size={16} />
            Prédio
          </button>
          <button
            type="button"
            className={view === 'machine' ? 'active' : ''}
            onClick={() => onChangeView('machine')}
          >
            <Factory size={16} />
            Máquina
          </button>
          <button
            type="button"
            className={view === 'mezzanine' ? 'active' : ''}
            onClick={() => onChangeView('mezzanine')}
          >
            <CircuitBoard size={16} />
            Elétrica
          </button>
        </div>

        <div className="tree-label">Árvore de ativos</div>
        <nav aria-label="Árvore de ativos">
          <ul className="asset-tree">
            <TreeItem asset={root} depth={0} selectedId={selectedId} onSelect={onSelect} />
          </ul>
        </nav>

        <div className="navigation-footer">
          <span className="pulse-dot" />
          <div>
            <strong>Dados demonstrativos</strong>
            <small>Base 0.2 · layout provisório</small>
          </div>
        </div>
      </aside>
    </>
  );
}
