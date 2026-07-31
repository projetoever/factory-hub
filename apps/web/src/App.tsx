import { useMemo, useState } from 'react';
import { AssetTree } from './components/AssetTree';
import { BuildingMap } from './components/BuildingMap';
import { DetailsPanel } from './components/DetailsPanel';
import { MachineMap } from './components/MachineMap';
import { MezzanineView } from './components/MezzanineView';
import { TopBar } from './components/TopBar';
import { buildingMachines, findAsset, panels, pilotPlant } from './data/factory';
import type { ViewMode } from './types';

export default function App() {
  const [view, setView] = useState<ViewMode>('building');
  const [selectedAssetId, setSelectedAssetId] = useState('building-1');
  const [selectedPanelId, setSelectedPanelId] = useState<string>();
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);

  const selectedAsset = useMemo(
    () => (detailsOpen ? findAsset(pilotPlant, selectedAssetId) : undefined),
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

    if (assetId === 'pilot-plant' || assetId === 'building-1') {
      changeView('building');
      return;
    }

    if (assetId === 'm37') {
      changeView('machine');
      return;
    }

    if (buildingMachines.some((machine) => machine.id === assetId)) {
      setView('building');
    } else {
      setView('machine');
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
    if (nextView !== 'mezzanine') setEditMode(false);

    if (nextView === 'building') {
      setSelectedAssetId('building-1');
      setSelectedPanelId(undefined);
    }

    if (nextView === 'machine') {
      setSelectedAssetId('m37');
      setSelectedPanelId(undefined);
    }

    if (nextView === 'mezzanine') {
      setSelectedAssetId('mezanino-eletrico');
      setSelectedPanelId(undefined);
    }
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
        root={pilotPlant}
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
              Planta piloto <i>/</i> Prédio 1
              {view !== 'building' ? <><i>/</i> Máquina 37</> : null}
              {view === 'mezzanine' ? <><i>/</i> Mezanino elétrico</> : null}
            </span>
            <h1>
              {view === 'building'
                ? 'Mapa geral do Prédio 1'
                : view === 'machine'
                  ? 'Mapa da Máquina 37'
                  : 'Mapa elétrico do Maker'}
            </h1>
            <p>
              {view === 'building'
                ? 'Navegue pelo croqui provisório e abra o detalhamento disponível da M37.'
                : view === 'machine'
                  ? 'Explore a linha Haina por módulo e consulte o contexto inicial dos ativos.'
                  : 'Selecione um painel para abrir suas informações laterais.'}
            </p>
          </div>
          <div className="pilot-badge">
            <span>Base</span>
            <strong>0.2</strong>
          </div>
        </div>

        {view === 'building' ? (
          <BuildingMap
            selectedId={selectedAssetId}
            onSelectMachine={selectAsset}
          />
        ) : view === 'machine' ? (
          <MachineMap
            selectedId={selectedAssetId}
            onSelect={selectAsset}
            onOpenMezzanine={openMezzanine}
            onBack={() => changeView('building')}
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
