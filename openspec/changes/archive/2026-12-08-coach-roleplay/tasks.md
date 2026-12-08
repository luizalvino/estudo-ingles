# Tasks

## 1. Cenários curados

- [x] 1.1 Criar `coach/roleplay-scenarios.mjs` com 4 cenários (entrevista, reunião, problema com atendimento, small talk), cada um com `id`, `title`, `description`, `goal`, `persona` e `openingLine`, e verificar via Node que há 4 ids únicos e todos os campos preenchidos
- [x] 1.2 Escrever as falas de abertura e personas em inglês natural, com objetivos distintos, e verificar que nenhuma abertura se repete e que todas citam o cenário

## 2. Parser do debrief

- [x] 2.1 Extrair de `coach/parse-feedback.mjs` um helper reutilizável de objeto JSON balanceado com parse tolerante, sem alterar o comportamento do coach one-shot, e verificar os casos atuais (válido, cercado, texto ao redor, vírgula sobrando)
- [x] 2.2 Criar `coach/parse-debrief.mjs` normalizando `summary`, `corrections` (até 3, com `original`/`corrected`/`why`), `rewrites` (até 2, com `original`/`c1`) e `nextFocus`, e verificar com `node --test` casos válido, cercado, inválido e campos faltando

## 3. Servidor

- [x] 3.1 Adicionar `GET /api/roleplay/scenarios` e o indicador `roleplay: true` no `/api/health`, e verificar com `curl` que o catálogo lista os 4 cenários sem exigir chave
- [x] 3.2 Implementar `POST /api/roleplay/turn` com validação de cenário, transcript, limite de 6 respostas do aluno e 2.000 caracteres por fala, prompt de persona e resposta em texto puro, e verificar com provedor mock que o 7º turno é rejeitado
- [x] 3.3 Implementar `POST /api/roleplay/debrief` exigindo 6 respostas do aluno, devolvendo o JSON normalizado e `502 invalid_model_output` sem JSON cru, e verificar com mock os casos válido e malformado
- [x] 3.4 Reutilizar o rate limit e mapear chave ausente, 401/403, 429, timeout e erro de rede nos novos endpoints, e verificar cada resposta com mock/curl

## 4. Cliente

- [x] 4.1 Criar `app/src/lib/roleplay.ts` com tipos de cenário, turno e debrief, timeouts e mensagens de erro, e verificar os tipos com `make build`
- [x] 4.2 Estender `app/src/lib/router.ts` com `#/roleplay` e `#/roleplay/<id>`, e verificar a ida e volta de `parseHash`/`routeHref`
- [x] 4.3 Criar a seleção de cenários com título, descrição e objetivo, e verificar que os 4 cenários aparecem e que "Começar" abre a sessão
- [x] 4.4 Criar a tela de conversa com transcript, contador "Turno X de 6", envio por Enter, bloqueio durante a chamada, autoscroll e retry preservando o transcript, e verificar o fluxo com provedor mock
- [x] 4.5 Criar o painel de debrief com impressão geral, correções, versões C1 e próximo foco, mais "Novo role-play", e verificar a renderização com um debrief mockado
- [x] 4.6 Documentar o role-play no `app/README.md` (como abrir, duração, sem persistência) e verificar que os comandos citados funcionam

## 5. Integração e entrega

- [x] 5.1 Exibir a entrada "Role-play" no catálogo apenas quando `/api/health` indicar suporte, e verificar no build estático que a entrada não aparece e que a rota direta mostra indisponibilidade amigável
- [x] 5.2 Rodar E2E headless com provedor mock: escolher cenário, completar 6 turnos, ver o debrief e confirmar que recarregar limpa a sessão
- [x] 5.3 Rodar `make build`, `npm run lint` e conferir que os testes de parser passam, sem regressão no coach one-shot
