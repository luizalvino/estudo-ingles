# Design

## Context

O padrão de aulas e o bloco de fala já existem (Unreal Time). `acceptedAnswers` cobre o digitado, `options`+`correctIndex` cobre o quiz, e o revela-resposta cobre os prompts falados. Fonte: Unit 9 (Modals and semi-modals). Ver specs em `specs/modals/spec.md` e `specs/modals-practice/spec.md`.

## Goals / Non-Goals

**Goals:**
- Cobrir o arco da Unit 9 com foco no uso em fala: habilidade, permissão, conselho/crítica, obrigação e certeza.
- Reutilizar o formato de fala com modelos, sem código novo.

**Non-Goals:**
- Microfone, pronúncia, novos componentes ou mudanças no drill.

## Decisions

- **Seis seções na teoria, na ordem do livro.** Motivo: cada seção é um bloco de uso; a ordem habilidade → permissão → conselho → obrigação → certeza → semi-modais mantém a progressão.
- **Prática com 6 digitadas + 10 quiz + 6 prompts de fala.** Motivo: 16 questões cronometráveis para o drill e 6 produções faladas autoavaliadas.
- **Itens de certeza no passado (`must have`, `can't have`) no quiz.** Motivo: é o ponto de maior retorno em fala (especulação) e o mais ausente no diagnóstico.
- **Contraste `needn't have done` vs `didn't need to` na teoria e no aquecimento.** Motivo: erro clássico de C1 e fácil de testar.

## Risks / Trade-offs

- [Risco] Ambiguidade entre `must` e `have to` em alguns itens → Mitigação: contexto explícito (obrigação externa vs decisão pessoal) e explicação.
- [Risco] OCR dos gabaritos da Unit 9 → Mitigação: conferir cada resposta contra a answer key.
- [Trade-off] Sem áudio, o bloco de fala depende de autoavaliação → aceito; o foco é escolha de modal e nuance.

## Migration Plan

Aditivo. Rollback: remover os dois módulos + 2 entradas no registro.

## Open Questions

- (nenhuma)
