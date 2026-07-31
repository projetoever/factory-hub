import {
  ArrowLeft,
  Boxes,
  ChevronRight,
  CircuitBoard,
  Factory,
  Gauge,
  PackageCheck,
  Settings2,
} from 'lucide-react';

interface MachineMapProps {
  selectedId: string;
  onSelect: (assetId: string) => void;
  onOpenMezzanine: () => void;
  onBack: () => void;
}

function FilterStation({ selected, onSelect }: { selected: boolean; onSelect: () => void }) {
  return (
    <button
      className={`haina-station filter-station ${selected ? 'selected' : ''}`}
      type="button"
      onClick={onSelect}
      aria-label="Abrir módulo Filtro"
    >
      <span className="station-number">01</span>
      <span className="station-label">
        <small>Preparação</small>
        <strong>Filtro</strong>
      </span>
      <span className="filter-illustration" aria-hidden="true">
        <i className="filter-hopper" />
        <i className="filter-body"><b /><b /><b /></i>
        <i className="filter-duct" />
        <i className="machine-foot foot-a" />
        <i className="machine-foot foot-b" />
      </span>
      <span className="station-state">Levantamento pendente</span>
    </button>
  );
}

function PackagingStation({
  id,
  name,
  number,
  selected,
  last,
  onSelect,
}: {
  id: string;
  name: string;
  number: string;
  selected: boolean;
  last?: boolean;
  onSelect: (assetId: string) => void;
}) {
  return (
    <button
      className={`haina-station packaging-station ${selected ? 'selected' : ''}`}
      type="button"
      onClick={() => onSelect(id)}
      aria-label={`Abrir módulo ${name}`}
    >
      <span className="station-number">{number}</span>
      <span className="station-label">
        <small>{last ? 'Saída da linha' : 'Empilhamento'}</small>
        <strong>{name}</strong>
      </span>
      <span className="packaging-illustration" aria-hidden="true">
        <i className="packer-cabin"><b /><b /></i>
        <i className="packer-guard" />
        <i className="packer-conveyor"><b /><b /><b /></i>
        <i className="packer-package" />
      </span>
      <span className="station-state">Integração a confirmar</span>
    </button>
  );
}

function ProcessPoint({
  id,
  label,
  kind,
  icon: Icon,
  active,
  onSelect,
}: {
  id: string;
  label: string;
  kind: string;
  icon: typeof Boxes;
  active: boolean;
  onSelect: (assetId: string) => void;
}) {
  return (
    <button
      type="button"
      className={`process-point ${active ? 'active' : ''}`}
      onClick={() => onSelect(id)}
      aria-label={`Abrir ${label}`}
    >
      <Icon size={15} />
      <span><small>{kind}</small><strong>{label}</strong></span>
      <ChevronRight size={13} />
    </button>
  );
}

function MakerStation({
  selectedId,
  onSelect,
  onOpenMezzanine,
}: Pick<MachineMapProps, 'selectedId' | 'onSelect' | 'onOpenMezzanine'>) {
  const makerSelected = [
    'maker',
    'alimentacao-materia-prima',
    'moinho-celulose',
    'motor-moinho-001',
  ].includes(selectedId);

  return (
    <div className={`haina-station maker-station ${makerSelected ? 'selected' : ''}`}>
      <span className="station-number">02</span>

      <button className="mezzanine-beacon" type="button" onClick={onOpenMezzanine}>
        <CircuitBoard size={17} />
        <span>Mezanino elétrico</span>
        <small>5 painéis provisórios</small>
      </button>

      <button className="maker-title" type="button" onClick={() => onSelect('maker')}>
        <span>
          <small>Módulo principal · referência Haina</small>
          <strong>Maker</strong>
        </span>
        <ChevronRight size={17} />
      </button>

      <div className="maker-illustration" aria-hidden="true">
        <div className="raw-material-rack">
          <i className="roll roll-a" /><i className="roll roll-b" /><i className="roll roll-c" />
          <i className="web-line" />
        </div>
        <div className="mill-tower">
          <i className="mill-feed" />
          <i className="mill-window" />
          <i className="mill-motor" />
        </div>
        <div className="conversion-cabin">
          <i className="cabin-roof" />
          <i className="guard-window window-a"><b /><b /></i>
          <i className="guard-window window-b"><b /><b /></i>
          <i className="guard-window window-c"><b /><b /></i>
          <i className="process-web" />
          <i className="drive drive-a" /><i className="drive drive-b" /><i className="drive drive-c" />
        </div>
        <div className="maker-base"><i /><i /><i /><i /><i /></div>
      </div>

      <div className="maker-processes">
        <ProcessPoint
          id="alimentacao-materia-prima"
          label="Alimentação"
          kind="Área"
          icon={Boxes}
          active={selectedId === 'alimentacao-materia-prima'}
          onSelect={onSelect}
        />
        <ProcessPoint
          id="moinho-celulose"
          label="Moinho"
          kind="Equipamento"
          icon={Gauge}
          active={selectedId === 'moinho-celulose'}
          onSelect={onSelect}
        />
        <ProcessPoint
          id="motor-moinho-001"
          label="Motor"
          kind="Componente"
          icon={Settings2}
          active={selectedId === 'motor-moinho-001'}
          onSelect={onSelect}
        />
      </div>
    </div>
  );
}

export function MachineMap({ selectedId, onSelect, onOpenMezzanine, onBack }: MachineMapProps) {
  return (
    <section className="map-surface machine-map-surface" aria-label="Mapa da Máquina 37">
      <div className="map-grid" />
      <div className="orientation orientation-top">Fluxo físico da linha</div>

      <button className="back-button machine-map-back" type="button" onClick={onBack}>
        <ArrowLeft size={17} />
        Voltar ao Prédio 1
      </button>

      <div className="machine-outline">
        <div className="machine-header">
          <div>
            <span className="eyebrow">Linha Haina · fraldas e absorventes · modelo a confirmar</span>
            <h2><Factory size={22} /> Máquina 37</h2>
          </div>
          <div className="machine-health">
            <span />
            Operacional
          </div>
        </div>

        <div className="line-ruler" aria-hidden="true">
          <span>Entrada de materiais</span>
          <i />
          <span>Formação e conversão</span>
          <i />
          <span>Embalagem</span>
        </div>

        <div className="production-line">
          <FilterStation selected={selectedId === 'filtro'} onSelect={() => onSelect('filtro')} />
          <span className="line-connector" aria-hidden="true"><i /></span>
          <MakerStation
            selectedId={selectedId}
            onSelect={onSelect}
            onOpenMezzanine={onOpenMezzanine}
          />
          <span className="line-connector" aria-hidden="true"><i /></span>
          <PackagingStation
            id="embaladora-1"
            name="Embaladora 1"
            number="03"
            selected={selectedId === 'embaladora-1'}
            onSelect={onSelect}
          />
          <span className="line-connector" aria-hidden="true"><i /></span>
          <PackagingStation
            id="embaladora-2"
            name="Embaladora 2"
            number="04"
            selected={selectedId === 'embaladora-2'}
            last
            onSelect={onSelect}
          />
        </div>

        <div className="line-note">
          <PackageCheck size={15} />
          <span>Desenho funcional inspirado na arquitetura das linhas Haina. Posições e modelo exatos serão confirmados com a planta oficial.</span>
        </div>
      </div>

      <div className="map-legend">
        <span><i className="status-dot operational" /> Estrutura inicial</span>
        <span><i className="status-dot attention" /> A confirmar</span>
        <span><i className="status-dot unmapped" /> Não mapeado</span>
      </div>
    </section>
  );
}
