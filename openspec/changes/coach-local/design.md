# Design

## Context

O app é um SPA estático no GitHub Pages (`app/dist`), sem backend. O OpenCode Go expõe uma API OpenAI-compatible em `https://opencode.ai/inference/go/openai/v1/chat/completions` com `Authorization: Bearer`. A chave não pode ir para o browser. As aulas com bloco de fala são `unreal-time`, `modals-pratica` e `speaking-functions-pratica` (seção `fala`). Ver `specs/speaking-coach/spec.md`.

## Goals / Non-Goals

**Goals:**
- Coach one-shot, texto, com feedback estruturado e opcional.
- Zero dependências npm novas; servidor local com módulos nativos.
- Manter o app estático intacto quando o servidor não está de pé.

**Non-Goals:**
- Voz/microfone, histórico, placar, geração de exercícios, múltiplos turnos.
- Deploy em Cloudflare/Worker (fase futura).

## Decisions

- **Proxy local que serve o build e a API na mesma origem.** Motivo: elimina CORS e mantém a chave fora do browser; `make coach` abre `http://127.0.0.1:8787`. Alternativa: chamar o Go direto do browser — chave exposta e CORS incerto.
- **Feedback one-shot em JSON, validado no servidor.** Motivo: o cliente recebe campos previsíveis (`modelAnswer`, `corrections`, `followUp`); se o modelo devolver texto inválido, o servidor devolve um fallback legível. Alternativa: deixar o cliente parsear — mais frágil.
- **Prompt do sistema no servidor, com estruturas-alvo por aula.** Motivo: o cliente não pode trocar o system prompt nem injetar instruções; a resposta do aluno vai entre tags e é tratada como dado. Alternativa: montar o prompt no cliente — risco de prompt injection.
- **Botão visível só quando `/api/health` responde e a aula tem seção `fala`.** Motivo: no GitHub Pages o coach não existe; não faz sentido mostrar um botão quebrado. Alternativa: variável de build — mais configuração.
- **Modelo padrão `deepseek-v4.1-flash`, configurável por `OPENCODE_MODEL`.** Motivo: rápido/barato para feedback curto; o usuário pode subir para outro modelo se a qualidade não bastar.
- **Sem persistência.** Motivo: privacidade e escopo; o texto fica só no estado da página.

## Risks / Trade-offs

- [Risco] Modelo inventar regra ou correção errada → Mitigação: prompt conservador, máximo 2 correções, rótulo “sugestão de IA”, fallback sem JSON.
- [Risco] Latência/limite da assinatura → Mitigação: `max_tokens` curto, timeout de 30s, feedback de erro e retry.
- [Risco] Chave vazar em log → Mitigação: não logar headers/body; só método, rota e status.
- [Trade-off] Só desktop e só com o servidor rodando → aceito na fase 1; Worker/voz ficam para depois.

## Migration Plan

Aditivo. Rollback: remover `coach/`, o painel e o alvo `make coach`; o app estático continua igual.

## Open Questions

- (nenhuma — fase 1 definida como one-shot, texto, desktop)
