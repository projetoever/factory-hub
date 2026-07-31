# Arquitetura — base 0.2

## Objetivo

Separar visualização, API e persistência para permitir que o Factory Hub rode em
Windows on-premises, seja acessado por desktop ou celular e evolua sem acoplar o
mapa a um único fabricante ou modelo de máquina.

## Decisões

- **Frontend:** React, TypeScript e Vite.
- **API:** Fastify e TypeScript.
- **Persistência:** PostgreSQL e Prisma.
- **Operação local:** Docker Compose inicialmente; instalador Windows em etapa futura.
- **Dados demonstrativos:** isolados e identificados até a validação em campo.

## Modelo de domínio

`Plant → Building → Machine → Area/Module → Equipment → Component`

Localização física e relação funcional são conceitos separados. Assim, um inversor
localizado em um painel no mezanino poderá continuar relacionado ao motor do moinho
localizado no Maker.

O mapa físico do prédio e o mapa interno da máquina são contextos independentes.
Essa separação permite corrigir o layout da planta sem alterar a hierarquia técnica
dos ativos da M37.

## Limites da base 0.2

- Um mapa provisório do Prédio 1, derivado de croqui e sem escala oficial.
- Dez posições de máquinas, com detalhamento disponível somente para a M37.
- Um mapa demonstrativo interno: Máquina 37.
- Cinco painéis provisórios no mezanino.
- Um motor demonstrativo: `M37-MOI-MOT-001`.
- Sem inferir TAG, fabricante ou modelo do inversor.
- Sem representar diagramas elétricos reais.
