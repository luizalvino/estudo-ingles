# Proposal

## Why

O catálogo atual lista 12 aulas e o role-play como 13 cartões de peso igual. Ele funciona como índice, não como plano de estudo: o aluno precisa lembrar a ordem, distinguir teoria de prática e decidir sozinho o próximo passo. Com o objetivo B2→C1 e foco em fala, a tela deve reduzir a escolha a poucas trilhas, mostrar progresso e levar direto ao próximo passo.

## What Changes

- O catálogo passa a ser organizado em **3 trilhas**: **Base sólida**, **Precisão C1** e **Conversação**.
- Teoria e prática do mesmo tópico viram **uma unidade** com duas ações: “Teoria” e “Praticar”.
- O topo do catálogo ganha um cartão **“Continuar”** (última aula aberta) e um resumo de progresso (“X de 12 aulas concluídas”).
- Cada unidade mostra status: não iniciada, em andamento ou concluída.
- O **Role-play** vira um módulo especial dentro da trilha Conversação, com identidade visual própria.
- O aluno pode **marcar uma aula como concluída** (e desmarcar). A conclusão é explícita, não inferida por scroll.
- O resultado do último **drill** por aula prática é salvo localmente e exibido no catálogo.
- Todo o progresso fica no **localStorage** do navegador; nada é enviado ao servidor e respostas do coach continuam sem persistência.
- O build estático e as aulas em si não mudam de comportamento; apenas a entrada e a apresentação do catálogo.

## Capabilities

### New Capabilities

- `learning-progress`: progresso local do aluno por aula (visita, conclusão e último drill), com fallback seguro quando o armazenamento não está disponível.

### Modified Capabilities

- `lesson-platform`: o catálogo passa a apresentar trilhas com unidades teoria+prática, cartão de continuar, resumo de progresso e o role-play como módulo da trilha de conversação; o registro de novas aulas passa a incluir a trilha.

## Impact

- **Cliente:** `Catalog.tsx` redesenhado; novos componentes de trilha, unidade, progresso e módulo de role-play; nova configuração de trilhas; `Lesson.tsx` registra visita e oferece marcar/desmarcar conclusão; `DrillSession.tsx` registra o resultado do drill.
- **Novo módulo:** `app/src/lib/progress.ts` com leitura/escrita tolerante a falhas no `localStorage`.
- **Specs:** nova capability `learning-progress`; delta em `lesson-platform`.
- **Testes:** unidade do módulo de progresso, E2E headless do catálogo (continuar, concluir, persistir após reload) e verificação do build estático.
- **Documentação:** `app/README.md` explica que o progresso é local e como limpar.
- **Sem mudanças:** servidor do coach, conteúdo das aulas, rotas de role-play e gabaritos.
