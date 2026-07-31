import type { Asset, BuildingMachineLayout, PanelSummary } from '../types';

export const motor: Asset = {
  id: 'motor-moinho-001',
  name: 'Motor do moinho',
  kind: 'component',
  tag: 'M37-MOI-MOT-001',
  status: 'attention',
  description: 'Motor demonstrativo acionado por inversor de frequência.',
  metadata: [
    { label: 'Fabricante', value: 'WEG' },
    { label: 'Potência', value: '30 kW / 40 CV' },
    { label: 'Acionamento', value: 'Inversor de frequência' },
    { label: 'Rotação', value: 'A confirmar' },
    { label: 'Tensão e ligação', value: 'A confirmar' },
  ],
};

export const moinho: Asset = {
  id: 'moinho-celulose',
  name: 'Moinho de celulose',
  kind: 'equipment',
  status: 'operational',
  description: 'Equipamento do sistema de alimentação de matéria-prima.',
  children: [motor],
};

export const maker: Asset = {
  id: 'maker',
  name: 'Maker',
  kind: 'module',
  status: 'operational',
  description: 'Módulo principal de formação e conversão, representado pela arquitetura visual de uma linha Haina. Modelo e posições exatas ainda serão confirmados.',
  children: [
    {
      id: 'alimentacao-materia-prima',
      name: 'Alimentação de matéria-prima',
      kind: 'area',
      status: 'operational',
      description: 'Área inicial do processo representada no piloto.',
      children: [moinho],
    },
  ],
};

export const machine37: Asset = {
  id: 'm37',
  name: 'Máquina 37',
  kind: 'machine',
  tag: 'M37',
  status: 'operational',
  description: 'Linha Haina da planta piloto para fabricação de fraldas e absorventes. O desenho é funcional; modelo, dimensões e posições exatas aguardam levantamento oficial.',
  children: [
    {
      id: 'filtro',
      name: 'Filtro',
      kind: 'module',
      status: 'unmapped',
      description: 'Módulo aguardando levantamento detalhado.',
    },
    maker,
    {
      id: 'embaladora-1',
      name: 'Embaladora 1',
      kind: 'module',
      status: 'unmapped',
      description: 'Módulo aguardando levantamento detalhado.',
    },
    {
      id: 'embaladora-2',
      name: 'Embaladora 2',
      kind: 'module',
      status: 'unmapped',
      description: 'Módulo aguardando levantamento detalhado.',
    },
    {
      id: 'mezanino-eletrico',
      name: 'Mezanino elétrico',
      kind: 'location',
      status: 'attention',
      description: 'Localização técnica acima do Maker, com cinco painéis provisórios.',
    },
  ],
};

function pendingMachine(id: string, number: string, position: string): Asset {
  return {
    id,
    name: `Máquina ${number}`,
    kind: 'machine',
    tag: `M${number}`,
    status: 'unmapped',
    description: `Posição registrada no croqui provisório do Prédio 1 (${position}). Modelo, dimensões, módulos e dados técnicos aguardam levantamento oficial.`,
    metadata: [
      { label: 'Localização', value: position },
      { label: 'Modelo', value: 'A confirmar' },
      { label: 'Levantamento', value: 'Pendente' },
    ],
  };
}

export const buildingMachines: Asset[] = [
  machine37,
  pendingMachine('m15', '15', 'Coluna central · setor superior'),
  pendingMachine('m9', '9', 'Coluna direita · setor superior'),
  pendingMachine('m11', '11', 'Coluna esquerda · setor central'),
  pendingMachine('m38', '38', 'Coluna central · setor central'),
  pendingMachine('m16', '16', 'Coluna direita · setor central'),
  pendingMachine('m17', '17', 'Coluna esquerda · setor inferior'),
  pendingMachine('m10', '10', 'Coluna central · setor inferior'),
  pendingMachine('m32', '32', 'Coluna direita · setor inferior superior'),
  pendingMachine('m12', '12', 'Coluna direita · setor inferior inferior'),
];

export const building1: Asset = {
  id: 'building-1',
  name: 'Prédio 1',
  kind: 'building',
  status: 'attention',
  description: 'Mapa geral provisório baseado no croqui de campo. As posições relativas estão registradas; medidas, formatos e rotas oficiais ainda serão atualizados.',
  children: buildingMachines,
};

export const pilotPlant: Asset = {
  id: 'pilot-plant',
  name: 'Planta piloto',
  kind: 'plant',
  status: 'attention',
  description: 'Estrutura inicial de navegação física da fábrica.',
  children: [building1],
};

export const buildingLayout: BuildingMachineLayout[] = [
  { assetId: 'm37', column: 1, row: 1, hasFilter: true, packagers: 2 },
  { assetId: 'm15', column: 2, row: 1, hasFilter: true, packagers: 1 },
  { assetId: 'm9', column: 3, row: 1, hasFilter: true, packagers: 1 },
  { assetId: 'm11', column: 1, row: 2, packagers: 1 },
  { assetId: 'm38', column: 2, row: 2, packagers: 1 },
  { assetId: 'm16', column: 3, row: 2, packagers: 1 },
  { assetId: 'm17', column: 1, row: 3, packagers: 0 },
  { assetId: 'm10', column: 2, row: 3, packagers: 0 },
  { assetId: 'm32', column: 3, row: 3, packagers: 0, compact: true },
  { assetId: 'm12', column: 3, row: 3, packagers: 0, compact: true },
];

export const panels: PanelSummary[] = [
  {
    id: 'panel-1',
    name: 'Painel 1',
    position: 1,
    description: 'Composição demonstrativa — função real a confirmar.',
    symbols: ['protection', 'power', 'drive'],
  },
  {
    id: 'panel-2',
    name: 'Painel 2',
    position: 2,
    description: 'Composição demonstrativa — função real a confirmar.',
    symbols: ['drive', 'protection', 'power'],
  },
  {
    id: 'panel-3',
    name: 'Painel 3',
    position: 3,
    description: 'Composição demonstrativa — função real a confirmar.',
    symbols: ['plc', 'power', 'safety'],
  },
  {
    id: 'panel-4',
    name: 'Painel 4',
    position: 4,
    description: 'Composição demonstrativa — função real a confirmar.',
    symbols: ['drive', 'drive', 'protection'],
  },
  {
    id: 'panel-5',
    name: 'Painel 5',
    position: 5,
    description: 'Composição demonstrativa — função real a confirmar.',
    symbols: ['safety', 'protection', 'power'],
  },
];

export function findAsset(root: Asset, id: string): Asset | undefined {
  if (root.id === id) return root;

  for (const child of root.children ?? []) {
    const found = findAsset(child, id);
    if (found) return found;
  }

  return undefined;
}
