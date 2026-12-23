# Proposal

## Why

Ao estudar aulas longas, o aluno não tem como marcar onde parou na leitura nem distinguir seções já lidas das ainda pendentes; o progresso existente cobre visita, conclusão, drill e exercícios, mas não a leitura. Um checkpoint por seção, salvo no mesmo storage local, permite retomar a aula no ponto certo sem criar contas nem enviar dados ao servidor.

## What Changes

- Cada seção da aula (teoria e prática) ganha um checkpoint de leitura no **fim da seção**, depois do conteúdo e exercícios, que alterna entre "Marcar como lida" e "Lida ✓".
- O topo da aula mostra o resumo **"Leitura: X de Y seções lidas"**, atualizado a cada marcação.
- Os checkpoints são salvos por aula em `readSections` no mesmo storage `estudo-ingles:progress:v1`, separados de conclusão e exercícios; não concluem a aula automaticamente.
- Estado restaurado ao reabrir/recarregar; entradas inválidas ou storage indisponível são ignorados sem quebrar a aula.
- Testes do store e spec `learning-progress` atualizados.

## Capabilities

### New Capabilities
- (nenhuma)

### Modified Capabilities
- `learning-progress`: adiciona checkpoints de leitura por seção com persistência local, resumo na aula e restauração segura.

## Impact

- `app/src/funcionalidades/progresso/progresso.ts`: `LessonProgress.readSections`, sanitização e `setSectionRead`.
- `app/src/funcionalidades/aulas/ConteudoAula.tsx`: botão de checkpoint no rodapé da seção e resumo de leitura.
- `app/src/funcionalidades/progresso/progresso.test.ts`: testes de gravação, remoção, persistência e sanitização.
- `openspec/specs/learning-progress/spec.md`: requisito de checkpoints de leitura.
- Sem mudanças no servidor, no coach, em rotas ou no formato dos exercícios.
