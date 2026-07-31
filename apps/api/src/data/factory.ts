export const factoryMap = {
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

