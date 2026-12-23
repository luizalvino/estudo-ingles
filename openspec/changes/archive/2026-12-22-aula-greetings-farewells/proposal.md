# Proposal

## Why

A trilha Conversação precisava abrir com o que o aluno usa primeiro numa interação real: cumprimentar, puxar small talk, apresentar-se e se despedir com registro adequado. Sem essa base, as aulas seguintes de fala funcional e role-play começam sem o repertório de abertura e encerramento.

## What Changes

- Nova aula teórica **Greetings and Farewells**: saudações por horário/registro, respostas a How are you?, apresentações, despedidas do dia a dia, fechamento de conversas e abertura/fechamento de e-mails, com treino rápido.
- Nova aula prática **Greetings and Farewells na prática**: aquecimento digitado, quiz de registro e bloco "Fale em voz alta".
- Nova unidade na trilha **Conversação**, antes de "Fala funcional", com teoria + prática.
- Coach de fala habilitado para `greetings-farewells-pratica` via `LESSON_TARGETS`.
- Testes de trilha atualizados para 7 unidades e 14 aulas.

## Capabilities

### New Capabilities
- `greetings-farewells`: aula teórica de saudações e despedidas por contexto e registro.
- `greetings-farewells-practice`: aula prática com aquecimento, quiz, bloco de fala e drill.

### Modified Capabilities
- (nenhuma; a mudança é aditiva e usa os formatos existentes)

## Impact

- Novos módulos `app/src/conteudo/aulas/greetings-farewells.ts` e `greetings-farewells-pratica.ts`.
- Registro em `catalogo-aulas.ts` e unidade em `trilhas.ts`; contagens em `trilhas.test.ts`.
- `LESSON_TARGETS` em `coach/config.mjs` inclui a aula prática.
- Specs novas em `openspec/specs/greetings-farewells` e `greetings-farewells-practice`.
