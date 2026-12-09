# Proposal

## Why

O debrief do role-play termina com um `nextFocus` útil, mas ele vive só na memória da página. Ao sair, o aluno perde a recomendação e não tem um caminho imediato para praticá-la. Salvar apenas esse foco e oferecer uma forma de repetir o cenário com ele transforma o feedback em continuidade de estudo, sem guardar o transcript.

## What Changes

- O debrief ganha um botão **“Salvar como foco atual”** ao lado do próximo foco.
- O foco é salvo **somente após ação explícita** e contém apenas: texto do foco, cenário de origem e data. Transcript e debrief continuam sem persistência.
- O catálogo mostra um cartão **“Foco atual”** com o texto, o cenário e duas ações: **“Praticar com foco”** e **“Limpar foco”**.
- “Praticar com foco” inicia o **mesmo cenário** de role-play com o foco como contexto; a persona cria oportunidades para treinar aquilo, sem corrigir no meio da conversa.
- O `POST /api/roleplay/turn` e o `/api/roleplay/debrief` aceitam um campo opcional `focus` (texto limitado, tratado como dado, nunca instrução).
- O foco sobrevive a reload, fica no `localStorage` e pode ser substituído por um novo debrief ou removido pelo catálogo.
- Fora do escopo: mapear automaticamente o foco para aulas, histórico de focos, sincronização entre dispositivos e salvar o transcript.

## Capabilities

### New Capabilities

- `study-focus`: foco de estudo local extraído do debrief, com cartão no catálogo, prática no cenário de origem e remoção explícita.

### Modified Capabilities

- `speaking-roleplay`: o role-play passa a aceitar um foco opcional e o debrief pode ter apenas o próximo foco salvo explicitamente, mantendo transcript e feedback completos na memória da página.

## Impact

- **Cliente:** novo store local de foco; novo cartão no catálogo; botão de salvar no debrief; banner e envio do foco na sessão de role-play.
- **Servidor:** validação/normalização do foco e inclusão no prompt de turno e debrief.
- **Specs:** nova capability `study-focus`; delta em `speaking-roleplay`.
- **Testes:** unidade do store de foco; E2E do cartão, prática com foco e remoção; teste do endpoint aceitando `focus`.
- **Documentação:** `app/README.md` explica o que é salvo, onde fica e como limpar.
- **Sem mudanças:** conteúdo das aulas, progresso de lições, correção do coach, ditado e cenários curados.
