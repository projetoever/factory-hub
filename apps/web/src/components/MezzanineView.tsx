import {
  ArrowLeft,
  Box,
  CircuitBoard,
  Cpu,
  Edit3,
  Factory,
  Gauge,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import type { PanelSummary } from '../types';

interface MezzanineViewProps {
  panels: PanelSummary[];
  selectedPanelId?: string;
  editMode: boolean;
  onBack: () => void;
  onSelectPanel: (panelId: string) => void;
  onToggleEdit: () => void;
}

const symbols = {
  drive: { icon: Gauge, label: 'Acionamento' },
  plc: { icon: Cpu, label: 'Automação' },
  protection: { icon: ShieldCheck, label: 'Proteção' },
  safety: { icon: ShieldCheck, label: 'Segurança' },
  power: { icon: Zap, label: 'Alimentação' },
};

export function MezzanineView({
  panels,
  selectedPanelId,
  editMode,
  onBack,
  onSelectPanel,
  onToggleEdit,
}: MezzanineViewProps) {
  return (
    <section className="map-surface mezzanine-surface" aria-label="Mapa do mezanino elétrico">
      <div className="map-grid" />
      <div className="mezzanine-toolbar">
        <button className="back-button" type="button" onClick={onBack}>
          <ArrowLeft size={18} />
          Voltar à M37
        </button>
        <button className={`edit-button ${editMode ? 'active' : ''}`} type="button" onClick={onToggleEdit}>
          <Edit3 size={17} />
          {editMode ? 'Encerrar edição' : 'Editar painel'}
        </button>
      </div>

      <div className="mezzanine-heading">
        <span className="eyebrow">Visão superior exclusiva</span>
        <h2><CircuitBoard size={23} /> Mezanino elétrico do Maker</h2>
        <p>Cinco posições provisórias, numeradas da esquerda para a direita.</p>
      </div>

      {editMode ? (
        <div className="component-library">
          <div>
            <Box size={18} />
            <span>
              <strong>Biblioteca de componentes</strong>
              <small>Fundação do editor administrativo</small>
            </span>
          </div>
          <div className="library-chips">
            <button type="button">Acionamentos</button>
            <button type="button">Automação</button>
            <button type="button">Proteção e comando</button>
            <button type="button">Alimentação e segurança</button>
          </div>
        </div>
      ) : null}

      <div className="mezzanine-plan">
        <div className="panel-row">
          {panels.map((panel) => (
            <button
              key={panel.id}
              type="button"
              className={`electrical-panel ${selectedPanelId === panel.id ? 'selected' : ''}`}
              onClick={() => onSelectPanel(panel.id)}
            >
              <span className="panel-number">0{panel.position}</span>
              <span className="panel-title">{panel.name}</span>
              <span className="panel-body">
                <span className="din-rail" />
                <span className="symbol-row">
                  {panel.symbols.map((symbol, index) => {
                    const Symbol = symbols[symbol];
                    const Icon = Symbol.icon;
                    return (
                      <i key={`${symbol}-${index}`} title={`${Symbol.label} demonstrativo`}>
                        <Icon size={16} />
                      </i>
                    );
                  })}
                </span>
                <span className="din-rail" />
                <span className="placeholder-row">
                  <i />
                  <i />
                  <i />
                </span>
              </span>
              <small>Conteúdo demonstrativo</small>
            </button>
          ))}
        </div>

        <div className="maker-reference">
          <Factory size={20} />
          <span>
            <small>Referência abaixo do mezanino</small>
            <strong>Maker · Máquina 37</strong>
          </span>
        </div>
      </div>

      <div className="mezzanine-note">
        <span />
        Posições e funções serão atualizadas com os diagramas oficiais.
      </div>
    </section>
  );
}

