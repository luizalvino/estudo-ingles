# Proposal

## Why

Hoje o progresso local guarda apenas que a aula foi visitada/concluída e o resultado do último drill. As respostas dos exercícios dentro da lição vivem só no estado da página: ao sair, recarregar ou abrir o coach, o aluno perde o que já respondeu e não consegue retomar o estudo no ponto em que parou.

## What Changes

- Cada exercício corrigível da lição passa a ter seu **último resultado salvo localmente**: correto, incorreto ou tempo esgotado.
- Junto com o resultado, o sistema guarda a **resposta digitada** (exercícios abertos) ou a **opção escolhida** (quiz), para restaurar o feedback ao voltar.
- Exercícios de **“Ver resposta”** também passam a ser lembrados: o sistema guarda se a resposta já foi revelada e se está aberta ou oculta.
- Ao reabrir a aula, o exercício mostra o estado salvo: valor preenchido, correção, explicação, bloqueio quando for definitivo e resposta revelada aberta.
- Um exercício respondido de novo **substitui** o resultado anterior.
- O topo do conteúdo mostra um resumo discreto: **“X de N exercícios concluídos · Y corretos”**.
- A chave do exercício é derivada da seção e do enunciado, para não herdar resposta errada se o conteúdo for reordenado ou editado.
- Respostas e revelações continuam **somente no navegador**; nada é enviado ao servidor do coach.
- Fora do escopo: retomar drill no meio, salvar posição de rolagem e sincronizar entre dispositivos.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `learning-progress`: o progresso local passa a incluir o estado dos exercícios da lição — resultado/resposta dos corrigíveis e revelação dos demais — com restauração segura e resumo de exercícios concluídos.

## Impact

- **Cliente:** `app/src/lib/progress.ts` ganha o registro de exercícios, o estado de revelação e a chave estável; `app/src/components/LessonContent.tsx` restaura e persiste o estado; `app/src/components/Lesson.tsx` passa o id da lição.
- **Specs:** delta em `learning-progress`.
- **Testes:** unidade do store para exercícios/revelações válidos e inválidos, restauração e substituição; E2E headless respondendo, revelando, recarregando e voltando à aula.
- **Documentação:** `app/README.md` passa a explicar que respostas e revelações também ficam locais.
- **Sem mudanças:** servidor do coach, conteúdo/gabaritos, rotas, catálogo e role-play.
