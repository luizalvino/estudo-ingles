# Proposal

## Why

O coach one-shot valida uma resposta isolada, mas não treina a habilidade que mais falta para o C1: sustentar uma conversa por vários turnos, reagir ao interlocutor e manter o objetivo comunicativo. A fase 2 adiciona role-play curto e guiado, com feedback consolidado no final para não quebrar o ritmo da fala.

## What Changes

- Novo modo **Role-play** no coach local, com sessões de **6 turnos** do aluno.
- **4 cenários curados** no servidor: entrevista de emprego, reunião de equipe, resolução de problema com atendimento e small talk profissional. Cada cenário define persona, objetivo, tom e fala de abertura.
- A conversa acontece em texto, sem correções no meio: o coach responde em personagem e o aluno continua.
- Ao completar 6 respostas, o sistema encerra a conversa e gera um **debrief final**: impressão geral, até 3 correções com explicação em português e versões C1 dos trechos mais fracos.
- O transcript fica apenas na memória da página; nada é persistido. O servidor recebe o histórico a cada turno e não guarda estado.
- O modo é **opt-in e local-only**, como o coach one-shot: só aparece quando o servidor local responde; o build estático continua intacto.
- A chave do provedor permanece no servidor; o browser só chama `/api/roleplay` e `/api/roleplay/debrief`.
- Erros de configuração, provedor, timeout e formato são tratados sem perder o transcript, permitindo tentar de novo.

## Capabilities

### New Capabilities

- `speaking-roleplay`: sessões de role-play multi-turno com cenários curados, conversa em personagem, limite de turnos e debrief final, sem persistência e com credenciais apenas no servidor.

### Modified Capabilities

- Nenhuma. O coach one-shot e o restante do app continuam com o comportamento atual; o role-play é uma capability separada que reutiliza a infraestrutura local.

## Impact

- **Servidor:** `coach/server.mjs` ganha rotas de cenários, turno e debrief; novos módulos para catálogo de cenários e parsing do debrief; reutiliza o cliente do OpenCode Go, rate limit e tratamento de erros existentes.
- **Cliente:** nova página/rota de role-play, componentes de seleção de cenário e conversa, cliente em `app/src/lib/`, entrada no catálogo/shell. Sem mudança no fluxo das aulas.
- **Build:** continua opt-in por `VITE_COACH=1`; `make build` e o deploy estático não mudam.
- **Testes:** parser do debrief, turnos com provedor mock e E2E headless.
- **Documentação:** `app/README.md` e `.env.example` mencionam o novo modo, sem novas variáveis obrigatórias.
