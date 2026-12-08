# Design

## Context

O bloco de fala já existe (Unreal Time) e usa revela-resposta: prompt → aluno fala → modelo. Não há unidade única no livro para funções de fala; o conteúdo é autoral, baseado em expressões C1 recorrentes. Ver specs em `specs/speaking-functions/spec.md` e `specs/speaking-functions-practice/spec.md`.

## Goals / Non-Goals

**Goals:**
- Treinar as funções que mais faltam na fala: suavizar, discordar, ganhar tempo, reformular e conectar.
- Usar o mesmo formato de três blocos e o drill de 16 questões.

**Non-Goals:**
- Microfone, pronúncia, novos componentes.

## Decisions

- **Seis seções na teoria: hedging → discordância → ganhar tempo → reformular → marcadores → registro.** Motivo: segue a frequência em conversa real e termina com o ajuste de registro.
- **Quiz de "adequação", não de gramática.** Motivo: a função é escolher a resposta mais natural/educada em contexto, não identificar uma regra.
- **Warm-up com chunks completos.** Motivo: fluência se apoia em blocos prontos; completar o chunk treina recuperação lexical.
- **Bloco de fala com 6 situações reais.** Motivo: força a produção da função em contexto, que é o objetivo do C1 falado.

## Risks / Trade-offs

- [Risco] Mais de uma resposta soar aceitável no quiz de adequação → Mitigação: contexto explícito (reunião, chefe, opinião) e explicação da escolha.
- [Trade-off] Sem áudio, a avaliação é subjetiva → aceito; o modelo e a explicação dão referência.

## Migration Plan

Aditivo. Rollback: remover os dois módulos + 2 entradas no registro.

## Open Questions

- (nenhuma)
