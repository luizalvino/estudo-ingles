# Tasks

## 1. Aula teórica

- [x] 1.1 Montar as 7 seções (saudações, How are you?, apresentações, despedidas, encerramento de conversa, e-mails e treino rápido) com exemplos EN+PT e exercícios
- [x] 1.2 Adicionar 20 exercícios com respostas e explicações em português, incluindo treino rápido com 4 digitadas + 4 quiz de gabarito balanceado
- [x] 1.3 Criar `app/src/conteudo/aulas/greetings-farewells.ts` e registrar em `lessonContents`

## 2. Aula prática

- [x] 2.1 Montar o aquecimento digitado (6 questões) com `acceptedAnswers`
- [x] 2.2 Montar o quiz de registro (8 questões) com `options`, `correctIndex` e explicações
- [x] 2.3 Montar o bloco de fala (6 situações) com modelos e registrar `greetings-farewells-pratica`
- [x] 2.4 Criar `app/src/conteudo/aulas/greetings-farewells-pratica.ts`

## 3. Integração

- [x] 3.1 Registrar as duas aulas em `catalogo-aulas.ts` e criar a unidade na trilha Conversação em `trilhas.ts` (antes de `speaking-functions`)
- [x] 3.2 Adicionar `greetings-farewells-pratica` a `LESSON_TARGETS` em `coach/config.mjs`
- [x] 3.3 Atualizar `trilhas.test.ts` para 7 unidades / 14 aulas e verificar a suíte do app

## 4. Verificação

- [x] 4.1 Rodar testes do app e do coach, lint e build com `VITE_COACH=1`
- [x] 4.2 Validar no navegador catálogo, teoria, prática, painel do coach e chamada real a `/api/coach`

## Workflow follow-up

- Arquivar a change e manter `greetings-farewells` e `greetings-farewells-practice` sincronizadas.
- Validar as specs e conferir a árvore limpa.
