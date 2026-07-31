# Factory Hub

Base 0.2 de uma plataforma industrial para navegar pela fábrica, localizar ativos e
organizar informações técnicas no contexto físico da máquina.

O sistema inicia no mapa geral provisório do **Prédio 1**, baseado no croqui de
campo, e permite avançar até o detalhamento da Máquina 37.

O mapa do prédio registra:

- três colunas de máquinas alinhadas verticalmente;
- coluna esquerda: M37, M11 e M17;
- coluna central: M15, M38 e M10;
- coluna direita: M9, M16, M32 e M12;
- filtros superiores, embaladoras, corredores e acessos indicados no croqui;
- M37 navegável e fichas de levantamento pendente nas demais máquinas.

O mapa detalhado da Máquina 37 prioriza:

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
As regras do mapa provisório do prédio estão em
[`docs/BUILDING-1-MAP.md`](docs/BUILDING-1-MAP.md).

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

Endpoints iniciais:

- `GET /api/factory-map`
- `GET /api/buildings/building-1/map`
- `GET /api/machines/m37/map`
- `GET /api/panels`

## Validar

```bash
npm run check
```

## Estado do piloto

A versão `0.2.0` entrega o mapa geral do Prédio 1 e preserva a base navegável da
M37. O editor administrativo aparece como
uma fundação de interface; persistência de layouts, arrastar e soltar, histórico
de versões e autenticação entram nas próximas etapas.
