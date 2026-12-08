# Proposal

## Why

No diagnóstico de fala, os erros mais recorrentes foram de **unreal time**: condicional sem sujeito na principal, mistura de condicional real/hipotético e dificuldade de expressar arrependimento e hipótese. É justamente o ponto que mais sinaliza C1 na conversa e o que a Unit 13 do livro cobre de ponta a ponta. Uma aula específica, com bloco de fala, ataca o gap diretamente.

## What Changes

- Nova aula teórica "Unreal Time": polite past tenses, `it's (high/about) time`, `would rather/sooner`, `wish/if only` (presente, passado, habilidade), `as if/as though` e retomada de condicionais hipotéticos.
- Nova aula prática "Unreal Time na prática": aquecimento digitado, quiz de múltipla escolha e um bloco novo **"Fale em voz alta"** — o aluno produz a frase em voz alta e só então revela o modelo comentado (sem microfone, autoavaliação).
- Registro das duas aulas no catálogo; o drill usa as questões cronometráveis (aquecimento + quiz), como nas outras aulas.
- Sem mudança de código: o bloco de fala usa o revela-resposta existente; o drill já existe.

## Capabilities

### New Capabilities
- `unreal-time`: aula teórica de unreal time — pedidos educados com passado, it's time, would rather, wish/if only e as if/as though, com exemplos traduzidos e exercícios.
- `unreal-time-practice`: aula prática de unreal time — aquecimento, quiz, bloco de fala com modelos e drill cronometrado.

### Modified Capabilities
- (nenhuma — o formato de fala usa o revela-resposta já existente; `timed-drills` não muda)

## Impact

- Novos módulos `content-unreal-time.ts` e `content-unreal-time-pratica.ts`; 2 entradas em `lessons.ts` e imports em `main.tsx`.
- Fonte: Unit 13 (Unreal time) do PDF via `pdftotext` + answer key; cada resposta conferida.
