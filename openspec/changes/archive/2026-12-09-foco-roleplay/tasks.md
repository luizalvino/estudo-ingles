# Tasks

## 1. Store de foco

- [x] 1.1 Criar `app/src/lib/focus.ts` com `StudyFocus`, `read`, `save`, `clear`, sanitização, fallback de storage e flag de sessão para prática; verificar com `npm run build`
- [x] 1.2 Cobrir save/read/clear, substituição, texto vazio/longo, dados inválidos e storage indisponível; verificar com `node --test src/lib/focus.test.ts`

## 2. Debrief e catálogo

- [x] 2.1 Adicionar “Salvar como foco atual” ao `RoleplayDebriefPanel`, com estado “Foco salvo ✓” e texto de privacidade atualizado; verificar com `npm run build`
- [x] 2.2 Criar o cartão “Foco atual” no `Catalog` com texto, cenário, data, “Praticar com foco” e “Limpar foco”; verificar com E2E headless usando foco semeado no localStorage

## 3. Prática com foco

- [x] 3.1 Consumir o flag de prática no `RoleplaySession`, mostrar o banner do foco e enviar `focus` nos pedidos de turno e debrief; verificar com `npm run build`
- [x] 3.2 Aceitar `focus` opcional nos endpoints de turno/debrief, normalizar/limitar e incluir no prompt como dado delimitado; verificar com `curl` e teste do servidor

## 4. Documentação e verificação

- [x] 4.1 Atualizar `app/README.md` explicando que só o foco é salvo, a chave local, como praticar/limpar e o que continua sem persistência; verificar os textos
- [x] 4.2 Rodar testes, lint, build estático e build com coach; verificar E2E do cartão, limpeza, sessão com foco e fluxo normal sem foco

## Workflow follow-up

- Arquivar a change após a revisão e sincronizar `study-focus` e `speaking-roleplay`.
- Validar as specs e conferir a árvore limpa.
