# Proposal

## Why

O diagnóstico de fala mostrou que o gargalo é produção livre: o app corrige drills, mas não comenta o que o aluno realmente diria. Com a assinatura OpenCode Go disponível, dá para adicionar um coach de fala barato e privado. Como o app é estático no GitHub Pages, a chave não pode ir para o browser: um proxy local resolve isso no desktop.

## What Changes

- `coach/server.mjs`: servidor Node sem dependências que serve `app/dist`, expõe `GET /api/health` e faz proxy de `POST /api/coach` para o endpoint OpenAI-compatible do OpenCode Go.
- Coach de fala one-shot nas aulas com bloco "Fale em voz alta": o aluno escolhe o prompt, escreve o que diria e recebe uma versão C1, até 2 correções em português e uma pergunta de follow-up.
- `Lesson.tsx` mostra o botão "Coach de fala" só quando o servidor local responde; no GitHub Pages o app segue normal.
- Configuração por `.env` (`OPENCODE_API_KEY`, `OPENCODE_MODEL`, `COACH_PORT`), alvo `make coach`, `.env.example` e `.gitignore`.
- Sem voz, sem histórico, sem geração de exercícios, sem persistência.

## Capabilities

### New Capabilities
- `speaking-coach`: coach opcional de produção falada, one-shot, com proxy local, feedback estruturado e degradação graciosa quando o servidor não está disponível.

### Modified Capabilities
- (nenhuma — o drill e as aulas existentes não mudam)

## Impact

- Novo servidor local `coach/server.mjs`, componente `CoachPanel`, cliente `lib/coach.ts`, ajuste em `Lesson.tsx`, `Makefile`, `.env.example` e `.gitignore`.
- Nenhuma dependência npm nova; o servidor usa apenas módulos nativos do Node 25.
- A chave fica só no ambiente do servidor e nunca entra no bundle.
