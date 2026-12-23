# Tasks

## 1. Store de progresso

- [x] 1.1 Adicionar `readSections?: Record<string, number>` em `LessonProgress` e sanitização (id não vazio até 120 caracteres, timestamp válido)
- [x] 1.2 Implementar `setSectionRead(id, sectionId, marked)` marcando/desmarcando sem alterar `completed` nem exercícios, e remover o campo quando vazio
- [x] 1.3 Cobrir em testes: marcar/desmarcar, persistência entre instâncias, preservação de exercícios, entradas inválidas ignoradas, escritas inválidas ignoradas

## 2. Interface da aula

- [x] 2.1 Adicionar estado de leitura em `ConteudoAula.tsx` e resumo "Leitura: X de Y seções lidas"
- [x] 2.2 Adicionar botão "Marcar como lida" / "Lida ✓" com `aria-pressed` por seção
- [x] 2.3 Mover o botão do cabeçalho para o fim da seção, após conteúdo e exercícios, sobre `border-t`

## 3. Documentação e verificação

- [x] 3.1 Atualizar `openspec/specs/learning-progress/spec.md` com o requisito de checkpoints de leitura, resumo e independência da conclusão
- [x] 3.2 Rodar testes (38 passando), lint e build `VITE_COACH=1`
- [x] 3.3 Validar no navegador: marcar seções, recarregar mantendo o estado, desmarcar removendo só a seção
- [x] 3.4 Validar specs com `openspec validate --specs --strict` e commitar

## Workflow follow-up

- Arquivar a change após a revisão e manter `learning-progress` sincronizada.
- Validar as specs e conferir a árvore limpa.
