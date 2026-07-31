import { AssetKind, DataStatus, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const machine = await prisma.asset.upsert({
    where: { externalId: 'm37' },
    update: {},
    create: {
      externalId: 'm37',
      name: 'Máquina 37',
      tag: 'M37',
      kind: AssetKind.MACHINE,
      dataStatus: DataStatus.PARTIAL,
      description: 'Primeira máquina demonstrativa do Factory Hub.',
    },
  });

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

