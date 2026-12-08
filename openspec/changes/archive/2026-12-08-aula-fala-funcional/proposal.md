# Proposal

## Why

O diagnóstico de fala mostrou que a discordância sai direta (“just allow me to show you…”) e que faltam recursos para ganhar tempo, reformular e suavizar opinião — exatamente o que separa um B2 que “sabe a gramática” de um C1 que sustenta uma conversa. Este change cobre a camada funcional que nenhuma aula de gramática do projeto treina.

## What Changes

- Nova aula teórica "Fala funcional": hedging, discordância educada, ganhar tempo, reformular/parafrasear, marcadores de discurso e softenings.
- Nova aula prática "Fala funcional na prática": aquecimento digitado, quiz de adequação (qual frase soa mais natural/educada) e bloco "Fale em voz alta" com modelos.
- Registro no catálogo; drill com 16 questões cronometráveis.
- Sem código novo: usa os formatos existentes.

## Capabilities

### New Capabilities
- `speaking-functions`: aula teórica das funções de fala C1 — hedging, discordância educada, ganhar tempo, reformulação e marcadores de discurso.
- `speaking-functions-practice`: aula prática das funções de fala — aquecimento, quiz de adequação, bloco de fala e drill.

### Modified Capabilities
- (nenhuma)

## Impact

- Novos módulos `content-speaking-functions.ts` e `content-speaking-functions-pratica.ts`; 2 entradas em `lessons.ts` e imports em `main.tsx`.
- Fonte: funções de fala C1 e expressões recorrentes do livro; sem unidade única, conteúdo autoral conferido.
