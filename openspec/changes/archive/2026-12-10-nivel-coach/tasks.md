# Tasks

## 1. Servidor e parser

- [x] 1.1 Adicionar `level`/`level_reason` ao prompt do coach com descritores CEFR conservadores e aumentar o `maxTokens` para 2000; verificar com chamada real ao endpoint
- [x] 1.2 Normalizar o nível A1–C2 em `parse-feedback.mjs`, manter os campos opcionais e cobrir nível válido, minúsculo, inválido e ausente; verificar com `node --test coach/parse-feedback.test.mjs`

## 2. Cliente

- [x] 2.1 Estender `CoachFeedback` com `level`/`levelReason` e mostrar o selo, justificativa, disclaimer e aviso de amostra curta no `CoachPanel`; verificar com `npm run build`
- [x] 2.2 Verificar E2E headless que o feedback sem nível continua aparecendo e que o nível válido é renderizado; usar resposta real do endpoint e fallback local

## 3. Documentação e verificação

- [x] 3.1 Atualizar `app/README.md` explicando que o nível é uma estimativa da resposta, não uma avaliação oficial, e que respostas curtas têm menos precisão
- [x] 3.2 Rodar testes do coach e do app, lint, build estático e build com `VITE_COACH=1`; verificar exit 0 e ausência de regressões no feedback


## 4. Role-play

- [x] 4.1 Adicionar `level`/`level_reason` ao prompt do debrief e normalizar no `parse-debrief.mjs` com `normalizeLevel`; verificar com teste do parser e chamada real do endpoint
- [x] 4.2 Estender `RoleplayDebrief` e mostrar “Nível estimado desta sessão” no `RoleplayDebriefPanel`; verificar com build e E2E de uma sessão real
- [x] 4.3 Atualizar o README para o nível do debrief e rodar testes, lint e builds finais

## Workflow follow-up

- Arquivar a change após a revisão e sincronizar `speaking-coach` e `speaking-roleplay`.
- Validar as specs e conferir a árvore limpa.
