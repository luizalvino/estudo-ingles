# Proposal

## Why

O diagnóstico de fala mostrou que o repertório de modais é estreito: aparece `should have`, mas faltam dedução (`must/might/can't have`), obrigação e permissão com nuance, e semi-modais (`be able to`, `needn't have`, `had better`). A Unit 9 do livro cobre exatamente esse arco. É o segundo maior salto para C1 na fala, depois de unreal time.

## What Changes

- Nova aula teórica "Modals": habilidade, permissão, conselho/crítica, obrigação e graus de certeza, incluindo modais perfeitos e semi-modais.
- Nova aula prática "Modals na prática": aquecimento digitado, quiz de múltipla escolha e bloco "Fale em voz alta" com modelos (autoavaliação, sem microfone).
- Registro no catálogo; o drill usa as 16 questões cronometráveis (aquecimento + quiz).
- Sem código novo: o bloco de fala usa o revela-resposta existente.

## Capabilities

### New Capabilities
- `modals`: aula teórica de modais e semi-modais — habilidade, permissão, conselho, obrigação, dedução e probabilidade, com exemplos traduzidos.
- `modals-practice`: aula prática de modais — aquecimento, quiz, bloco de fala e drill.

### Modified Capabilities
- (nenhuma)

## Impact

- Novos módulos `content-modals.ts` e `content-modals-pratica.ts`; 2 entradas em `lessons.ts` e imports em `main.tsx`.
- Fonte: Unit 9 (Modals and semi-modals) + answer key.
