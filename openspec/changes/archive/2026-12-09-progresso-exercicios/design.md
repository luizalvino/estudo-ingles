# Design

## Context

Ver `proposal.md` — Why. O store atual (`app/src/lib/progress.ts`) guarda `visited`, `completed` e `lastDrill` sob `estudo-ingles:progress:v1`, com leitura tolerante a dados inválidos e escrita que nunca lança. `LessonContentView` renderiza os exercícios com estado local (`useState`), então cada desmontagem perde respostas, feedback e respostas reveladas. `ExerciseRunner` já separa exercícios digitados, quiz e revelação, e é reutilizado pelo `DrillSession`.

## Goals / Non-Goals

**Goals:**

- Persistir o último resultado de cada exercício corrigível, com o valor digitado ou a opção escolhida.
- Persistir o estado dos exercícios de “Ver resposta”: se já foram revelados e se estão abertos ou ocultos.
- Restaurar o feedback ao reabrir a aula, sem duplicar a lógica de correção.
- Mostrar um resumo de exercícios concluídos/acertos por lição.
- Manter compatibilidade com o formato v1 existente e com o drill atual.

**Non-Goals:**

- Salvar a sessão de drill em andamento (pergunta atual, contagens parciais).
- Salvar posição de rolagem.
- Criar ids manuais em todos os exercícios do conteúdo.
- Alterar correção, gabaritos, rotas ou o servidor do coach.

## Decisions

### Formato aditivo no store existente

`LessonProgress` ganha um campo opcional:

```ts
type ExerciseResult = "correct" | "incorrect" | "timeout"

type ExerciseProgress = {
  result?: ExerciseResult // ausente em exercício de revelação
  value?: string          // exercício digitado
  selected?: number       // índice escolhido no quiz
  revealed?: boolean      // já foi revelado ao menos uma vez
  open?: boolean          // resposta de revelação aberta agora
  at: number
}

type LessonProgress = {
  visited: boolean
  completed: boolean
  lastDrill?: DrillResult
  exercises?: Record<string, ExerciseProgress>
}
```

A versão continua `1`: o campo é opcional, dados antigos continuam válidos e não há migração. A sanitização descarta entradas sem `result` válido nem `revealed: true`, com `at` inválido, `value` não textual, `selected` não inteiro ou `open` não booleano.

**Por quê:** uma chave de storage e um parser só; o catálogo e o drill continuam lendo o mesmo estado. **Alternativa rejeitada:** um storage separado por lição — multiplica chaves e validações sem benefício.

### Chave estável por seção + enunciado

A chave é `exerciseKey(sectionId, prompt)` = `sectionId` + hash FNV-1a 32 bits do enunciado normalizado (espaços colapsados). O store guarda por lição, então seções com o mesmo id em aulas diferentes não colidem.

**Por quê:** reordenar exercícios não desloca respostas antigas para outro exercício, e editar o enunciado gera uma chave nova (a antiga vira órfã e é ignorada). **Alternativas rejeitadas:** índice da seção/exercício (quebra ao reordenar e mostra resposta errada no exercício errado); adicionar `id` manual a dezenas de exercícios (churn grande no conteúdo para um ganho pequeno).

### Persistência na camada da lição

`ExerciseRunner` ganha `initialProgress?: ExerciseProgress` e o callback opcional passa a receber detalhes:

```ts
onResult?: (
  result: ExerciseResult,
  detail?: { value?: string; selected?: number },
) => void
```

`LessonContentView` recebe `lessonId`, calcula as chaves dos exercícios e mantém um estado local espelhando `progress.getLesson(lessonId)?.exercises`. Ao receber um resultado, grava via `progress.recordExercise(...)`; ao revelar ou ocultar uma resposta, grava via `progress.recordReveal(..., open)`. O `DrillSession` continua chamando `ExerciseRunner` sem `initialProgress` e ignorando o detalhe, então não persiste nada.

**Por quê:** o componente de exercício continua sem conhecer storage; a lição é a única dona da persistência. **Alternativa rejeitada:** persistir dentro de `ExerciseRunner` — faria o drill gravar respostas por engano.

### Restauração do estado visual

- **Digitado:** inicializa `value`, `result` e `timedOut` a partir de `initialProgress`; resposta correta ou tempo esgotado ficam bloqueados; incorreta continua editável e volta ao estado de resposta ao digitar.
- **Quiz:** inicializa `selected` e `timedOut`; uma resposta errada continua selecionável para outra tentativa (exceto no drill, que é one-shot), enquanto resposta correta e tempo esgotado ficam bloqueados.
- **Revelação:** inicializa aberta quando `open` é verdadeiro; se não houver `open`, usa `revealed`. “Ocultar resposta” grava `open: false` mas mantém `revealed: true`, então o progresso não é perdido e a resposta volta oculta na próxima visita.

Se o aluno editar uma resposta incorreta e sair sem enviar, o registro antigo permanece e será restaurado na próxima visita — o resumo continua contando o último resultado enviado. Isso é aceitável e evita gravar cada tecla.

### Resumo derivado do conteúdo atual

`LessonContentView` conta todos os exercícios do conteúdo carregado cuja chave existe no estado — respostas corrigidas e respostas reveladas. Mostra “Exercícios: X de N concluídos” e, quando a lição tem exercícios corrigíveis e X > 0, acrescenta “· Y corretos”. Registros órfãos não entram na contagem.

**Por quê:** o resumo reflete a lição como ela é hoje, mesmo depois de edições de conteúdo, sem precisar limpar o storage.

## Risks / Trade-offs

- **Colisão do hash de 32 bits** → enunciados curtos e seção no prefixo tornam a colisão improvável; se ocorrer, dois exercícios compartilham o resultado. O custo de um hash maior não se justifica para progresso local.
- **Edição de enunciado orfana a resposta** → o exercício novo começa limpo; o registro antigo fica no storage sem afetar a UI. Não há rotina de limpeza nesta change.
- **Resposta digitada fica no navegador** → é dado local do próprio aluno, nunca enviado ao coach; o README explica como limpar.
- **Resumo pode ficar defasado enquanto o aluno edita uma resposta errada** → reflete o último envio, não o rascunho; comportamento documentado acima.
- **“Ocultar resposta” não desfaz o progresso** → o exercício continua contado como concluído, mas a resposta volta oculta; é o comportamento pretendido para auto-teste.
- **Chave muda se o texto do enunciado mudar** → progresso antigo daquele exercício é descartado, o que é preferível a atribuí-lo ao exercício errado.

## Migration Plan

Nenhuma migração. O campo `exercises` é opcional e o parser atual ignora dados desconhecidos; instalações existentes continuam no v1. Rollback é remover o campo e o consumo na UI, mantendo o restante do progresso intacto.
