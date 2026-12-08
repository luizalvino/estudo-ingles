# Tasks

## 1. Aula teórica

- [x] 1.1 Montar as seções 1–3 (polite past tenses, it's time, would rather/sooner) com exemplos EN+PT e exercícios, conferindo contra a Unit 13
- [x] 1.2 Montar as seções 4–6 (wish/if only presente e passado, variações com would/could, as if/as though) e verificar cada exemplo contra o livro
- [x] 1.3 Adicionar "Treino rápido" com 8 questões cronometráveis (4 digitadas + 4 quiz) e verificar gabaritos e variantes
- [x] 1.4 Criar `content-unreal-time.ts` e verificar que as aulas existentes renderizam igual

## 2. Aula prática

- [x] 2.1 Montar o aquecimento digitado (6 questões) com `acceptedAnswers` e conferir cada resposta contra a answer key
- [x] 2.2 Montar o quiz (10 itens) com `options` + `correctIndex` + explicações e conferir cada gabarito
- [x] 2.3 Montar o bloco "Fale em voz alta" (6 prompts + modelos comentados) e verificar que o revela-resposta funciona sem timer
- [x] 2.4 Criar `content-unreal-time-pratica.ts` e verificar que o drill encontra 16 questões cronometráveis

## 3. Integração e entrega

- [x] 3.1 Registrar as 2 aulas em `lessons.ts` e importar em `main.tsx`, verificando catálogo e navegação
- [x] 3.2 Rodar `make build` + revisar no navegador (drill 16, teoria com 8, bloco de fala, 375px/dark, zero erros de console)
