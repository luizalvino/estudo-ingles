# Tasks

## 1. Servidor local

- [x] 1.1 Criar `coach/server.mjs` com static de `app/dist`, SPA fallback, `GET /api/health` e `POST /api/coach`, e verificar que `GET /api/health` responde sem chave
- [x] 1.2 Implementar a chamada ao OpenCode Go (Bearer, `x-opencode-session`, timeout, limite de body) e verificar erros de chave ausente/inválida sem quebrar o processo
- [x] 1.3 Validar a resposta JSON (modelAnswer, corrections, followUp), limitar a 2 correções e devolver fallback quando o modelo não seguir o formato

## 2. Configuração

- [x] 2.1 Criar `.env.example` e adicionar `.env` ao `.gitignore`
- [x] 2.2 Adicionar o alvo `coach` ao `Makefile` (build com flag + servidor) e verificar que ele sobe em `127.0.0.1`

## 3. Frontend

- [x] 3.1 Criar `lib/coach.ts` com `checkCoach` e `requestCoach` (timeout, erros, session id) e verificar tipos no build
- [x] 3.2 Criar `CoachPanel` com seleção de prompt, textarea, loading, erro e cartões de feedback; verificar que a resposta e as correções renderizam
- [x] 3.3 Integrar o botão "Coach de fala" no `Lesson.tsx` apenas quando o servidor responde e a aula tem seção `fala`, e verificar que o app estático segue normal sem servidor

## 4. Verificação e entrega

- [x] 4.1 Rodar `make build` + `make coach` e verificar health, coach com chave ausente, fallback de erro e ausência da chave no bundle
- [x] 4.2 Revisar no navegador (375px/dark, zero erros de console) e documentar o uso no `app/README.md`
- [x] 4.3 Blindar o parser (objeto balanceado, cercas, vírgulas sobrando, camelCase) e testar com provedor mock: JSON válido, cercado e inválido não vaza JSON cru na tela
