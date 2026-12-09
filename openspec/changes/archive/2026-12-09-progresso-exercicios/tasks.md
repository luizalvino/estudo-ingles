# Tasks

## 1. Store de progresso de exercícios

- [x] 1.1 Estender `LessonProgress` com `exercises`, adicionar `exerciseKey(sectionId, prompt)` com hash estável, `recordExercise(...)` e sanitização das entradas; verificar com `node --test src/lib/progress.test.ts`
- [x] 1.2 Cobrir em testes: gravação e substituição do último resultado, valor digitado/opção escolhida, restauração entre instâncias do store, entradas inválidas descartadas, chave estável com espaços normalizados e ausência de colisão entre seções; verificar com `node --test src/lib/progress.test.ts`

## 2. Restauração e resumo na lição

- [x] 2.1 Adicionar `initialProgress` ao `ExerciseRunner` e restaurar valor, seleção, correção e tempo esgotado nos exercícios digitado e quiz, mantendo o drill sem persistência; verificar com `npm run build` e conferência manual de que o drill não grava `exercises`
- [x] 2.2 Passar `lessonId` ao `LessonContentView`, persistir cada resultado via `progress.recordExercise`, remontar por aula e exibir “X de N exercícios respondidos · Y corretos” apenas para exercícios corrigíveis; verificar em E2E headless respondendo, recarregando e reabrindo a aula
- [x] 2.3 Atualizar `app/README.md` para incluir respostas de exercícios no progresso local e como limpá-las; verificar que o texto cita a mesma chave `estudo-ingles:progress:v1`
- [x] 2.4 Liberar o quiz para nova tentativa quando a resposta salva estiver errada, mantendo bloqueio em acerto, timeout e drill one-shot; verificar em E2E headless que a troca de opção substitui o resultado salvo e atualiza o resumo
- [x] 2.5 Persistir o estado dos exercícios de “Ver resposta” (`revealed`/`open`), restaurar aberto ou oculto, contar como concluído no resumo e atualizar o README; verificar em E2E headless revelando, ocultando, recarregando e navegando

## 3. Verificação integrada

- [x] 3.1 Rodar testes de progresso/trilhas, lint e os builds estático e com `VITE_COACH=1`; verificar exit 0 e que o build estático não mostra role-play nem chama `/api`
- [x] 3.2 Verificar E2E headless que o catálogo continua contando conclusão, que exercícios restauram após reload/navegação e que o drill continua funcionando sem gravar respostas parciais

## Workflow follow-up

- Arquivar a change após a revisão e sincronizar o delta de `learning-progress`.
- Validar as specs e conferir a árvore limpa.
