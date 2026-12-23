# Design

## Context

O progresso local (`estudo-ingles:progress:v1`) guarda por aula visita, conclusão, último drill e estados de exercícios em `localStorage`, com parser tolerante e degradação segura. A aula renderiza seções em `ConteudoAula.tsx`; cada seção tem id estável (`saudacoes`, `how-are-you`, ...). Ver `proposal.md`.

## Goals / Non-Goals

**Goals:**
- Permitir marcar/desmarcar seções lidas durante o estudo, de forma explícita.
- Persistir no mesmo storage e por aula, sem alterar conclusão nem exercícios.
- Mostrar um resumo claro e restaurar o estado ao reabrir.

**Non-Goals:**
- Detecção automática de leitura por scroll ou tempo.
- Progresso por parágrafo ou por aula no catálogo.
- Migração de dados, nova chave de storage ou backend.

## Decisions

- **Checkpoint no fim da seção, não no título.** Motivo: o aluno marca depois de ler (e depois dos exercícios, quando houver); o rodapé com `border-t` fecha o bloco sem competir com o início da leitura. A primeira versão ficou no cabeçalho e foi movida após feedback.
- **`readSections: Record<string, number>` no `LessonProgress`.** Motivo: o id da seção já é estável e único na aula; o valor é o timestamp da marcação, seguindo o padrão do store. Marcar não altera `completed`; a conclusão continua explícita.
- **Sem auto-marcação.** Motivo: marcar é uma escolha do aluno; rolagem não é prova de leitura.
- **Resumo "Leitura: X de Y seções lidas" no topo.** Motivo: dá visão de progresso sem precisar rolar a página; usa `role="status"` para acompanhar com leitor de tela.
- **Sanitização e escrita tolerantes.** Motivo: ids vazios ou acima de 120 caracteres são ignorados; timestamps inválidos descartados; desmarcar a última seção remove o campo `readSections`; storage bloqueado não derruba a aula.

## Risks / Trade-offs

- [Risco] Ids de seção mudarem em edições futuras de conteúdo → Mitigação: ids são slugs estáveis; registros órfãos são ignorados.
- [Trade-off] Sem marcação automática, o aluno pode esquecer de marcar → aceito; o gesto explícito é previsível e não gera falso positivo.

## Open Questions

- (nenhuma)
