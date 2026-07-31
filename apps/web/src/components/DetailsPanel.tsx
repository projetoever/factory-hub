import {
  CircuitBoard,
  ExternalLink,
  Info,
  Link2,
  MapPin,
  Tag,
  X,
} from 'lucide-react';
import type { Asset, PanelSummary } from '../types';

interface DetailsPanelProps {
  asset?: Asset;
  panel?: PanelSummary;
  onClose: () => void;
}

const kindLabels: Record<Asset['kind'], string> = {
  plant: 'Planta',
  building: 'Prédio',
  machine: 'Máquina',
  module: 'Módulo',
  area: 'Área',
  equipment: 'Equipamento',
  component: 'Componente',
  location: 'Localização técnica',
  panel: 'Painel',
};

export function DetailsPanel({ asset, panel, onClose }: DetailsPanelProps) {
  const open = Boolean(asset || panel);

  return (
    <aside className={`details-panel ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="details-heading">
        <div className="details-icon">
          {panel ? <CircuitBoard size={22} /> : <Info size={22} />}
        </div>
        <button className="icon-button" type="button" aria-label="Fechar detalhes" onClick={onClose}>
          <X size={19} />
        </button>
      </div>

      {panel ? (
        <>
          <span className="details-kicker">Painel provisório · posição 0{panel.position}</span>
          <h3>{panel.name}</h3>
          <p>{panel.description}</p>

          <div className="notice-card">
            <Info size={17} />
            <span>
              <strong>Estrutura demonstrativa</strong>
              Os dispositivos não representam o circuito real da M37.
            </span>
          </div>

          <dl className="details-list">
            <div><dt><MapPin size={15} /> Localização</dt><dd>Mezanino acima do Maker</dd></div>
            <div><dt><Tag size={15} /> TAG</dt><dd>A confirmar</dd></div>
            <div><dt><CircuitBoard size={15} /> Componentes</dt><dd>Cadastro posterior</dd></div>
          </dl>
        </>
      ) : asset ? (
        <>
          <span className="details-kicker">{kindLabels[asset.kind]}</span>
          <h3>{asset.name}</h3>
          <p>{asset.description}</p>

          {asset.tag ? (
            <div className="tag-card">
              <Tag size={17} />
              <span><small>TAG</small><strong>{asset.tag}</strong></span>
            </div>
          ) : null}

          {asset.metadata?.length ? (
            <dl className="details-list">
              {asset.metadata.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd className={item.value === 'A confirmar' ? 'pending' : ''}>{item.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="notice-card">
              <Info size={17} />
              <span>
                <strong>Pronto para levantamento</strong>
                Informações técnicas serão inseridas após validação em campo.
              </span>
            </div>
          )}

          {asset.id === 'motor-moinho-001' ? (
            <div className="relation-card">
              <span>Relação funcional</span>
              <div>
                <i>Inversor</i>
                <Link2 size={15} />
                <i>Motor</i>
                <Link2 size={15} />
                <i>Moinho</i>
              </div>
              <small>Inversor localizado no painel elétrico · TAG a confirmar</small>
            </div>
          ) : null}
        </>
      ) : null}

      <button className="secondary-action" type="button" disabled>
        <ExternalLink size={16} />
        Abrir ficha completa
        <span>Próxima etapa</span>
      </button>
    </aside>
  );
}
