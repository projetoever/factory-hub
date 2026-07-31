# Factory Hub

Base 0.1 de uma plataforma industrial para navegar pela fábrica, localizar ativos e
organizar informações técnicas no contexto físico da máquina.

O primeiro mapa representa a Máquina 37 e prioriza:

- visão geral de Filtro, Maker, Embaladora 1 e Embaladora 2;
- silhueta funcional inspirada em linhas Haina para fraldas e absorventes;
- detalhamento inicial do Maker;
- cadeia Alimentação de matéria-prima → Moinho de celulose → Motor;
- mezanino elétrico com cinco painéis provisórios;
- árvore de ativos, painel contextual e interface responsiva;
- fundação administrativa para a futura biblioteca de componentes.

Os equipamentos elétricos internos são demonstrativos. Nomes, TAGs, posições e
relações reais serão inseridos a partir de fotos, documentos e diagramas oficiais.
O modelo Haina instalado na planta também permanece **a confirmar**. As referências
visuais e os limites do desenho estão documentados em
[`docs/HAINA-REFERENCE.md`](docs/HAINA-REFERENCE.md).

## Direção visual conceitual

| Visão geral da M37 | Detalhe do Maker |
| --- | --- |
| ![Visão geral da Máquina 37](docs/mockups/01-visao-geral-m37.jpg) | ![Detalhe do Maker e motor](docs/mockups/02-detalhe-maker-motor.jpg) |

| Editor do mezanino | Interface mobile |
| --- | --- |
| ![Editor do mezanino elétrico](docs/mockups/03-editor-mezanino-paineis.jpg) | ![Interface responsiva para celular](docs/mockups/04-interface-mobile.jpg) |

Os mockups orientam o desenvolvimento visual, mas não representam a engenharia
elétrica definitiva da máquina.

## Arquitetura

```text
Navegador
  └── React + Vite (5173)
        └── Fastify API (3002)
              └── Prisma
                    └── PostgreSQL (5434 no host)
```

## Executar o mapa

Requisitos: Node.js 22 ou superior e npm.

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Executar a API

```bash
cp .env.example .env
docker compose up -d postgres
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev:api
```

Health check: `http://localhost:3002/health`.

## Validar

```bash
npm run check
```

## Estado do piloto

A versão `0.1.0` entrega a base navegável. O editor administrativo aparece como
uma fundação de interface; persistência de layouts, arrastar e soltar, histórico
de versões e autenticação entram nas próximas etapas.
