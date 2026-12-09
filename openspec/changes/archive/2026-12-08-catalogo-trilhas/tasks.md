# Tasks

## 1. Progresso local

- [x] 1.1 Criar `app/src/lib/progress.ts` com chave versionada, estado padrão, validação de JSON, `recordVisit`, `setCompleted`, `recordDrill` e `lastLessonId`, usando um store injetável e tolerante a falhas de storage, e verificar que o módulo compila no `make build`
- [x] 1.2 Cobrir `createProgressStore` com `node --test` usando um storage fake: estado vazio, visita, concluir/desconcluir, drill que substitui o anterior, persistência após nova instância e JSON corrompido/storage indisponível
- [x] 1.3 Documentar no `app/README.md` que o progresso é local, o que é salvo e como limpar os dados do navegador

## 2. Configuração das trilhas

- [x] 2.1 Criar `app/src/tracks.ts` com as trilhas Base sólida, Precisão C1 e Conversação, 6 unidades teoria+prática e o módulo de role-play na trilha de conversação, e verificar via Node que todos os ids existem em `lessons.ts`, sem duplicatas
- [x] 2.2 Revisar títulos, descrições e ordem das trilhas para o objetivo B2→C1, e verificar que cada unidade tem título, descrição, teoria e prática preenchidos

## 3. Integração nas aulas e no drill

- [x] 3.1 Registrar visita ao abrir a aula e adicionar o controle “Marcar como concluída” / “Concluída ✓” no cabeçalho da aula, lendo e gravando no progresso local, e verificar que o estado sobrevive ao voltar para o catálogo
- [x] 3.2 Adicionar callback de conclusão ao `DrillSession` e gravar o resultado do último drill pela `Lesson`, e verificar no navegador que o resumo atualiza o progresso e que um novo drill substitui o anterior

## 4. Catálogo em trilhas

- [x] 4.1 Criar o resumo de progresso (“X de 12 aulas concluídas”, barra acessível e último drill) e o cartão “Continuar”, com fallback para a primeira unidade quando não há histórico
- [x] 4.2 Criar as seções de trilha com progresso por unidades e os cartões de unidade com status textual, ações “Teoria” e “Praticar” e links corretos
- [x] 4.3 Exibir o role-play como módulo especial da trilha Conversação apenas quando o health local indicar suporte, e verificar que ele some no build estático sem quebrar o catálogo
- [x] 4.4 Ajustar layout para desktop (`max-w-5xl`, grade de 2 colunas) e mobile (1 coluna), revisar dark mode, foco visível e status que não dependem só de cor, e verificar em 1280px e 390px

## 5. Integração e entrega

- [x] 5.1 Rodar E2E headless com storage limpo: catálogo 0/12 → abrir teoria → “Continuar” aponta para ela → marcar concluída → reload mantém → drill grava último resultado → desmarcar reduz a contagem
- [x] 5.2 Verificar o build estático: catálogo funciona, role-play ausente, nenhuma chamada `/api` e progresso local continua funcionando
- [x] 5.3 Rodar `make build`, `npm run lint` e os testes de progresso, sem regressão nas aulas, no drill ou no coach

## 6. Timeline e efeitos visuais

- [x] 6.1 Adicionar `motion` e criar os componentes de efeito (ShineBorder, SpotlightCard, NumberTicker, ShimmerButton, AnimatedGradientText, AnimatedProgress), verificando o build e o comportamento com `prefers-reduced-motion`
- [x] 6.2 Adicionar `accent` e `icon` por trilha em `tracks.ts`, mapear os ícones Lucide na UI e atualizar os testes de trilhas
- [x] 6.3 Transformar cada trilha em timeline: horizontal no desktop com nós numerados e linha de progresso, vertical no mobile, com estados concluído/atual/não iniciado
- [x] 6.4 Aplicar os efeitos nos pontos focais (hero, Continuar, role-play, cartões de unidade e resumo), com dark mode, foco visível e motion reduzido
- [x] 6.5 Verificar screenshots em 1280px/390px light/dark, emular reduced motion, rodar E2E headless, `make build`, lint e detector de design
