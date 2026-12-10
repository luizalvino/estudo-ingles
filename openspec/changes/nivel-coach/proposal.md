# Proposal

## Why

O coach já devolve versão C1, correções e follow-up, mas não dá uma referência de nível. O role-play também termina com um debrief rico, porém sem nível. Uma estimativa CEFR ajuda o aluno a situar o texto e a enxergar o próximo passo. Ao mesmo tempo, um texto curto não mede proficiência global; a feature precisa ser apresentada como estimativa daquela resposta/sessão, não como avaliação oficial.

## What Changes

- O feedback do coach passa a incluir **`level`** (A1–C2) e **`level_reason`** (1–2 frases em português) para o texto enviado.
- O debrief do role-play passa a incluir **`level`** e **`level_reason`** para a sessão de 6 turnos.
- O painel do coach mostra **“Nível estimado desta resposta”**; o debrief mostra **“Nível estimado desta sessão”**, ambos com justificativa e aviso de que não é uma avaliação oficial.
- Respostas do coach com menos de ~30 palavras mostram **“Amostra curta: a estimativa é menos precisa”**.
- Os prompts usam descritores CEFR e pedem estimativas conservadoras; os parsers validam o enum e ignoram níveis inválidos sem quebrar o feedback.
- Nenhuma nota numérica e nenhuma persistência: o nível vale para a resposta/sessão atual.
- Fora do escopo: avaliação oficial CEFR, histórico de níveis, média entre respostas e nota 0–10.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `speaking-coach`: o feedback one-shot passa a incluir uma estimativa CEFR da resposta com justificativa e aviso de limitação.
- `speaking-roleplay`: o debrief passa a incluir uma estimativa CEFR da sessão de 6 turnos.

## Impact

- **Servidor:** prompts do coach e do debrief, `maxTokens` e parsers `parse-feedback.mjs`/`parse-debrief.mjs`.
- **Cliente:** tipos `CoachFeedback`/`RoleplayDebrief`, `CoachPanel.tsx` e `RoleplayDebriefPanel.tsx`.
- **Specs:** deltas em `speaking-coach` e `speaking-roleplay`.
- **Testes:** parsers para nível válido/inválido/ausente; chamadas reais e E2E dos dois painéis.
- **Documentação:** `app/README.md` explica que o nível é uma estimativa da resposta/sessão.
- **Sem mudanças:** correções, versão C1, follow-up, próximo foco, persistência e demais fluxos.
