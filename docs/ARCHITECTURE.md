# Arquitetura — base 0.1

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

`Plant → Machine → Area/Module → Equipment → Component`

Localização física e relação funcional são conceitos separados. Assim, um inversor
localizado em um painel no mezanino poderá continuar relacionado ao motor do moinho
localizado no Maker.

## Limites da base 0.1

- Um mapa demonstrativo: Máquina 37.
- Cinco painéis provisórios no mezanino.
- Um motor demonstrativo: `M37-MOI-MOT-001`.
- Sem inferir TAG, fabricante ou modelo do inversor.
- Sem representar diagramas elétricos reais.

