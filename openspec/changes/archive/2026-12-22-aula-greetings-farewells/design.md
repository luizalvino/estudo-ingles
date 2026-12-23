# Design

## Context

As aulas existentes seguem o par teoria + prática com três blocos na prática (aquecimento, quiz, fala) e coach opt-in por `LESSON_TARGETS`. A trilha Conversação só tinha "Fala funcional" como unidade. Ver `proposal.md` para o escopo.

## Goals / Non-Goals

**Goals:**
- Cobrir abertura, small talk, apresentação e encerramento em contextos pessoais e profissionais.
- Reutilizar os formatos de exercício existentes e o bloco `fala` que habilita o coach.
- Integrar a unidade à trilha Conversação sem mudar o shell nem componentes.

**Non-Goals:**
- Novos componentes, rotas ou formato de exercício.
- Ditado/áudio ou persistência de respostas do coach.

## Decisions

- **Teoria em 7 seções + treino rápido.** Motivo: cada seção cobre um momento da interação (saudação, resposta, apresentação, despedida, encerramento, e-mail, treino). O treino rápido tem 4 digitadas e 4 quizzes com gabarito balanceado 0–3 para alimentar o drill.
- **Prática em 3 blocos (aquecimento, quiz, fala).** Motivo: o par teoria + prática segue o padrão das demais unidades e o bloco `fala` é o que habilita o coach. Aquecimento com 6 digitadas, quiz com 8 questões e 6 situações de fala.
- **Unidade antes de "Fala funcional".** Motivo: a progressão conversacional vai de abertura/encerramento para funções de fala em tempo real.
- **Coach só na aula prática.** Motivo: `greetings-farewells-pratica` entra em `LESSON_TARGETS`; o painel só aparece quando `/api/health` confirma a aula e a seção `fala`.
- **Conteúdo autoral em pt-BR.** Motivo: manter o padrão do projeto de explicações e enunciados em português.

## Risks / Trade-offs

- [Risco] Assunto básico demais para o objetivo C1 → Mitigação: revisão posterior de nível (change própria) elevou o foco para registro, pragmática e produção.
- [Trade-off] Sem áudio, a fala depende de autoavaliação → aceito; o coach local oferece feedback textual quando disponível.

## Open Questions

- (nenhuma)
