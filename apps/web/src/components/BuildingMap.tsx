import {
  ArrowDown,
  DoorOpen,
  Factory,
  Filter,
  MapPinned,
  PackageCheck,
} from 'lucide-react';
import { buildingLayout, buildingMachines } from '../data/factory';
import type { Asset, BuildingMachineLayout } from '../types';

interface BuildingMapProps {
  selectedId: string;
  onSelectMachine: (assetId: string) => void;
}

function MachineSilhouette({ packagers }: { packagers: BuildingMachineLayout['packagers'] }) {
  return (
    <span className="building-machine-silhouette" aria-hidden="true">
      <i className="machine-feed"><b /><b /></i>
      <i className="machine-process"><b /><b /><b /></i>
      <i className="machine-flow"><ArrowDown size={12} /></i>
      {packagers ? (
        <i className={`machine-packagers count-${packagers}`}>
          {Array.from({ length: packagers }, (_, index) => <b key={index} />)}
        </i>
      ) : null}
    </span>
  );
}

function MachineCard({
  machine,
  layout,
  selected,
  compactIndex,
  onSelect,
}: {
  machine: Asset;
  layout: BuildingMachineLayout;
  selected: boolean;
  compactIndex?: number;
  onSelect: (assetId: string) => void;
}) {
  const detailed = machine.id === 'm37';
  const style = {
    '--building-column': layout.column,
    '--building-row': layout.row,
    '--compact-index': compactIndex ?? 0,
    gridColumn: layout.column * 2 - 1,
    gridRow: layout.row * 2 - 1,
    alignSelf: layout.compact ? (compactIndex ? 'end' : 'start') : 'stretch',
  } as React.CSSProperties;

  return (
    <button
      type="button"
      className={`building-machine-card ${detailed ? 'mapped' : 'pending'} ${selected ? 'selected' : ''} ${layout.compact ? 'compact' : ''}`}
      style={style}
      onClick={() => onSelect(machine.id)}
      aria-label={detailed ? 'Abrir detalhamento da Máquina 37' : `Ver levantamento pendente da ${machine.name}`}
    >
      <span className="building-machine-heading">
        <span>
          <small>{detailed ? 'Mapa disponível' : 'Levantamento pendente'}</small>
          <strong>{machine.name}</strong>
        </span>
        <i className={`status-dot ${machine.status}`} />
      </span>
      <MachineSilhouette packagers={layout.packagers} />
      <span className="building-machine-footer">
        {layout.packagers ? (
          <><PackageCheck size={13} /> {layout.packagers === 2 ? '2 embaladoras' : 'Embaladora'}</>
        ) : (
          <><MapPinned size={13} /> Formato a confirmar</>
        )}
      </span>
    </button>
  );
}

export function BuildingMap({ selectedId, onSelectMachine }: BuildingMapProps) {
  return (
    <section className="map-surface building-map-surface" aria-label="Mapa geral do Prédio 1">
      <div className="map-grid" />
      <div className="building-map-toolbar">
        <span><MapPinned size={15} /> Croqui de campo · orientação provisória</span>
        <strong>Topo do croqui</strong>
      </div>

      <div className="building-plan-scroll">
        <div className="building-plan">
          <div className="building-north-wall" aria-label="Filtros na parede superior">
            {[37, 15, 9].map((number) => (
              <div key={number} className="building-filter">
                <Filter size={14} />
                <span><small>Filtro</small><strong>M{number}</strong></span>
              </div>
            ))}
          </div>

          <div className="building-floor">
            <div className="vertical-aisle aisle-a"><span>Corredor</span></div>
            <div className="vertical-aisle aisle-b"><span>Corredor</span></div>
            <div className="horizontal-aisle aisle-top"><span>Circulação</span></div>
            <div className="horizontal-aisle aisle-bottom"><span>Circulação</span></div>

            {buildingLayout.map((layout) => {
              const machine = buildingMachines.find((item) => item.id === layout.assetId);
              if (!machine) return null;
              const compactIndex = layout.assetId === 'm12' ? 1 : 0;

              return (
                <MachineCard
                  key={layout.assetId}
                  machine={machine}
                  layout={layout}
                  selected={selectedId === machine.id}
                  compactIndex={compactIndex}
                  onSelect={onSelectMachine}
                />
              );
            })}

            <div className="exit-lane" aria-label="Corredor lateral de saída">
              <span className="exit-marker exit-one"><DoorOpen size={16} /> Saída</span>
              <span className="exit-marker exit-two"><DoorOpen size={16} /> Saída</span>
              <span className="exit-marker exit-three"><DoorOpen size={16} /> Acesso</span>
            </div>
          </div>

          <div className="building-south-wall">
            <span><Factory size={15} /> Limite inferior do croqui</span>
          </div>
        </div>
      </div>

      <div className="building-map-note">
        <span><i className="status-dot operational" /> M37 navegável</span>
        <span><i className="status-dot unmapped" /> Demais máquinas aguardam levantamento</span>
        <small>Proporções e formatos serão substituídos pelos documentos oficiais.</small>
      </div>
    </section>
  );
}
