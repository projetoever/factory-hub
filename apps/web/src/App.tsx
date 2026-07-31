import { useMemo, useState } from 'react';
import { AssetTree } from './components/AssetTree';
import { DetailsPanel } from './components/DetailsPanel';
import { MachineMap } from './components/MachineMap';
import { MezzanineView } from './components/MezzanineView';
import { TopBar } from './components/TopBar';
import { findAsset, machine37, panels } from './data/factory';
import type { ViewMode } from './types';

export default function App() {
  const [view, setView] = useState<ViewMode>('machine');
  const [selectedAssetId, setSelectedAssetId] = useState('maker');
  const [selectedPanelId, setSelectedPanelId] = useState<string>();
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const selectedAsset = useMemo(
    () => (detailsOpen ? findAsset(machine37, selectedAssetId) : undefined),
    [detailsOpen, selectedAssetId],
  );
  const selectedPanel = useMemo(
    () => (detailsOpen ? panels.find((panel) => panel.id === selectedPanelId) : undefined),
    [detailsOpen, selectedPanelId],
  );

  function selectAsset(assetId: string) {
    if (assetId === 'mezanino-eletrico') {
      openMezzanine();
      return;
    }

    setSelectedAssetId(assetId);
    setSelectedPanelId(undefined);
    setDetailsOpen(true);
    setNavigationOpen(false);
  }

  function changeView(nextView: ViewMode) {
    setView(nextView);
    setDetailsOpen(false);
    setNavigationOpen(false);
    if (nextView === 'machine') setEditMode(false);
  }

  function openMezzanine() {
    setView('mezzanine');
    setSelectedAssetId('mezanino-eletrico');
    setSelectedPanelId(undefined);
    setDetailsOpen(false);
    setNavigationOpen(false);
  }

  function selectPanel(panelId: string) {
    setSelectedPanelId(panelId);
    setDetailsOpen(true);
  }

  return (
    <div className="app-shell">
      <TopBar onToggleNavigation={() => setNavigationOpen(true)} />
      <AssetTree
        root={machine37}
        selectedId={selectedPanelId ?? selectedAssetId}
        view={view}
        navigationOpen={navigationOpen}
        onClose={() => setNavigationOpen(false)}
        onSelect={selectAsset}
        onChangeView={changeView}
      />

      <main className="workspace">
        <div className="page-heading">
          <div>
            <span className="breadcrumb">
              Planta piloto <i>/</i> Máquina 37 <i>/</i> {view === 'machine' ? 'Visão geral' : 'Mezanino elétrico'}
            </span>
            <h1>{view === 'machine' ? 'Mapa da Máquina 37' : 'Mapa elétrico do Maker'}</h1>
            <p>
              {view === 'machine'
                ? 'Explore a linha Haina por módulo e consulte o contexto inicial dos ativos.'
                : 'Selecione um painel para abrir suas informações laterais.'}
            </p>
          </div>
          <div className="pilot-badge">
            <span>Base</span>
            <strong>0.1</strong>
          </div>
        </div>

        {view === 'machine' ? (
          <MachineMap
            selectedId={selectedAssetId}
            onSelect={selectAsset}
            onOpenMezzanine={openMezzanine}
          />
        ) : (
          <MezzanineView
            panels={panels}
            selectedPanelId={selectedPanelId}
            editMode={editMode}
            onBack={() => changeView('machine')}
            onSelectPanel={selectPanel}
            onToggleEdit={() => setEditMode((current) => !current)}
          />
        )}
      </main>

      <DetailsPanel
        asset={selectedAsset}
        panel={selectedPanel}
        onClose={() => setDetailsOpen(false)}
      />
    </div>
  );
}
