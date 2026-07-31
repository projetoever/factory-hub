export const machine37Map = {
  id: 'm37',
  name: 'Máquina 37',
  tag: 'M37',
  dataStatus: 'DEMONSTRATIVE',
  modules: [
    { id: 'filtro', name: 'Filtro', mappingStatus: 'PENDING' },
    {
      id: 'maker',
      name: 'Maker',
      mappingStatus: 'PARTIAL',
      areas: [
        {
          id: 'alimentacao-materia-prima',
          name: 'Alimentação de matéria-prima',
          equipment: [
            {
              id: 'moinho-celulose',
              name: 'Moinho de celulose',
              components: [
                {
                  id: 'motor-moinho-001',
                  name: 'Motor do moinho',
                  tag: 'M37-MOI-MOT-001',
                  manufacturer: 'WEG',
                  powerKw: 30,
                  technicalStatus: 'PARTIAL',
                },
              ],
            },
          ],
        },
      ],
    },
    { id: 'embaladora-1', name: 'Embaladora 1', mappingStatus: 'PENDING' },
    { id: 'embaladora-2', name: 'Embaladora 2', mappingStatus: 'PENDING' },
  ],
  electricalLocation: {
    id: 'mezanino-eletrico',
    name: 'Mezanino elétrico',
    supportsModuleId: 'maker',
    panels: Array.from({ length: 5 }, (_, index) => ({
      id: `panel-${index + 1}`,
      name: `Painel ${index + 1}`,
      position: index + 1,
      dataStatus: 'DEMONSTRATIVE',
    })),
  },
};

const machine = (
  id: string,
  name: string,
  column: 'LEFT' | 'CENTER' | 'RIGHT',
  row: 'TOP' | 'MIDDLE' | 'BOTTOM',
  packagers: number,
  options: { hasFilter?: boolean; compact?: boolean; detailAvailable?: boolean } = {},
) => ({
  id,
  name,
  tag: id.toUpperCase(),
  column,
  row,
  packagers,
  mappingStatus: options.detailAvailable ? 'PARTIAL' : 'PENDING',
  ...options,
});

export const building1Map = {
  id: 'building-1',
  name: 'Prédio 1',
  dataStatus: 'DEMONSTRATIVE',
  layoutStatus: 'PROVISIONAL',
  orientation: 'VERTICAL',
  source: 'FIELD_SKETCH',
  machines: [
    machine('m37', 'Máquina 37', 'LEFT', 'TOP', 2, { hasFilter: true, detailAvailable: true }),
    machine('m15', 'Máquina 15', 'CENTER', 'TOP', 1, { hasFilter: true }),
    machine('m9', 'Máquina 9', 'RIGHT', 'TOP', 1, { hasFilter: true }),
    machine('m11', 'Máquina 11', 'LEFT', 'MIDDLE', 1),
    machine('m38', 'Máquina 38', 'CENTER', 'MIDDLE', 1),
    machine('m16', 'Máquina 16', 'RIGHT', 'MIDDLE', 1),
    machine('m17', 'Máquina 17', 'LEFT', 'BOTTOM', 0),
    machine('m10', 'Máquina 10', 'CENTER', 'BOTTOM', 0),
    machine('m32', 'Máquina 32', 'RIGHT', 'BOTTOM', 0, { compact: true }),
    machine('m12', 'Máquina 12', 'RIGHT', 'BOTTOM', 0, { compact: true }),
  ],
  circulation: {
    horizontalAisles: 2,
    verticalAisles: 2,
    rightExitLane: true,
    exits: 3,
  },
};

export const factoryMap = {
  id: 'pilot-plant',
  name: 'Planta piloto',
  dataStatus: 'DEMONSTRATIVE',
  buildings: [building1Map],
};
