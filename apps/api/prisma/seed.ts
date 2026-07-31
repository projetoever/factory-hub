import { AssetKind, DataStatus, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const plant = await prisma.asset.upsert({
    where: { externalId: 'pilot-plant' },
    update: {},
    create: {
      externalId: 'pilot-plant',
      name: 'Planta piloto',
      kind: AssetKind.PLANT,
      dataStatus: DataStatus.DEMONSTRATIVE,
      description: 'Estrutura inicial de navegação física da fábrica.',
    },
  });

  const building = await prisma.asset.upsert({
    where: { externalId: 'building-1' },
    update: { parentId: plant.id },
    create: {
      externalId: 'building-1',
      name: 'Prédio 1',
      kind: AssetKind.BUILDING,
      dataStatus: DataStatus.DEMONSTRATIVE,
      parentId: plant.id,
      description: 'Layout vertical provisório baseado no croqui de campo.',
    },
  });

  const machine = await prisma.asset.upsert({
    where: { externalId: 'm37' },
    update: { parentId: building.id },
    create: {
      externalId: 'm37',
      name: 'Máquina 37',
      tag: 'M37',
      kind: AssetKind.MACHINE,
      dataStatus: DataStatus.PARTIAL,
      parentId: building.id,
      description: 'Primeira máquina demonstrativa do Factory Hub.',
    },
  });

  for (const number of ['15', '9', '11', '38', '16', '17', '10', '32', '12']) {
    await prisma.asset.upsert({
      where: { externalId: `m${number}` },
      update: { parentId: building.id },
      create: {
        externalId: `m${number}`,
        name: `Máquina ${number}`,
        tag: `M${number}`,
        kind: AssetKind.MACHINE,
        dataStatus: DataStatus.PENDING,
        parentId: building.id,
        description: 'Posição registrada; dados técnicos aguardam levantamento oficial.',
      },
    });
  }

  const maker = await prisma.asset.upsert({
    where: { externalId: 'maker' },
    update: { parentId: machine.id },
    create: {
      externalId: 'maker',
      name: 'Maker',
      kind: AssetKind.MODULE,
      dataStatus: DataStatus.PARTIAL,
      parentId: machine.id,
    },
  });

  const feeding = await prisma.asset.upsert({
    where: { externalId: 'alimentacao-materia-prima' },
    update: { parentId: maker.id },
    create: {
      externalId: 'alimentacao-materia-prima',
      name: 'Alimentação de matéria-prima',
      kind: AssetKind.AREA,
      dataStatus: DataStatus.PARTIAL,
      parentId: maker.id,
    },
  });

  const mill = await prisma.asset.upsert({
    where: { externalId: 'moinho-celulose' },
    update: { parentId: feeding.id },
    create: {
      externalId: 'moinho-celulose',
      name: 'Moinho de celulose',
      kind: AssetKind.EQUIPMENT,
      dataStatus: DataStatus.PARTIAL,
      parentId: feeding.id,
    },
  });

  await prisma.asset.upsert({
    where: { externalId: 'motor-moinho-001' },
    update: { parentId: mill.id },
    create: {
      externalId: 'motor-moinho-001',
      name: 'Motor do moinho',
      tag: 'M37-MOI-MOT-001',
      kind: AssetKind.COMPONENT,
      dataStatus: DataStatus.PARTIAL,
      parentId: mill.id,
      description: 'Motor WEG demonstrativo, 30 kW / 40 CV.',
    },
  });

  for (const externalId of ['filtro', 'embaladora-1', 'embaladora-2']) {
    const name =
      externalId === 'filtro'
        ? 'Filtro'
        : externalId === 'embaladora-1'
          ? 'Embaladora 1'
          : 'Embaladora 2';

    await prisma.asset.upsert({
      where: { externalId },
      update: { parentId: machine.id },
      create: {
        externalId,
        name,
        kind: AssetKind.MODULE,
        dataStatus: DataStatus.PENDING,
        parentId: machine.id,
      },
    });
  }
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });
