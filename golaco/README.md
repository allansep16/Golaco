# Golaço — Busca de Times de Futebol

Ferramenta client-side (sem backend) que consulta a API pública TheSportsDB para
buscar qualquer time de futebol do mundo e mostrar escudo, estádio, ano de fundação,
últimos resultados e próximos jogos.

## Funcionalidades
- Busca de times por nome, com sugestões rápidas
- Dados detalhados: escudo, estádio, capacidade, ano de fundação, descrição
- Últimos 5 resultados e próximos 5 jogos em formato de placar

## Stack
React + Vite. Sem backend, sem banco de dados. Consome a API pública TheSportsDB
diretamente do navegador (chave de teste pública, sem necessidade de cadastro).

## Rodar localmente
```
npm install
npm run dev
```
