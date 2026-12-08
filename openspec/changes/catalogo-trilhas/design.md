# Design

## Context

O catálogo atual é uma lista plana de `lessons` com cartões iguais. O progresso não existe: nada é lembrado entre visitas. As aulas teóricas e práticas já são pares por convenção de id (`second-conditional` e `second-conditional-pratica`), e o drill já produz contagens no resumo.

O role-play é opt-in e depende do servidor local. O build estático precisa continuar funcionando sem ele.

## Goals / Non-Goals

**Goals:**
- Catálogo em 3 trilhas com unidades teoria+prática e status visível.
- Continuar de onde parou e progresso local persistente.
- Registrar conclusão explícita e último drill.
- Manter o role-play como módulo especial da trilha Conversação.
- Layout bom em 390px e 1280px, sem dependências novas.

**Non-Goals:**
- Contas, sincronização entre dispositivos ou backend de progresso.
- Gamificação (streaks, pontos, badges).
- Inferir conclusão por scroll, tempo ou drill.
- Mudar conteúdo, rotas de aula, drill ou coach.

## Decisions

### Configuração de trilhas em módulo próprio

Criar `app/src/tracks.ts` com:

```ts
type StudyUnit = {
  id: string
  title: string
  description: string
  theoryId: string
  practiceId: string
}
type StudyTrack = {
  id: string
  title: string
  description: string
  units: StudyUnit[]
}
```

As trilhas iniciais: **Base sólida** (Second Conditional, Present Perfect Continuous, Past Time), **Precisão C1** (Unreal Time, Modals) e **Conversação** (Fala funcional + módulo de role-play). O catálogo deriva títulos e links do registro existente, sem duplicar conteúdo.

**Por quê:** separa curadoria pedagógica de UI e deixa explícito onde uma aula nova entra. **Alternativa rejeitada:** inferir pares pelo sufixo `-pratica` — funciona hoje, mas quebra quando a nomenclatura mudar e esconde a intenção.

### Progresso local com store injetável

Criar `app/src/lib/progress.ts`:

- Chave `estudo-ingles:progress:v1`.
- Formato `{ version: 1, lastLessonId: string | null, lessons: Record<string, LessonProgress> }`.
- `LessonProgress = { visited: boolean; completed: boolean; lastDrill?: DrillResult }`.
- `DrillResult = { correct; incorrect; timeout; total; at }`.
- `createProgressStore(storage)` recebe `{ getItem, setItem }`; o app usa `window.localStorage`; os testes usam um fake.
- Leitura valida o JSON e cai no estado vazio se estiver corrompido.
- Escrita nunca lança: falha de storage é silenciosa e a UI segue funcionando.

**Por quê:** testabilidade sem browser e tolerância a modo privado/quota. **Alternativa rejeitada:** ler `localStorage` direto em cada componente — duplica validação e dificulta teste.

### Conclusão explícita, status derivado

- `Lesson` registra visita ao montar.
- Um botão no cabeçalho da aula alterna “Marcar como concluída” / “Concluída ✓”.
- Status da unidade: concluída quando teoria e prática estão concluídas; em andamento quando alguma foi visitada ou concluída; senão, não iniciada.
- O cartão “Continuar” usa `lastLessonId`; sem histórico, aponta para a teoria da primeira unidade.

**Por quê:** conclusão por scroll ou tempo é frágil e mentirosa; o controle explícito é previsível e reversível. **Alternativa rejeitada:** concluir ao abrir a aula — transformaria visita em conclusão.

### Drill grava pelo callback da aula

`DrillSession` ganha `onFinish?: (result: DrillResult) => void` e chama no último “Ver resumo”. `Lesson` passa um callback que grava `recordDrill(id, result)`. O componente do drill continua sem conhecer storage.

**Por quê:** mantém o drill puro e a persistência em um único lugar. **Alternativa rejeitada:** importar `progress` dentro do `DrillSession` — acopla UI de exercício a armazenamento.

### Catálogo em trilhas, com hierarquia clara

- Container `max-w-5xl`.
- Topo: título “Seu caminho para o C1”, subtítulo e resumo “X de 12 aulas concluídas” com barra.
- Cartão de continuar em destaque.
- Cada trilha é uma seção com número, descrição e progresso “N de M unidades”.
- Unidades em grade de 2 colunas no desktop e 1 no mobile; cada cartão tem status textual, título, descrição e ações “Teoria” e “Praticar”.
- Role-play: cartão com borda/realce próprio dentro da trilha Conversação, com “4 cenários · 6 turnos · debrief”.
- Último drill: linha discreta no resumo (“Último treino: 12/16 em Modals na prática”).

**Por quê:** reduz a decisão de 13 para 3 trilhas e mantém todas as aulas acessíveis. **Alternativa rejeitada:** grade plana com filtros — não resolve a pergunta “qual é o próximo passo?”.

### Acessibilidade e estados

- Status sempre com texto, não só cor.
- Botões reais, foco visível e alvos de toque ≥ 36px.
- Barra de progresso com `role="progressbar"` e valores acessíveis.
- Estados de storage indisponível: catálogo mostra o progresso zerado, sem erro bloqueante.

## Risks / Trade-offs

- **localStorage bloqueado** → store com try/catch; catálogo funciona sem progresso.
- **Progresso antigo/corrompido** → validação de versão e formato; fallback para estado vazio.
- **Usuário espera conclusão automática** → botão explícito e status “em andamento” deixam a regra visível.
- **Trilhas ficarem rígidas** → configuração central permite reordenar/adicionar sem tocar no catálogo.
- **Role-play indisponível** → módulo some; a trilha Conversação continua com Fala funcional.
- **Duas fontes de título** → unidade referencia ids; títulos vêm de `lessons.ts`.

## Migration Plan

Mudança aditiva no cliente. Nenhum dado existente é migrado; a chave nova começa vazia. Rollback = restaurar `Catalog.tsx` e remover o módulo de progresso; aulas e coach não são afetados.
