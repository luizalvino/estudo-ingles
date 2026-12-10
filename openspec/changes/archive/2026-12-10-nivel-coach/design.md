# Design

## Context

Ver `proposal.md` — Why. O coach é one-shot: o servidor recebe `prompt` e `answer`, chama o provedor e devolve `model_answer`, `corrections` e `follow_up`. O cliente mostra o feedback em `CoachPanel.tsx`. Não há histórico nem avaliação oficial; a resposta é curta e isolada.

## Goals / Non-Goals

**Goals:**

- Estimar o nível CEFR da resposta com justificativa curta.
- Deixar explícito que é uma estimativa daquele texto.
- Avisar quando a amostra é curta.
- Não quebrar o feedback quando o modelo não devolver nível.

**Non-Goals:**

- Nota numérica, média histórica ou avaliação oficial.
- Medir o nível global do aluno.
- Persistir o nível ou o feedback.
- Criar um segundo modelo ou um endpoint separado.

## Decisions

### Nível e justificativa no mesmo JSON do coach

O prompt passa a pedir:

```json
{
  "level": "A1 | A2 | B1 | B2 | C1 | C2",
  "level_reason": "1-2 frases em português",
  "model_answer": "...",
  "corrections": [],
  "follow_up": "..."
}
```

O system prompt inclui descritores curtos de cada faixa e instruções para:

- avaliar **a resposta**, não o aluno;
- ser conservador em textos curtos;
- não conceder C2 a uma resposta isolada;
- explicar o que puxou o nível para cima/baixo;
- não inventar erros.

O `maxTokens` do coach sobe de 700 para 2000 para caber reasoning + os dois campos extras sem truncar o JSON; 1000 ainda cortava a resposta no teste real.

**Por quê:** mantém uma única chamada e o contrato existente. **Alternativa rejeitada:** endpoint separado de avaliação — duplicaria custo e latência.

### Parser tolerante

`parse-feedback.mjs` normaliza o nível para maiúsculas e só aceita A1–C2. Se o campo vier ausente ou inválido, `level` fica vazio e o restante do feedback continua válido. `level_reason` é texto opcional.

**Por quê:** o feedback principal nunca deve sumir por causa de um campo novo. **Alternativa rejeitada:** rejeitar a resposta inteira quando o nível faltar.

### UI discreta e honesta

No painel, antes da versão C1:

- selo com a faixa (`B2`) e “Nível estimado desta resposta”;
- justificativa em texto curto;
- aviso “Estimativa para este texto, não uma avaliação oficial de proficiência.”;
- se a resposta tiver menos de ~30 palavras, linha “Amostra curta: a estimativa é menos precisa.”.

O contador de palavras é feito no cliente a partir da resposta enviada. Não há nota numérica.

**Por quê:** uma faixa com justificativa é mais defensável que um número; o aviso evita que o aluno confunda a estimativa com um exame. **Alternativa rejeitada:** nota 0–10 — falsa precisão e inconsistência entre respostas.

### Nível no debrief do role-play

O prompt de `requestRoleplayDebrief` também pede `level` e `level_reason`, avaliando a sessão inteira (6 turnos), não uma resposta isolada. O `parse-debrief.mjs` reutiliza `normalizeLevel` de `parse-feedback.mjs`; campos ausentes/inválidos não invalidam o debrief. O `RoleplayDebriefPanel` mostra “Nível estimado desta sessão” antes do resumo, com o mesmo disclaimer. Não há aviso de amostra curta porque a sessão já tem seis turnos.

**Por quê:** o debrief é o momento natural para uma leitura mais ampla; a sessão tem mais evidência que uma resposta única. **Alternativa rejeitada:** reaproveitar o nível do último turno — seria enganoso e não representaria a sessão.

## Risks / Trade-offs

- **Modelo infla o nível** → prompt conservador, descritores e aviso de amostra curta; a feature é rotulada como estimativa.
- **Resposta curta não sustenta C1/C2** → aviso determinístico de amostra curta e instrução no prompt.
- **Nível inconsistente entre respostas** → aceitável para feedback formativo; não prometemos histórico.
- **JSON truncado** → `maxTokens` maior e parser tolerante; o feedback base continua funcionando sem nível.
- **Expectativa de avaliação oficial** → disclaimer visível no painel e README.

## Migration Plan

Nenhuma migração. Campos novos são opcionais no cliente e no parser; respostas antigas continuam funcionando.
