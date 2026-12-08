# Design

## Context

O coach local atual (`coach/server.mjs`) serve o build, valida a chave no servidor e expõe `GET /api/health` e `POST /api/coach` para feedback one-shot. O cliente vive em `app/src/lib/coach.ts` e `CoachPanel.tsx`, ativado por `VITE_COACH=1`. O app é uma SPA Vite/React com rotas por hash (`app/src/lib/router.ts`) e conteúdo curado em módulos.

O role-play precisa de estado de conversa que o servidor não tem hoje. Como não há persistência, o transcript deve viajar em cada requisição e viver só na memória da página.

## Goals / Non-Goals

**Goals:**
- Sessão de 6 turnos com cenários curados e conversa em personagem.
- Debrief final estruturado, em português, sem interromper a conversa.
- Reutilizar o proxy, a chave server-side e o tratamento de erros existentes.
- Manter o build estático e as aulas intocados.

**Non-Goals:**
- Voz, microfone ou avaliação de pronúncia (fase 3).
- Persistência de transcript, histórico entre sessões ou contas.
- Cenários livres ou geração de cenários pela LLM.
- Correção por turno ou múltiplos debriefs.

## Decisions

### Cenários vivem no servidor

`coach/roleplay-scenarios.mjs` exporta os 4 cenários curados com `id`, `title`, `description`, `goal`, `persona` e `openingLine` (em inglês). O cliente busca `GET /api/roleplay/scenarios`.

**Por quê:** o servidor precisa da persona e do objetivo para montar o prompt e validar o `scenarioId`; duplicar no cliente criaria duas fontes de verdade. **Alternativa rejeitada:** JSON compartilhado importado pelo Vite e pelo Node — exige ajuste de build e ainda expõe o catálogo no bundle.

### Estado da conversa só no cliente

O cliente mantém `transcript: {role, content}[]` em estado React e envia o histórico completo em cada turno. O servidor não guarda sessão.

**Por quê:** preserva a promessa de não persistir respostas e simplifica o servidor. **Alternativa rejeitada:** sessão em memória no servidor — adiciona expiração, limpeza e um novo conceito de estado sem benefício para uso local.

### Três endpoints, um por responsabilidade

- `GET /api/roleplay/scenarios` — catálogo público (sem chave).
- `POST /api/roleplay/turn` — recebe `{scenarioId, transcript, message, sessionId}` e devolve `{reply}` em texto puro.
- `POST /api/roleplay/debrief` — recebe `{scenarioId, transcript}` e devolve JSON estruturado.

**Por quê:** separar o turno (texto livre, temperatura alta) do debrief (JSON rígido, temperatura baixa) mantém prompts e parsers simples. **Alternativa rejeitada:** um endpoint único com `phase` — mistura contratos e dificulta o retry só do debrief.

### Turno em texto puro, debrief em JSON

A resposta do turno é a fala do coach, sem JSON, com limite de tamanho. O debrief usa o mesmo extrator balanceado do coach one-shot e um normalizador próprio (`coach/parse-debrief.mjs`) com campos `summary`, `corrections` (até 3), `rewrites` (até 2) e `nextFocus`. Se o debrief vier malformado, o servidor responde `502 invalid_model_output` e o cliente oferece retry sem repetir a conversa.

**Por quê:** forçar JSON em toda fala do coach aumenta latência, custo e falhas de formato no meio da conversa. **Alternativa rejeitada:** JSON em todos os turnos — mais robusto para máquina, pior para uma conversa natural.

### Limite de turnos validado no servidor

O cliente conta turnos para a UI, mas o servidor recalcula a partir do transcript e rejeita mensagens quando já há 6 respostas do aluno. O debrief exige 6 respostas do aluno. Mensagens vazias não são enviadas nem contadas; cada mensagem tem limite de 2.000 caracteres e o transcript é limitado a 13 falas (abertura + 6 respostas + 6 réplicas) no debrief.

**Por quê:** o cliente não é confiável para regra de negócio, e o limite protege custo e abuso. **Alternativa rejeitada:** confiar só no contador do cliente.

### Entrada pelo catálogo, rota própria

`Route` ganha `{name:"roleplay"}` e `{name:"roleplay"; id}`; o catálogo mostra um bloco "Role-play" somente quando o health local responde com suporte a role-play. A página segue o shell atual. Acesso direto pela URL em build estático mostra uma mensagem de indisponibilidade, sem quebrar o app.

**Por quê:** o role-play não é uma aula e não deve poluir a lista de lições; o catálogo é o ponto natural de descoberta. **Alternativa rejeitada:** embutir no `CoachPanel` de cada aula — amarraria cenários a lições e duplicaria o controle de abertura.

### Prompt em camadas

O prompt de turno fixa: papel de interlocutor C1, persona/objetivo do cenário, aluno brasileiro B2→C1, respostas curtas (1–3 frases), sem correções, sem sair do personagem, e trata o transcript como dados. O prompt de debrief fixa o schema, pede citações literais das falas do aluno e explicações em português.

**Por quê:** separar instruções de conversa e de avaliação evita que o modelo antecipe correções. **Alternativa rejeitada:** um único system prompt para tudo — o modelo tenderia a corrigir durante o role-play.

## Risks / Trade-offs

- **Modelo sai do personagem ou corrige no meio** → prompt explícito, temperatura 0.7 no turno e verificação manual no E2E; o debrief continua sendo a fonte das correções.
- **Debrief inventa citações** → prompt exige texto literal; o normalizador descarta correções sem `original`/`corrected`; teste com mock cobre o formato.
- **Custo de 7 chamadas por sessão** → limite fixo de 6 turnos, `max_tokens` baixo no turno e rate limit por IP já existente.
- **Transcript forjado pelo cliente** → validação de papéis, tamanho e contagem no servidor; risco aceitável para app local sem contas.
- **Falha no meio da sessão** → transcript e contador ficam no cliente; retry reenvia o mesmo turno sem perder o histórico.
- **Cenário sem abertura natural** → a `openingLine` é curada, não gerada, garantindo início previsível e sem chamada ao modelo.

## Migration Plan

Mudança aditiva: nenhum dado ou rota existente muda. O role-play só aparece com `make coach`; `make build` e o deploy estático seguem sem as rotas. Rollback = remover a entrada do catálogo e ignorar os endpoints novos.
