# Design

## Context

O padrão de aulas está pronto: `LessonContent`, `acceptedAnswers` para digitado, `options`+`correctIndex` para quiz, revela-resposta para textos longos, e `DrillSession` alimentado por `getTimeableExercises`. O bloco de fala pode usar o próprio `RevealItem`: prompt + modelo + explicação. Fonte: Unit 13 (Unreal time) do PDF com OCR. Ver specs em `specs/unreal-time/spec.md` e `specs/unreal-time-practice/spec.md`.

## Goals / Non-Goals

**Goals:**
- Fechar o gap de fala identificado no diagnóstico: hipóteses, arrependimentos, pedidos educados e preferências.
- Adicionar um formato de fala autoavaliado sem microfone e sem código novo.

**Non-Goals:**
- Gravação, reconhecimento de fala, pronúncia ou feedback automático de fala.
- Novos componentes ou mudanças no drill.

## Decisions

- **Bloco "Fale em voz alta" usando revela-resposta.** Motivo: o aluno produz a frase em voz alta e só então confere o modelo; não exige áudio nem permissão de microfone. Alternativa: novo tipo de exercício com gravação — escopo maior e sem avaliação confiável.
- **Três blocos na prática: aquecimento digitado, quiz e fala.** Motivo: o digitado e o quiz alimentam o drill cronometrado (16 questões); a fala fica fora do drill porque é autoavaliada. Alternativa: incluir a fala no drill — o timer puniria produção livre.
- **Teoria em 6 seções, com pedidos educados primeiro.** Motivo: é o uso mais imediato em reuniões e conversas; em seguida vêm it's time, would rather, wish/if only e as if. Alternativa: começar por wish — mais abstrato e menos frequente no dia a dia.
- **Modelos de fala com nota da estrutura-alvo.** Motivo: o aluno compara a própria produção com um modelo claro e entende qual estrutura deveria ter usado. Alternativa: só a resposta — menos aprendizado.
- **Conteúdo da Unit 13, com answer key conferida.** Motivo: fidelidade ao livro e consistência com as aulas anteriores.

## Risks / Trade-offs

- [Risco] Autoavaliação de fala ser otimista demais → Mitigação: modelos com nota explícita da estrutura e instrução de dizer em voz alta antes de revelar.
- [Risco] OCR da Unit 13 com ruído → Mitigação: conferir cada resposta contra a answer key.
- [Trade-off] Sem áudio, o app não corrige pronúncia → aceito: o foco é recuperação e escolha de estrutura; pronúncia fica para prática externa.

## Migration Plan

Aditivo. Rollback: remover os dois módulos + 2 entradas no registro.

## Open Questions

- (nenhuma — microfone segue fora de escopo)
