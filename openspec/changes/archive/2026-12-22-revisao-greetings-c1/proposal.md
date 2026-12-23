# Proposal

## Why

A primeira versão da aula Greetings and Farewells ficou entre A2 e B1: léxico básico, exercícios mecânicos de completar palavra, distratores óbvios no quiz e prompts de fala de uma frase. O objetivo do projeto é treinar produção falada em nível C1; a aula precisava de pragmática, registro, small talk mais maduro, leave-taking idiomático e produção encadeada para sustentar esse nível.

## What Changes

- Reescrever a teoria (`greetings-farewells`) com foco em registro e contexto, small talk natural, apresentações profissionais, leave-taking idiomático, encerramento de conversas e registro de e-mails/mensagens, com exercícios de produção.
- Elevar o treino rápido: expressões C1 (`head off`, `get back to it`, `leave you to it`, `look forward to + -ing`) e quiz com distratores plausíveis e gabarito balanceado.
- Reescrever a prática (`greetings-farewells-pratica`): aquecimento com expressões C1, quiz de adequação com distratores plausíveis (2× cada índice) e bloco de fala com situações que exigem duas ou três frases.
- Atualizar a descrição da unidade na trilha e as specs das duas capabilities.
- Sem novos componentes, rotas ou mudanças de API: a estrutura existente é mantida.

## Capabilities

### New Capabilities
- (nenhuma)

### Modified Capabilities
- `greetings-farewells`: foco passa de vocabulário básico para pragmática, registro e produção C1.
- `greetings-farewells-practice`: aquecimento, quiz e fala sobem para expressões C1, distratores plausíveis e prompts multissenção.

## Impact

- Conteúdo reescrito em `app/src/conteudo/aulas/greetings-farewells.ts` e `greetings-farewells-pratica.ts`.
- Descrição da unidade em `app/src/conteudo/trilhas.ts`.
- Specs atualizadas em `openspec/specs/greetings-farewells` e `greetings-farewells-practice`.
- Verificação: testes, lint, build `VITE_COACH=1`, navegador e chamada real ao coach.
